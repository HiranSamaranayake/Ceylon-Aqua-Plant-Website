// =========================================================================
// SECURITY & DEFENSE UTILITIES
// =========================================================================

// In-memory sliding window rate limiter
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(ip: string, maxRequests: number = 5, windowMs: number = 60000): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const clientData = rateLimitMap.get(ip);

  if (!clientData || now > clientData.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1 };
  }

  if (clientData.count >= maxRequests) {
    return { allowed: false, remaining: 0 };
  }

  clientData.count += 1;
  return { allowed: true, remaining: maxRequests - clientData.count };
}

// Sanitize string to prevent XSS
export function sanitizeInput(input: string): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>?/gm, "") // Strip HTML tags
    .trim();
}

// Sanitize single-line header/field strings (prevents email header CR/LF injection & oversized payloads)
export function sanitizeSingleLine(input: string, maxLength: number = 200): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/<[^>]*>?/gm, "")
    .replace(/[\r\n\0]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

// Sanitize multi-line message text while preserving intentional line breaks
export function sanitizeMultiline(input: string, maxLength: number = 5000): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/<[^>]*>?/gm, "")
    .replace(/\0/g, "")
    .trim()
    .slice(0, maxLength);
}

// Strictly escape special HTML characters before embedding untrusted text in HTML emails
export function escapeHtml(input: string): string {
  if (!input || typeof input !== "string") return "";
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\//g, "&#x2F;");
}

// Email and phone validation helpers
export function isValidEmailAddress(email: string): boolean {
  if (!email || email.length > 254 || /[\r\n\s]/.test(email)) return false;
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email);
}

export function isValidPhoneNumber(phone: string): boolean {
  if (!phone) return true; // Optional field unless explicitly entered
  if (phone.length > 30) return false;
  return /^[+]?[\d\s().-]{6,28}$/.test(phone);
}

// Short-window fingerprint deduplication against repeated automated bot submissions
const recentSubmissionHashes = new Map<string, number>();

export function checkDuplicateContentSpam(fingerprint: string, windowMs: number = 120000): boolean {
  const now = Date.now();
  recentSubmissionHashes.forEach((expiresAt, key) => {
    if (now > expiresAt) recentSubmissionHashes.delete(key);
  });
  const existing = recentSubmissionHashes.get(fingerprint);
  if (existing && now <= existing) {
    return true; // Duplicate within cooldown window
  }
  recentSubmissionHashes.set(fingerprint, now + windowMs);
  return false;
}

// Allowed MIME types for image and document uploads
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
export const ALLOWED_DOC_TYPES = ["application/pdf"];
export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_DOC_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

export function validateFileUpload(file: { type: string; size: number }, isDocument: boolean = false): { valid: boolean; error?: string } {
  const allowedTypes = isDocument ? ALLOWED_DOC_TYPES : ALLOWED_IMAGE_TYPES;
  const maxSize = isDocument ? MAX_DOC_SIZE_BYTES : MAX_IMAGE_SIZE_BYTES;

  if (!allowedTypes.includes(file.type)) {
    return {
      valid: false,
      error: `Invalid file format. Allowed types: ${allowedTypes.join(", ")}`,
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: `File is too large. Maximum allowed size is ${maxSize / (1024 * 1024)} MB.`,
    };
  }

  return { valid: true };
}
