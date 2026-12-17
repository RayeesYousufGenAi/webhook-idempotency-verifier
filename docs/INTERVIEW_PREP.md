# Interview Preparation — `webhook-idempotency-verifier`

- **Category:** Full-Stack Software Engineering
- **Target Role:** Backend / API Engineer
- **Problem Solved:** Verifies webhook payloads with `crypto.timingSafeEqual` HMAC-SHA256 signatures and deduplicates replayed event IDs.
- **Testing Strategy:** Deterministic offline tests (`1/1` passing via `npm test`).
- **Security & Privacy:** No hardcoded credentials; operates on synthetic or isolated test fixtures.
