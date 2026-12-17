import test from "node:test";
import assert from "node:assert/strict";
import { IdempotencyStore, signPayload, verifyWebhook } from "../src/webhook.mjs";

test("verifyWebhook validates HMAC signatures and IdempotencyStore rejects replays", () => {
  const secret = "test-secret-key";
  const body = JSON.stringify({ event: "invoice.paid", id: "evt_1" });
  const sig = signPayload(secret, body);
  assert.equal(verifyWebhook(secret, body, sig), true);
  assert.equal(verifyWebhook(secret, body, "00".repeat(32)), false);

  const store = new IdempotencyStore();
  assert.equal(store.accept("evt_1"), true);
  assert.equal(store.accept("evt_1"), false);
});
