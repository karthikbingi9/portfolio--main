import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoFallback,
  isSafeWebhookUrl,
  SlidingWindowRateLimiter,
  validateContactPayload,
} from './contactValidation';

test('validateContactPayload rejects empty fields with specific messages', () => {
  const result = validateContactPayload({
    fullName: '',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactPayload flags honeypot submissions as spam', () => {
  const result = validateContactPayload({
    fullName: 'Test Recruiter',
    email: 'recruiter@example.com',
    subject: 'DevOps Internship Opportunity',
    message: 'Hello Karthik, we reviewed your Jenkins and Docker projects.',
    website: 'https://spam.example.com',
  });
  assert.equal(result.valid, false);
  assert.equal(result.isSpam, true);
});

test('validateContactPayload accepts and sanitizes valid messages', () => {
  const result = validateContactPayload({
    fullName: '  Ananya   Rao \u0007 ',
    email: '  ANANYA@Example.com ',
    subject: 'Cloud Support Role Inquiry',
    message: 'Hi Karthik,\nWe would like to discuss an entry-level cloud support internship.',
  });
  assert.equal(result.valid, true);
  assert.equal(result.sanitized.fullName, 'Ananya Rao');
  assert.equal(result.sanitized.email, 'ananya@example.com');
  assert.equal(result.sanitized.subject, 'Cloud Support Role Inquiry');
  assert.ok(result.sanitized.message.includes('\n'));
});

test('isSafeWebhookUrl permits external HTTPS and blocks private/loopback/HTTP URLs', () => {
  assert.equal(isSafeWebhookUrl('https://formspree.io/f/example'), true);
  assert.equal(isSafeWebhookUrl('http://formspree.io/f/example'), false);
  assert.equal(isSafeWebhookUrl('https://localhost:8080/hook'), false);
  assert.equal(isSafeWebhookUrl('https://127.0.0.1/hook'), false);
  assert.equal(isSafeWebhookUrl('https://169.254.169.254/latest/meta-data/'), false);
  assert.equal(isSafeWebhookUrl('https://10.0.0.5/internal'), false);
  assert.equal(isSafeWebhookUrl('https://192.168.1.10/hook'), false);
});

test('SlidingWindowRateLimiter enforces max requests within window and resets after expiry', () => {
  const limiter = new SlidingWindowRateLimiter(2, 60_000);
  const t0 = 1_000_000;

  assert.equal(limiter.check('1.2.3.4', t0).allowed, true);
  assert.equal(limiter.check('1.2.3.4', t0 + 1000).allowed, true);

  const blocked = limiter.check('1.2.3.4', t0 + 2000);
  assert.equal(blocked.allowed, false);
  assert.ok(blocked.retryAfterSeconds >= 58);

  const afterWindow = limiter.check('1.2.3.4', t0 + 61_000);
  assert.equal(afterWindow.allowed, true);
});

test('buildMailtoFallback creates properly encoded mailto link', () => {
  const link = buildMailtoFallback('karthikbingi9@gmail.com', {
    fullName: 'Recruiter',
    email: 'hr@company.com',
    subject: 'DevOps Internship',
    message: 'Let us connect regarding a cloud role.',
  });
  assert.ok(link.startsWith('mailto:karthikbingi9@gmail.com?'));
  assert.ok(link.includes('DevOps%20Internship'));
});
