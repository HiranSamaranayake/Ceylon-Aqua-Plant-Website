const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const Module = require('module');

// Compile security.ts and email.ts cleanly into scratch/unit_dist
const outDir = path.resolve('scratch/unit_dist');
try {
  execSync(
    'npx tsc src/lib/security.ts src/lib/email.ts --outDir scratch/unit_dist --module commonjs --moduleResolution node --esModuleInterop --target es2020 --skipLibCheck',
    { stdio: 'pipe' }
  );
} catch (e) {
  if (!fs.existsSync(path.join(outDir, 'email.js'))) {
    console.error(e.stdout?.toString(), e.stderr?.toString());
    throw e;
  }
}

// Rewrite @/lib/security import inside compiled email.js for direct Node require
const compiledEmailPath = path.join(outDir, 'email.js');
const compiledSecPath = path.join(outDir, 'security.js');
let emailJs = fs.readFileSync(compiledEmailPath, 'utf8');
emailJs = emailJs.replace(/require\(["']@\/lib\/security["']\)/g, 'require("./security")');
fs.writeFileSync(compiledEmailPath, emailJs, 'utf8');

// Mock resend module cleanly via require cache
const resendPkgPath = require.resolve('resend');
let mockSendBehavior = async () => ({ data: { id: 're_mock_default' }, error: null });
let lastSentArgs = null;

require.cache[resendPkgPath] = {
  id: resendPkgPath,
  filename: resendPkgPath,
  loaded: true,
  exports: {
    Resend: class MockResend {
      constructor(key) {
        this.apiKey = key;
        this.emails = {
          send: async (args) => {
            lastSentArgs = args;
            return mockSendBehavior(args);
          },
        };
      }
    },
  },
};

const sec = require(compiledSecPath);
const emailMod = require(compiledEmailPath);

(async () => {
  // 1. Security sanitization checks
  assert.strictEqual(
    sec.sanitizeSingleLine("Hello\r\nBcc: evil@attacker.com <b>Bold</b>"),
    "Hello Bcc: evil@attacker.com Bold"
  );
  assert.strictEqual(
    sec.escapeHtml('<script>alert("xss")</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;&#x2F;script&gt;'
  );
  console.log('PASS: Header injection & HTML XSS sanitization verified');

  // 2. Email HTML & Text template rendering + XSS protection
  const samplePayload = {
    inquiryId: 'inq-test-1',
    fullName: 'Nimali <script>alert(1)</script>',
    email: 'nimali@example.com',
    phone: '+94 77 555 1234',
    subject: 'Wholesale Tissue Culture Order',
    message: 'Line 1 <img src=x onerror=alert(1)>\nLine 2 pricing request.',
    plantReference: 'Anubias Broad leaf',
    submittedAtIso: '2026-12-14T05:00:00.000Z',
  };
  const html = emailMod.buildInquiryEmailHtml(samplePayload);
  assert(html.includes('Ceylon Aquatic Plants (Pvt) Ltd'));
  assert(html.includes('New Website Inquiry Notification'));
  assert(html.includes('nimali@example.com'));
  assert(html.includes('+94 77 555 1234'));
  assert(html.includes('Wholesale Tissue Culture Order'));
  assert(html.includes('Anubias Broad leaf'));
  assert(!html.includes('<script>'), 'Must escape script tags in HTML');
  assert(!html.includes('<img src=x'), 'Must strip/escape injected tags');

  const text = emailMod.buildInquiryEmailText(samplePayload);
  assert(text.includes('nimali@example.com'));
  assert(text.includes('Wholesale Tissue Culture Order'));
  console.log('PASS: Branded HTML & plain-text email templates verified');

  // 3. Missing API key
  delete process.env.RESEND_API_KEY;
  const noKey = await emailMod.sendContactNotificationEmail(samplePayload);
  assert.strictEqual(noKey.sent, false);
  assert.strictEqual(noKey.reason, 'NOT_CONFIGURED');
  console.log('PASS: Missing RESEND_API_KEY returns NOT_CONFIGURED safely');

  // 4. Reject Yahoo address used as verified sender
  process.env.RESEND_API_KEY = 're_test_valid_mock_key_123';
  process.env.CONTACT_NOTIFICATION_EMAIL = 'Ceylonaquaplants@yahoo.com';
  process.env.RESEND_FROM_EMAIL = 'Ceylon Aquatic Plants <Ceylonaquaplants@yahoo.com>';
  const badSender = await emailMod.sendContactNotificationEmail(samplePayload);
  assert.strictEqual(badSender.sent, false);
  assert.strictEqual(badSender.reason, 'INVALID_SENDER');
  console.log('PASS: Unverified Yahoo From sender rejected safely');

  // 5. Mocked Resend successful dispatch with Reply-To + Recipient
  process.env.RESEND_FROM_EMAIL = 'Ceylon Aquatic Plants <onboarding@resend.dev>';
  mockSendBehavior = async () => ({ data: { id: 're_mock_987' }, error: null });
  const sentOk = await emailMod.sendContactNotificationEmail(samplePayload);
  assert.strictEqual(sentOk.sent, true);
  assert.strictEqual(sentOk.emailId, 're_mock_987');
  assert.deepStrictEqual(lastSentArgs.to, ['Ceylonaquaplants@yahoo.com']);
  assert.strictEqual(lastSentArgs.replyTo, 'nimali@example.com');
  assert.strictEqual(lastSentArgs.subject, 'New Website Inquiry – Ceylon Aquatic Plants');
  assert.strictEqual(lastSentArgs.from, 'Ceylon Aquatic Plants <onboarding@resend.dev>');
  console.log('PASS: Resend send payload verified (To, Reply-To, Subject, From)');

  // 6. Mocked Resend provider error handling
  mockSendBehavior = async () => ({ data: null, error: { message: 'Domain not verified' } });
  const providerErr = await emailMod.sendContactNotificationEmail(samplePayload);
  assert.strictEqual(providerErr.sent, false);
  assert.strictEqual(providerErr.reason, 'PROVIDER_ERROR');
  console.log('PASS: Resend provider error caught cleanly');

  console.log('ALL EMAIL UNIT & MOCK TESTS PASSED!');
})().catch((e) => {
  console.error('UNIT TEST FAILED:', e);
  process.exit(1);
});
