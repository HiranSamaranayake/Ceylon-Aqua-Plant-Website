"use client";

import React, { useRef, useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface ContactFormProps {
  initialPlantReference?: string;
}

function createSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `sub-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function ContactForm({ initialPlantReference = "" }: ContactFormProps) {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    subject: initialPlantReference ? `Inquiry regarding: ${initialPlantReference}` : "",
    message: initialPlantReference
      ? `Hello Ceylon Aquatic Plants,\n\nI am interested in learning more about your ${initialPlantReference} specimens (availability, specifications, and shipping details).`
      : "",
    plant_reference: initialPlantReference,
    website_trap: "", // Honeypot field (hidden)
  });

  const [submissionId, setSubmissionId] = useState<string>(() => createSubmissionId());
  const [formStartedAt, setFormStartedAt] = useState<number>(() => Date.now());
  const submittingRef = useRef(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const validateClientFields = (): string | null => {
    const trimmedName = formData.full_name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedPhone = formData.phone.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (trimmedName.length < 2) {
      return "Please provide your full name (at least 2 characters).";
    }
    const emailPattern = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
    if (!emailPattern.test(trimmedEmail)) {
      return "Please provide a valid email address.";
    }
    if (trimmedPhone && !/^[+]?[\d\s().-]{6,28}$/.test(trimmedPhone)) {
      return "Please enter a valid phone number or leave it blank.";
    }
    if (trimmedSubject.length < 3) {
      return "Please enter an inquiry subject (at least 3 characters).";
    }
    if (trimmedMessage.length < 10) {
      return "Inquiry message must be at least 10 characters long.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || submittingRef.current) return;

    setError(null);
    setSuccess(null);

    const validationError = validateClientFields();
    if (validationError) {
      setError(validationError);
      return;
    }

    submittingRef.current = true;
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          submission_id: submissionId,
          form_started_at: formStartedAt,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || "Failed to send inquiry notification. Please try again.");
      }

      setSuccess(
        data.message ||
          "Thank you for contacting Ceylon Aquatic Plants. Your inquiry has been submitted successfully. We will get back to you soon."
      );
      setFormData({
        full_name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        plant_reference: "",
        website_trap: "",
      });
      setSubmissionId(createSubmissionId());
      setFormStartedAt(Date.now());
    } catch (err: unknown) {
      // Preserve formData and submissionId on failure so customer can retry safely without losing text
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred. Your details have been preserved—please try again.");
      }
    } finally {
      setLoading(false);
      submittingRef.current = false;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-4 xs:p-6 sm:p-8 md:p-10 border-2 border-[#34C759]/40 hover:border-[#0B7A0B] shadow-md hover:shadow-xl transition-all duration-300 ease-out">
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-bold text-[#0A2D5B] font-display">
          Send Us an Inquiry
        </h3>
        <p className="text-xs sm:text-sm text-[#6B7280] mt-1">
          Whether you are an international importer, aquascaper, or botanical retailer, our nursery team is at your service.
        </p>
      </div>

      {success && (
        <div
          role="status"
          className="mb-6 p-4 rounded-xl bg-[#F0FDF4] border border-[#0B7A0B]/30 text-[#0A2D5B] flex items-start gap-3 animate-in fade-in"
        >
          <CheckCircle2 className="w-5 h-5 text-[#0B7A0B] shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold">Inquiry Submitted Successfully</p>
            <p className="text-xs text-[#0B7A0B] mt-0.5">{success}</p>
          </div>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-3 animate-in fade-in"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-bold">Unable to Complete Submission</p>
            <p className="text-xs text-red-700 mt-0.5">{error}</p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Anti-spam Honeypot Field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website_trap">Do not fill this field</label>
          <input
            type="text"
            id="website_trap"
            name="website_trap"
            value={formData.website_trap}
            onChange={(e) => setFormData({ ...formData, website_trap: e.target.value })}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="full_name" className="block text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="full_name"
              required
              minLength={2}
              maxLength={120}
              placeholder="e.g. Alex Woelfel"
              value={formData.full_name}
              onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-base sm:text-sm text-[#0A2D5B] focus:outline-none focus:ring-2 focus:ring-[#0B7A0B] focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-1.5">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              required
              maxLength={254}
              placeholder="e.g. alex@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-base sm:text-sm text-[#0A2D5B] focus:outline-none focus:ring-2 focus:ring-[#0B7A0B] focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="phone" className="block text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-1.5">
              Phone / WhatsApp Number
            </label>
            <input
              type="tel"
              id="phone"
              maxLength={30}
              placeholder="e.g. +94 77 704 2100"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-base sm:text-sm text-[#0A2D5B] focus:outline-none focus:ring-2 focus:ring-[#0B7A0B] focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-1.5">
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="subject"
              required
              minLength={3}
              maxLength={180}
              placeholder="e.g. Plant Catalogue & Export Inquiry"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-base sm:text-sm text-[#0A2D5B] focus:outline-none focus:ring-2 focus:ring-[#0B7A0B] focus:border-transparent transition-all"
            />
          </div>
        </div>

        {initialPlantReference && (
          <div>
            <label className="block text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-1.5">
              Referenced Plant Specimen
            </label>
            <input
              type="text"
              readOnly
              value={initialPlantReference}
              className="w-full px-4 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-xs font-bold text-[#0B7A0B] cursor-not-allowed"
            />
          </div>
        )}

        <div>
          <label htmlFor="message" className="block text-xs font-bold text-[#0A2D5B] uppercase tracking-wider mb-1.5">
            Your Message / Inquiries <span className="text-red-500">*</span>
          </label>
          <textarea
            id="message"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            placeholder="Please detail your species interest, requirements, or business questions..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-[#E5E7EB] text-base sm:text-sm text-[#0A2D5B] focus:outline-none focus:ring-2 focus:ring-[#0B7A0B] focus:border-transparent transition-all resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl font-bold text-sm bg-[#F7C600] hover:bg-[#E5B700] text-[#0A2D5B] hover:-translate-y-0.5 active:translate-y-0 shadow-xs hover:shadow-md transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed border border-transparent"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-[#0A2D5B]" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 text-[#0A2D5B]" />
              <span>Submit Official Inquiry</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
