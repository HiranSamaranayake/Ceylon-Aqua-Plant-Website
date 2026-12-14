const assert = require('assert');

const BASE = 'http://localhost:3000';

async function postContact(payload, ip = '10.0.0.1') {
  const res = await fetch(`${BASE}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': ip,
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  return { status: res.status, data };
}

(async () => {
  // 1. Check /contact page HTML
  const pageRes = await fetch(`${BASE}/contact`);
  assert.strictEqual(pageRes.status, 200, 'GET /contact must return 200');
  const html = await pageRes.text();
  for (const needle of ['full_name', 'email', 'phone', 'subject', 'message', 'Ceylonaquaplants@yahoo.com', 'maps']) {
    // Check case-insensitive for contact details/map
    if (!html.toLowerCase().includes(needle.toLowerCase())) {
      throw new Error(`/contact HTML missing expected element: ${needle}`);
    }
  }
  assert(!html.includes('SUPABASE_SERVICE_ROLE_KEY'), 'Must never leak service role key');
  assert(!html.includes('RESEND_API_KEY'), 'Must never leak Resend key');
  console.log('PASS: GET /contact UI & secret leak check');

  // 2. Validation checks (each on distinct IP to isolate rate limit)
  const bad1 = await postContact({ full_name: 'A', email: 'a@b.com', subject: 'Test Subject', message: 'Valid long inquiry message here' }, '10.1.0.1');
  assert.strictEqual(bad1.status, 400);
  console.log('PASS: Missing/short full_name -> 400');

  const bad2 = await postContact({ full_name: 'Alex', email: 'invalid-email', subject: 'Test Subject', message: 'Valid long inquiry message here' }, '10.1.0.2');
  assert.strictEqual(bad2.status, 400);
  console.log('PASS: Invalid email -> 400');

  const bad3 = await postContact({ full_name: 'Alex', email: 'alex@example.com', phone: 'not-a-phone!!!', subject: 'Test Subject', message: 'Valid long inquiry message here' }, '10.1.0.3');
  assert.strictEqual(bad3.status, 400);
  console.log('PASS: Invalid phone -> 400');

  const bad4 = await postContact({ full_name: 'Alex', email: 'alex@example.com', subject: 'Hi', message: 'Valid long inquiry message here' }, '10.1.0.4');
  assert.strictEqual(bad4.status, 400);
  console.log('PASS: Short subject -> 400');

  const bad5 = await postContact({ full_name: 'Alex', email: 'alex@example.com', subject: 'Export Quote', message: 'Short' }, '10.1.0.5');
  assert.strictEqual(bad5.status, 400);
  console.log('PASS: Short message -> 400');

  // 3. Honeypot check
  const bot = await postContact({
    full_name: 'Bot Name',
    email: 'bot@example.com',
    subject: 'Buy Cheap Traffic',
    message: 'Click this link right now for rewards',
    website_trap: 'http://spam.test',
  }, '10.1.0.6');
  assert.strictEqual(bot.status, 400);
  console.log('PASS: Honeypot spam trap -> 400');

  // 4. Valid submission when Resend credentials are NOT yet set locally -> 503 pending, NO false success
  const subId = `test-sub-${Date.now()}`;
  const validPayload = {
    full_name: 'Test Customer',
    email: 'customer@example.com',
    phone: '+94 77 123 4567',
    subject: 'Wholesale Plant Availability',
    message: 'Hello, we would like to inquire about wholesale export quantities and pricing.',
    submission_id: subId,
    form_started_at: Date.now() - 5000,
  };
  const firstAttempt = await postContact(validPayload, '10.2.0.1');
  assert.strictEqual(firstAttempt.status, 503, `Expected 503 when RESEND_API_KEY unconfigured, got ${firstAttempt.status}`);
  assert.strictEqual(firstAttempt.data.success, false, 'Must not return success=true when email was not sent');
  assert.strictEqual(firstAttempt.data.emailStatus, 'pending');
  assert(firstAttempt.data.inquiry_id, 'Inquiry record must still be saved with an id');
  console.log('PASS: Unconfigured Resend returns 503 pending without false success, id:', firstAttempt.data.inquiry_id);

  // 5. Retry with same submission_id must reuse existing inquiry record (zero duplicate)
  const retryAttempt = await postContact(validPayload, '10.2.0.1');
  assert.strictEqual(retryAttempt.status, 503);
  assert.strictEqual(retryAttempt.data.inquiry_id, firstAttempt.data.inquiry_id, 'Retry must NOT create duplicate inquiry record');
  console.log('PASS: Retry preserves exact inquiry_id without duplicating DB record');

  // 6. Rate limiting check (max 5 per min per IP -> 6th returns 429)
  const rateIp = '10.3.0.99';
  for (let i = 0; i < 5; i++) {
    await postContact({ full_name: 'A', email: 'bad', subject: 'x', message: 'y' }, rateIp);
  }
  const rateBlocked = await postContact({ full_name: 'Alex', email: 'alex@example.com', subject: 'Rate Test', message: 'Checking rate limiter enforcement' }, rateIp);
  assert.strictEqual(rateBlocked.status, 429, `Expected 429 after 5 requests, got ${rateBlocked.status}`);
  console.log('PASS: Rate limiter enforces max 5/min -> 429');

  console.log('ALL LIVE CONTACT API & SECURITY CHECKS PASSED!');
})().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
