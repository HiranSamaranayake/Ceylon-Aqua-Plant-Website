import { Resend } from "resend";
import { escapeHtml } from "@/lib/security";

export interface InquiryEmailPayload {
  inquiryId: string;
  fullName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  plantReference?: string;
  submittedAtIso: string;
}

export interface SendInquiryEmailResult {
  sent: boolean;
  emailId?: string;
  reason?: "NOT_CONFIGURED" | "INVALID_SENDER" | "PROVIDER_ERROR";
  errorMessage?: string;
}

const DEFAULT_RECIPIENT = "Ceylonaquaplants@yahoo.com";
const DEFAULT_DEV_SENDER = "Ceylon Aquatic Plants <onboarding@resend.dev>";
const UNVERIFIED_FREE_DOMAINS = new Set([
  "yahoo.com",
  "ymail.com",
  "gmail.com",
  "googlemail.com",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "aol.com",
]);

function extractDomain(addressHeader: string): string {
  const match = addressHeader.match(/<([^>]+)>/);
  const raw = (match ? match[1] : addressHeader).trim().toLowerCase();
  const atIdx = raw.lastIndexOf("@");
  return atIdx !== -1 ? raw.slice(atIdx + 1) : "";
}

export function isResendConfigured(): boolean {
  const apiKey = (process.env.RESEND_API_KEY || "").trim();
  return Boolean(apiKey && !apiKey.startsWith("re_your_"));
}

function formatColomboTimestamp(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;

  try {
    const colombo = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Colombo",
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(date);
    return `${colombo} (Asia/Colombo, UTC+5:30)`;
  } catch {
    return date.toUTCString();
  }
}

export function buildInquiryEmailHtml(payload: InquiryEmailPayload): string {
  const safeName = escapeHtml(payload.fullName);
  const safeEmail = escapeHtml(payload.email);
  const safePhone = escapeHtml(payload.phone || "Not provided");
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = escapeHtml(payload.message).replace(/\n/g, "<br />");
  const safePlantRef = payload.plantReference ? escapeHtml(payload.plantReference) : "";
  const formattedTime = escapeHtml(formatColomboTimestamp(payload.submittedAtIso));
  const safeInquiryId = escapeHtml(payload.inquiryId);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Website Inquiry – Ceylon Aquatic Plants</title>
</head>
<body style="margin:0;padding:0;background-color:#F0FDF4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0A2D5B;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F0FDF4;padding:24px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:640px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;border:2px solid #0B7A0B;box-shadow:0 4px 16px rgba(10,45,91,0.08);">
          <!-- Top Brand Banner -->
          <tr>
            <td style="background-color:#0B7A0B;padding:24px 28px;border-bottom:4px solid #F7C600;">
              <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:#F7C600;">
                Ceylon Aquatic Plants (Pvt) Ltd
              </p>
              <h1 style="margin:6px 0 0 0;font-size:22px;line-height:1.3;font-weight:800;color:#FFFFFF;">
                New Website Inquiry Notification
              </h1>
              <p style="margin:6px 0 0 0;font-size:13px;color:#E2F8E9;">
                A visitor has submitted an inquiry through your Contact Us page.
              </p>
            </td>
          </tr>

          <!-- Inquiry Summary Table -->
          <tr>
            <td style="padding:24px 28px 16px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;border:1px solid #E5E7EB;border-radius:10px;overflow:hidden;">
                <tr>
                  <td width="34%" style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E5E7EB;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6B7280;vertical-align:top;">
                    Customer Name
                  </td>
                  <td style="padding:12px 14px;background-color:#FFFFFF;border-bottom:1px solid #E5E7EB;font-size:14px;font-weight:700;color:#0A2D5B;vertical-align:top;">
                    ${safeName}
                  </td>
                </tr>
                <tr>
                  <td width="34%" style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E5E7EB;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6B7280;vertical-align:top;">
                    Email Address
                  </td>
                  <td style="padding:12px 14px;background-color:#FFFFFF;border-bottom:1px solid #E5E7EB;font-size:14px;font-weight:600;color:#0E7CDB;vertical-align:top;word-break:break-all;">
                    <a href="mailto:${safeEmail}" style="color:#0E7CDB;text-decoration:underline;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td width="34%" style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E5E7EB;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6B7280;vertical-align:top;">
                    Phone Number
                  </td>
                  <td style="padding:12px 14px;background-color:#FFFFFF;border-bottom:1px solid #E5E7EB;font-size:14px;color:#0A2D5B;vertical-align:top;">
                    ${safePhone}
                  </td>
                </tr>
                <tr>
                  <td width="34%" style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E5E7EB;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6B7280;vertical-align:top;">
                    Subject
                  </td>
                  <td style="padding:12px 14px;background-color:#FFFFFF;border-bottom:1px solid #E5E7EB;font-size:14px;font-weight:700;color:#0B7A0B;vertical-align:top;">
                    ${safeSubject}
                  </td>
                </tr>
                ${
                  safePlantRef
                    ? `<tr>
                  <td width="34%" style="padding:12px 14px;background-color:#F8FAFC;border-bottom:1px solid #E5E7EB;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6B7280;vertical-align:top;">
                    Plant Reference
                  </td>
                  <td style="padding:12px 14px;background-color:#FFFFFF;border-bottom:1px solid #E5E7EB;font-size:14px;font-weight:600;color:#0A2D5B;vertical-align:top;">
                    ${safePlantRef}
                  </td>
                </tr>`
                    : ""
                }
                <tr>
                  <td width="34%" style="padding:12px 14px;background-color:#F8FAFC;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#6B7280;vertical-align:top;">
                    Submitted Date &amp; Time
                  </td>
                  <td style="padding:12px 14px;background-color:#FFFFFF;font-size:13px;color:#374151;vertical-align:top;">
                    ${formattedTime}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Complete Inquiry Message -->
          <tr>
            <td style="padding:4px 28px 24px 28px;">
              <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#0A2D5B;">
                Inquiry Message
              </p>
              <div style="background-color:#F8FAFC;border-left:4px solid #0B7A0B;border-top:1px solid #E5E7EB;border-right:1px solid #E5E7EB;border-bottom:1px solid #E5E7EB;border-radius:8px;padding:16px;font-size:14px;line-height:1.65;color:#1F2937;">
                ${safeMessageHtml}
              </div>
            </td>
          </tr>

          <!-- Quick Action Reply Tip -->
          <tr>
            <td style="padding:16px 28px;background-color:#EFF6FF;border-top:1px solid #DBEAFE;">
              <p style="margin:0;font-size:13px;line-height:1.5;color:#0A2D5B;">
                <strong>Direct Reply Enabled:</strong> Simply click <em>Reply</em> in your email client to respond directly to <strong>${safeName}</strong> at <a href="mailto:${safeEmail}" style="color:#0E7CDB;text-decoration:underline;">${safeEmail}</a>.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:14px 28px;background-color:#F8FAFC;border-top:1px solid #E5E7EB;font-size:11px;color:#6B7280;">
              Ceylon Aquatic Plants (Pvt) Ltd • No. 500, High Level Road, Godagama, Homagama, Sri Lanka<br />
              Reference ID: ${safeInquiryId}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildInquiryEmailText(payload: InquiryEmailPayload): string {
  const formattedTime = formatColomboTimestamp(payload.submittedAtIso);
  const lines = [
    "NEW WEBSITE INQUIRY – CEYLON AQUATIC PLANTS (PVT) LTD",
    "============================================================",
    `Customer Name:   ${payload.fullName}`,
    `Email Address:   ${payload.email}`,
    `Phone Number:    ${payload.phone || "Not provided"}`,
    `Subject:         ${payload.subject}`,
  ];
  if (payload.plantReference) {
    lines.push(`Plant Reference: ${payload.plantReference}`);
  }
  lines.push(
    `Submitted At:    ${formattedTime}`,
    `Reference ID:    ${payload.inquiryId}`,
    "",
    "Inquiry Message:",
    "------------------------------------------------------------",
    payload.message,
    "------------------------------------------------------------",
    "",
    `Reply directly to this email to answer ${payload.fullName} (${payload.email}).`
  );
  return lines.join("\n");
}

export async function sendContactNotificationEmail(
  payload: InquiryEmailPayload
): Promise<SendInquiryEmailResult> {
  if (!isResendConfigured()) {
    return {
      sent: false,
      reason: "NOT_CONFIGURED",
      errorMessage: "Email notification service is not configured yet (RESEND_API_KEY missing).",
    };
  }

  const apiKey = process.env.RESEND_API_KEY!.trim();
  const recipientEmail = (process.env.CONTACT_NOTIFICATION_EMAIL || DEFAULT_RECIPIENT).trim();
  const configuredFrom = (process.env.RESEND_FROM_EMAIL || "").trim();
  const fromEmail = configuredFrom || DEFAULT_DEV_SENDER;
  const senderDomain = extractDomain(fromEmail);

  // Guard against unverified personal webmail domains being used as From address
  if (!senderDomain || UNVERIFIED_FREE_DOMAINS.has(senderDomain)) {
    return {
      sent: false,
      reason: "INVALID_SENDER",
      errorMessage:
        "Sender address must belong to a verified Resend domain or Resend's testing domain (onboarding@resend.dev).",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: payload.email,
      subject: "New Website Inquiry – Ceylon Aquatic Plants",
      html: buildInquiryEmailHtml(payload),
      text: buildInquiryEmailText(payload),
    });

    if (error || !data?.id) {
      const detail = error?.message || "Resend failed to accept the email.";
      console.error("Resend email delivery error:", detail);
      return {
        sent: false,
        reason: "PROVIDER_ERROR",
        errorMessage: detail,
      };
    }

    return {
      sent: true,
      emailId: data.id,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email delivery failure";
    console.error("Resend exception while sending inquiry notification:", message);
    return {
      sent: false,
      reason: "PROVIDER_ERROR",
      errorMessage: message,
    };
  }
}
