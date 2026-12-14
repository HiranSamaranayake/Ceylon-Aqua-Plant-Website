import { NextRequest, NextResponse } from "next/server";
import {
  checkRateLimit,
  checkDuplicateContentSpam,
  sanitizeSingleLine,
  sanitizeMultiline,
  isValidEmailAddress,
  isValidPhoneNumber,
} from "@/lib/security";
import {
  createContactInquiry,
  findContactInquiryBySubmissionId,
  updateContactInquiryEmailStatus,
} from "@/lib/data-service";
import { sendContactNotificationEmail } from "@/lib/email";

const SUCCESS_MESSAGE =
  "Thank you for contacting Ceylon Aquatic Plants. Your inquiry has been submitted successfully. We will get back to you soon.";

export async function POST(req: NextRequest) {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    // 1. Rate limiting check (max 5 submissions per minute per IP)
    const { allowed } = checkRateLimit(ip, 5, 60000);
    if (!allowed) {
      return NextResponse.json(
        { error: "Too many inquiries sent. Please wait a moment before trying again." },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request format. Please check your inquiry details." },
        { status: 400 }
      );
    }

    // 2. Anti-spam Honeypot Check: bots typically fill hidden fields
    if (body.website_trap || body.address_extra) {
      return NextResponse.json({ error: "Spam submission detected." }, { status: 400 });
    }

    // Optional timing trap: reject impossibly fast (< 800ms) automated submissions if provided
    if (typeof body.form_started_at === "number") {
      const elapsed = Date.now() - body.form_started_at;
      if (elapsed >= 0 && elapsed < 800) {
        return NextResponse.json(
          { error: "Submission was sent too quickly. Please review your details and try again." },
          { status: 400 }
        );
      }
    }

    // 3. Sanitize & Validate all fields strictly on server
    const fullName = sanitizeSingleLine(String(body.full_name ?? ""), 120);
    const email = sanitizeSingleLine(String(body.email ?? ""), 254).toLowerCase();
    const phone = sanitizeSingleLine(String(body.phone ?? ""), 30);
    const subject = sanitizeSingleLine(String(body.subject ?? ""), 180);
    const message = sanitizeMultiline(String(body.message ?? ""), 5000);
    const plantReference = sanitizeSingleLine(String(body.plant_reference ?? ""), 180);
    const submissionId = sanitizeSingleLine(String(body.submission_id ?? ""), 80);

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please provide your full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidEmailAddress(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    if (!isValidPhoneNumber(phone)) {
      return NextResponse.json(
        { error: "Please enter a valid phone number or leave it blank." },
        { status: 400 }
      );
    }

    if (!subject || subject.length < 3) {
      return NextResponse.json(
        { error: "Please enter an inquiry subject (at least 3 characters)." },
        { status: 400 }
      );
    }

    if (!message || message.length < 10) {
      return NextResponse.json(
        { error: "Inquiry message must be at least 10 characters long." },
        { status: 400 }
      );
    }

    // 4. Duplicate submission & retry handling
    let existingRetryRecord = submissionId
      ? await findContactInquiryBySubmissionId(submissionId)
      : null;

    if (existingRetryRecord && existingRetryRecord.email_status === "sent") {
      return NextResponse.json(
        {
          error: "This inquiry has already been submitted. Please refresh or modify your message to send a new inquiry.",
        },
        { status: 409 }
      );
    }

    // Block rapid identical non-retry bot repeats
    const contentFingerprint = `${ip}::${email}::${subject.toLowerCase()}::${message.slice(0, 120).toLowerCase()}`;
    if (!existingRetryRecord && checkDuplicateContentSpam(contentFingerprint, 120000)) {
      return NextResponse.json(
        { error: "A duplicate inquiry was just submitted. Please wait before submitting the same message again." },
        { status: 429 }
      );
    }

    // 5. Persist inquiry first so it is never lost even if email delivery fails
    const saved =
      existingRetryRecord ||
      (await createContactInquiry({
        full_name: fullName,
        email,
        phone: phone || undefined,
        subject,
        message,
        plant_reference: plantReference || undefined,
        email_status: "pending",
        client_submission_id: submissionId || undefined,
      }));

    // 6. Attempt delivery via Resend
    const emailResult = await sendContactNotificationEmail({
      inquiryId: saved.id,
      fullName,
      email,
      phone: phone || undefined,
      subject,
      message,
      plantReference: plantReference || undefined,
      submittedAtIso: saved.created_at || new Date().toISOString(),
    });

    if (!emailResult.sent) {
      if (emailResult.reason === "NOT_CONFIGURED" || emailResult.reason === "INVALID_SENDER") {
        await updateContactInquiryEmailStatus(
          saved.id,
          "pending",
          emailResult.errorMessage || "Email service unavailable"
        );
        return NextResponse.json(
          {
            success: false,
            emailStatus: "pending",
            inquiry_id: saved.id,
            error:
              "Email notification service is currently unavailable. Your details have not been emailed yet—please try again shortly or reach us directly by phone / WhatsApp.",
          },
          { status: 503 }
        );
      }

      await updateContactInquiryEmailStatus(
        saved.id,
        "failed",
        emailResult.errorMessage || "Failed to send email notification"
      );
      return NextResponse.json(
        {
          success: false,
          emailStatus: "failed",
          inquiry_id: saved.id,
          error:
            "We could not deliver your email notification right now. Your entered message has been preserved—please click Submit again to retry.",
        },
        { status: 502 }
      );
    }

    // 7. Mark inquiry as sent ONLY after Resend confirms successful submission
    await updateContactInquiryEmailStatus(saved.id, "sent", null);

    return NextResponse.json({
      success: true,
      emailStatus: "sent",
      message: SUCCESS_MESSAGE,
      inquiry_id: saved.id,
      email_id: emailResult.emailId,
    });
  } catch (err) {
    console.error("Contact API unexpected error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred while processing your inquiry. Please try again." },
      { status: 500 }
    );
  }
}
