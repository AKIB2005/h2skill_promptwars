# BEFORE.

**See tomorrow. Protect today.**

BEFORE. is a digital decision-support experience built for the PromptWars × Sphoorthy Engineering College hackathon. Suspicious messages often create urgency before a person can check the facts. BEFORE helps people examine the signals and explore possible consequences **before** acting—not just classify a message.

## Five modules

1. **Threat Intelligence** — investigate a message, email, URL, or screenshot with local signals and optional Groq analysis with Gemini fallback.
2. **AI Tribunal** — compare observations, concerns and legitimate alternatives in a single assessment. Perspectives are not independent agents.
3. **Future Simulator** — explore hypothetical decision branches and their possible consequences. Branch interactions run locally.
4. **Decision Firewall** — use an investigation-aware verification checklist. This is decision support, not a technical transaction blocker.
5. **Emergency Protocol** — get incident-specific recovery steps, including India’s cybercrime reporting portal and financial-fraud helpline.

## How it works

```mermaid
flowchart LR
  A[Message, URL or screenshot] --> B[Consent and validation]
  B --> C[Local signal extraction]
  C --> D{AI requested?}
  D -->|Yes, with consent| E[Vercel function → Groq → Gemini fallback]
  D -->|No or no text API key| F[Local heuristic assessment]
  E --> G[Validated assessment]
  F --> G
  G --> H[Evidence and Tribunal]
  H --> I[Hypothetical futures]
  I --> J[Decision Firewall]
  J --> K[Emergency Protocol if needed]
```

Screenshot text can be recognized locally in English and reviewed before a local check; optional visual analysis requires an AI provider. Screenshots are decoded and compressed in the browser and validated again on the server. Links and QR destinations are not opened, resolved, or reputation-checked.

## Technology

React, strict TypeScript, Vite, Motion, Lucide, Zod, Vitest, Sharp, and the official Google GenAI SDK. Swiss editorial styling uses Space Grotesk, Geist and IBM Plex Mono.

## Local setup

Use Node.js 22 and npm:

```sh
npm ci
# Copy .env.example to .env.local and configure the variables below
npm run dev
npm test
npm run typecheck
npm run build
```

Set `GROQ_API_KEY` and `GROQ_TEXT_MODEL=openai/gpt-oss-20b`, `GROQ_VISION_MODEL=qwen/qwen3.8-27b` in `.env.local`. Configure `GROQ_BASE_URL=https://api.groq.com/openai/v1`, `GROQ_REASONING_EFFORT=low`, `GROQ_MAX_COMPLETION_TOKENS=2048`, and `GROQ_TIMEOUT_MS=15000`. Optionally set `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-4-hydrogen` for fallback. Never use a `VITE_` prefix for either key. Restart the development server after changing environment values. Without Groq configuration, local text and local OCR remain available; no external provider is contacted. Provider failures leave the local check available.

## Vercel deployment

Import the repository and select the **Vite** framework preset. Set the project root to this repository, install command `npm ci`, build command `npm run build`, output directory `dist`, and Node.js 22.x. Set the Groq variables above as server environment variables (mark `GROQ_API_KEY` sensitive); optionally set sensitive `GEMINI_API_KEY` and `GEMINI_MODEL=gemini-4-hydrogen` for fallback in the intended environments. Do not put either secret in client-side variables. Redeploy after changing environment settings.

`api/analyze.ts` is the Node.js serverless endpoint; `vercel.json` requests a 75-second maximum duration. The shared provider deadline is 60 seconds, the Groq budget defaults to 15 seconds, and the browser timeout is 70 seconds. Confirm your plan and function settings permit that duration. The application caps JSON requests at 2.5 MB, below Vercel’s standard 4.5 MB function payload limit. Sharp must install its compatible Linux native binary during deployment; do not copy local `node_modules`. The app currently uses hash navigation and needs no SPA deep-link rewrite. Verify the deployed API and native image decode after deployment.

## Privacy and security

No authentication, database, analytics or permanent submission storage is implemented. Only the theme preference is stored locally. Explicit consent is required before content is transmitted to the AI endpoint; Groq receives submitted content after consent; if Groq temporarily fails, Google Gemini may receive it as a fallback under the same explicit consent, subject to each provider’s terms. Remove passwords, OTPs, financial information and other sensitive details. Do not submit real secrets to a demo.

The server validates request shape, body size, image format and decoding, applies a timeout, and avoids intentionally logging submitted content. User content and image text are treated as untrusted evidence. Prompt injection and AI mistakes remain possible. In-memory rate limiting is **per instance**, can reset, and is not distributed abuse protection. Add platform-level protection and appropriate privacy controls before public production use.

## Demo for judges

1. Choose **Try a demo** and select a fictional example in the investigation workspace.
2. Select **Investigate** without enabling AI consent—no key or provider availability is required.
3. Review evidence and Tribunal perspectives.
4. Choose and compare possible futures; they are illustrations, not predictions.
5. Continue to the Decision Firewall and check verification steps.
6. If someone has already acted, open Emergency Protocol for action-specific guidance.

## Limitations and roadmap

Local indicators can miss scams or flag legitimate messages. AI output can be wrong; screenshot text may be misread. Risk labels are not calibrated probabilities. BEFORE cannot block transactions, guarantee detection or recovery, or predict the future. Provider availability, quota and latency vary. The deployed function, Linux Sharp binary and live multimodal assessment must be verified in the target Vercel environment. Future work may include stronger abuse protection, accessibility audits, broader localization and validated integrations—without implying those capabilities exist today.

Built for **PromptWars × Sphoorthy Engineering College**.
## Local screenshot OCR

English screenshot text can be recognized locally with Tesseract.js in a Web Worker, reviewed and corrected before the local assessment. OCR runs on the device; it can be inaccurate or miss text. The worker, WebAssembly core and English data are self-hosted from generated `public/ocr/` assets during `npm ci` and builds. OCR is lazy-loaded; language-data caching is disabled. Images and extracted content are not intentionally stored. AI visual enhancement remains optional and requires explicit consent for Groq and possible Gemini fallback.
## Evidence inspection and private summaries

Scam Anatomy highlights only exact matches in the current message or reviewed OCR text, and explains why a signal may matter. An unmatched visual AI finding cannot be highlighted as verified text. The Decision Firewall offers context-specific verification steps and an optional copyable response; disengagement and independent verification are preferred. The locally generated summary excludes original content and excerpts by default, and can be copied or printed through the browser. Review it before sharing. Future Simulator outcomes remain hypothetical.

## Hybrid provider behavior

Local analysis appears immediately. With consent, Groq processes text via GPT-OSS 20B or explicitly selected screenshots via Qwen 3.8 27B. Reviewed OCR text is preferred over image transmission when available. On timeout, quota or provider availability errors only, Gemini is attempted sequentially if configured and time remains; authentication, configuration and invalid-response failures do not trigger fallback. Responses are schema-validated. Logs contain only provider, status category and timing—not submitted content. Provider limits and availability may vary.
## Smart input and QR privacy

The universal composer detects text, email headers and complete HTTP(S) URLs locally; the user can correct the detected type. Uploaded or pasted PNG, JPEG and WebP images are processed automatically with local OCR and a lazy-loaded QR worker. Decoded QR payloads are shown as non-clickable text and are not opened or verified. Local checks may use OCR text and the decoded payload; OCR and QR recognition can fail or misread content. Clipboard access is requested only after a click or paste gesture. AI enhancement still requires explicit consent and defaults to sending extracted text rather than the image when available.

### Decision-first assessment and URL X-ray
The local assessment surfaces a suggested next step and shortcuts to evidence, Tribunal, possible futures and emergency help. URL X-ray parses the first HTTP(S) address locally and shows its actual hostname and structural indicators without opening it or checking reputation. It does not identify a registrable domain or establish legitimacy. Remove sensitive content before optional AI enhancement; pattern-based redaction is not provided.

### Contextual local verdicts
Local analysis distinguishes requests for credentials or payment from some common notifications and negations. Verdicts are qualitative and informational: likely legitimate does not verify a sender; inconclusive means more context is needed. Rules can miss deceptive wording or flag legitimate requests. AI results remain separately labeled and have not been evaluated by the synthetic local-engine suite. The suite in `src/lib/detectionEval.data.ts` contains 48 fictional examples, half held out; its small, synthetic results are not a production accuracy claim.
