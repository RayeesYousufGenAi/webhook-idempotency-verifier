import crypto from "node:crypto";

export function signPayload(secret, payload) {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function verifyWebhook(secret, payload, signatureHex) {
  const expected = signPayload(secret, payload);
  const a = Buffer.from(expected, "hex");
  const b = Buffer.from(String(signatureHex || ""), "hex");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export class IdempotencyStore {
  constructor() {
    this.seen = new Set();
  }
  accept(eventId) {
    if (!eventId || this.seen.has(eventId)) return false;
    this.seen.add(eventId);
    return true;
  }
}
