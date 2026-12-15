export interface ContactPayload {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Honeypot field — must remain empty
}

export interface ContactValidationErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
  form?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  isSpam: boolean;
  sanitized: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  };
  errors: ContactValidationErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips ASCII control characters (excluding newlines/tabs in messages) and trims whitespace.
 */
export function sanitizeText(value: unknown, allowNewlines = false): string {
  if (typeof value !== 'string') return '';
  const cleaned = allowNewlines
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    : value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ');
  return cleaned.trim();
}

/**
 * Validates and sanitizes contact form payloads consistently on both client and server.
 */
export function validateContactPayload(input: Partial<ContactPayload>): ContactValidationResult {
  const honeypot = sanitizeText(input.website ?? '');
  const fullName = sanitizeText(input.fullName ?? '');
  const email = sanitizeText(input.email ?? '').toLowerCase();
  const subject = sanitizeText(input.subject ?? '');
  const message = sanitizeText(input.message ?? '', true);

  if (honeypot.length > 0) {
    return {
      valid: false,
      isSpam: true,
      sanitized: { fullName, email, subject, message },
      errors: { form: 'Submission blocked by spam protection.' },
    };
  }

  const errors: ContactValidationErrors = {};

  if (fullName.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (fullName.length > 100) {
    errors.fullName = 'Full name must be 100 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please provide a brief subject (at least 3 characters).';
  } else if (subject.length > 150) {
    errors.subject = 'Subject must be 150 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  } else if (message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    sanitized: { fullName, email, subject, message },
    errors,
  };
}

/**
 * Validates that a server-configured webhook URL uses HTTPS and does not target
 * loopback, private, or cloud metadata network addresses.
 */
export function isSafeWebhookUrl(rawUrl: string | undefined): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();

    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '[::1]' ||
      host.endsWith('.local') ||
      host.endsWith('.internal')
    ) {
      return false;
    }

    // Block RFC1918, link-local / cloud metadata (169.254.x.x), and CGNAT IPv4 ranges
    if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
      const parts = host.split('.').map(Number);
      const [a, b] = parts;
      if (
        a === 10 ||
        a === 127 ||
        a === 0 ||
        (a === 169 && b === 254) ||
        (a === 172 && b >= 16 && b <= 31) ||
        (a === 192 && b === 168) ||
        (a === 100 && b >= 64 && b <= 127)
      ) {
        return false;
      }
    }

    return true;
  } catch {
    return false;
  }
}

/**
 * In-memory sliding-window rate limiter keyed by client identifier.
 */
export class SlidingWindowRateLimiter {
  private readonly maxRequests: number;
  private readonly windowMs: number;
  private readonly buckets = new Map<string, number[]>();

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  check(key: string, now = Date.now()): { allowed: boolean; remaining: number; retryAfterSeconds: number } {
    const cutoff = now - this.windowMs;
    const timestamps = (this.buckets.get(key) ?? []).filter((ts) => ts > cutoff);

    if (timestamps.length >= this.maxRequests) {
      const oldest = timestamps[0] ?? now;
      const retryAfterMs = Math.max(1000, oldest + this.windowMs - now);
      this.buckets.set(key, timestamps);
      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    timestamps.push(now);
    this.buckets.set(key, timestamps);

    // Prevent unbounded map growth under rotating keys
    if (this.buckets.size > 2000) {
      for (const [entryKey, times] of this.buckets.entries()) {
        if (times.every((ts) => ts <= cutoff)) {
          this.buckets.delete(entryKey);
        }
      }
    }

    return {
      allowed: true,
      remaining: Math.max(0, this.maxRequests - timestamps.length),
      retryAfterSeconds: 0,
    };
  }
}

/**
 * Builds a pre-filled mailto URI as an honest fallback when automated mail delivery is unconfigured.
 */
export function buildMailtoFallback(
  recipientEmail: string,
  payload: Pick<ContactPayload, 'fullName' | 'email' | 'subject' | 'message'>,
): string {
  const safeSubject = payload.subject.trim() || 'Portfolio Inquiry';
  const bodyLines = [
    `Name: ${payload.fullName.trim()}`,
    `Reply-To: ${payload.email.trim()}`,
    '',
    payload.message.trim(),
  ];
  const params = new URLSearchParams({
    subject: `[karthikbingi.com] ${safeSubject}`,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
