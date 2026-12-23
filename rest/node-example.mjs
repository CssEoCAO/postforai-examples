import crypto from 'node:crypto';

const API_KEY = process.env.POSTFORAI_API_KEY;
if (!API_KEY) throw new Error('Set POSTFORAI_API_KEY (sp_test_... or sp_live_...)');

export function verifyWebhookSignature(rawBody, signatureHeader, secret) {
  const parts = Object.fromEntries(
    String(signatureHeader || '')
      .split(',')
      .map((p) => p.trim().split('='))
      .filter((kv) => kv.length === 2),
  );
  if (!parts.t || !parts.v1) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${parts.t}.${rawBody}`)
    .digest('hex');
  const a = Buffer.from(parts.v1, 'hex');
  const b = Buffer.from(expected, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const res = await fetch('https://postforai.com/v1/posts', {
  method: 'POST',
  headers: {
    'X-API-Key': API_KEY,
    'Idempotency-Key': `node-example-${Date.now()}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    caption: 'Published from Node.js using PostForAI sandbox.',
    social_accounts: ['test_x:demo', 'test_bluesky:demo'],
    scheduled_at: null,
  }),
});

console.log('HTTP', res.status, await res.json());
