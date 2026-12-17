# webhook-idempotency-verifier

> **Timing-Safe HMAC-SHA256 Webhook & Replay Guard** — Part of Rayees Yousuf's AI Evaluation, Agentic AI & Software Engineering Portfolio.

[![Category](https://img.shields.io/badge/Category-Full-Stack%20Software%20Engineering-0EA5E9?style=flat-square)](https://rayeesyousufgenai.github.io/rayees-ai-engineering-portfolio/)
[![Stack](https://img.shields.io/badge/Stack-Node.js-339933?style=flat-square)](#technology-stack)
[![Tests](https://img.shields.io/badge/Tests-1%2F1%20Passing-10B981?style=flat-square)](#testing)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=flat-square)](LICENSE)

## 1. Problem & Relevance
Verifies webhook payloads with `crypto.timingSafeEqual` HMAC-SHA256 signatures and deduplicates replayed event IDs.

**Who uses this:** Backend engineers building reliable webhook consumers.  
**Target Role Alignment:** `Backend / API Engineer`

## 2. Key Features
- **Zero-Dependency Core:** Runs completely offline without paid API keys or external SaaS dependencies.
- **Deterministic & Reproducible:** Clear pass/fail criteria and structured JSON/dict outputs suitable for CI gates.
- **Automated Verification:** Includes unit/integration tests and GitHub Actions CI (`ci.yml`).
- **Transparent Provenance:** Built for reproducible evaluation and clearly separates synthetic fixtures from human-authored ground truth.

## 3. Architecture
```text
Input / Fixture  ──▶  Core Engine (src/webhook.mjs)  ──▶  Structured Output (Boolean signature check + idempotent accept)
                             │
                             ▼
                    Automated Tests (tests/webhook.test.mjs)
```

## 4. Technology Stack
- **Language / Runtime:** Node.js (Node.js 20+ ESM)
- **Testing:** `node --test`
- **CI/CD:** GitHub Actions (`.github/workflows/ci.yml`)

## 5. Installation & Quick Start
```bash
git clone https://github.com/RayeesYousufGenAi/webhook-idempotency-verifier.git
cd webhook-idempotency-verifier
```

### Usage
```bash
npm test
```
Expected output structure: `Boolean signature check + idempotent accept`.

## 6. Testing
Run the full automated test suite locally:
```bash
npm test
```
Verified status: **1/1 tests passing** (`0` failures).

## 7. Known Limitations
- Uses deterministic baseline heuristics so benchmarks run offline and reproducibly without paid LLM inference costs.
- Should be paired with domain-expert human review when deploying to high-stakes production workflows.

## 8. Security & Privacy
- Never commit API keys, credentials, or confidential data; see [SECURITY.md](SECURITY.md).
- All included fixtures are synthetic or isolated educational test cases.

## 9. Roadmap
- Add optional live LLM/Ollama adapter alongside the deterministic baseline.
- Expand benchmark fixture coverage and export HTML/Markdown summary reports.

## 10. License & Maintainer
- **License:** [MIT](LICENSE)
- **Maintainer:** **Rayees Yousuf** — [GitHub](https://github.com/RayeesYousufGenAi) • [LinkedIn](https://linkedin.com/in/rayeesyousuf) • [Portfolio](https://rayeesyousuf.is-a.dev)
- *Disclosure:* Engineered with AI-assisted development workflows and verified via automated test execution.
