# BEFORE.

**See tomorrow. Protect today.**

BEFORE. is a digital decision-support experience built for the PromptWars × Sphoorthy Engineering College hackathon. Suspicious messages often create urgency before a person can check the facts. BEFORE helps people examine the signals and explore possible consequences **before** acting—not just classify a message.

## Five modules

1. **Threat Intelligence** — investigate a message, email, URL, or screenshot with local signals and optional Gemini analysis.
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
  D -->|Yes, with consent| E[Vercel function → Gemini]
  D -->|No or no text API key| F[Local heuristic assessment]
  E --> G[Validated assessment]
  F --> G
  G --> H[Evidence and Tribunal]
  H --> I[Hypothetical futures]
  I --> J[Decision Firewall]
  J --> K[Emergency Protocol if needed]
```

Screenshot text can be recognized locally in English and reviewed before a local check; optional visual analysis requires Gemini. Screenshots are decoded and compressed in the browser and validated again on the server. Links and QR destinations are not opened, resolved, or reputation-checked.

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

Set `GEMINI_API_KEY` to your server-side key and `GEMINI_MODEL=gemini-4-hydrogen` in `.env.local`. Never use a `VITE_` prefix for the key. Restart the development server after changing environment values. Without a key, text requests can use the clearly labeled local heuristic; screenshots require AI. Provider failures also leave the local check available.

## Vercel deployment

Import the repository and select the **Vite** framework preset. Set the project root to this repository, install command `npm ci`, build command `npm run build`, output directory `dist`, and Node.js 22.x. Set `GEMINI_API_KEY` as a sensitive server environment variable and `GEMINI_MODEL=gemini-4-hydrogen` for the intended environments. Do not put either secret in client-side variables. Redeploy after changing environment settings.

`api/analyze.ts` is the Node.js serverless endpoint; `vercel.json` requests a 75-second maximum duration. The provider timeout is 60 seconds and the browser timeout is 70 seconds. Confirm your plan and function settings permit that duration. The application caps JSON requests at 2.5 MB, below Vercel’s standard 4.5 MB function payload limit. Sharp must install its compatible Linux native binary during deployment; do not copy local `node_modules`. The app currently uses hash navigation and needs no SPA deep-link rewrite. Verify the deployed API and native image decode after deployment.

## Privacy and security

No authentication, database, analytics or permanent submission storage is implemented. Only the theme preference is stored locally. Explicit consent is required before content is transmitted to the AI endpoint; Google receives submitted content when Gemini is configured, subject to its terms. Remove passwords, OTPs, financial information and other sensitive details. Do not submit real secrets to a demo.

The server validates request shape, body size, image format and decoding, applies a timeout, and avoids intentionally logging submitted content. User content and image text are treated as untrusted evidence. Prompt injection and AI mistakes remain possible. In-memory rate limiting is **per instance**, can reset, and is not distributed abuse protection. Add platform-level protection and appropriate privacy controls before public production use.

## Demo for judges

1. Choose **Try a demo** and select a fictional example in the investigation workspace.
2. Select **Local check only**—no key or provider availability is required.
3. Review evidence and Tribunal perspectives.
4. Choose and compare possible futures; they are illustrations, not predictions.
5. Continue to the Decision Firewall and check verification steps.
6. If someone has already acted, open Emergency Protocol for action-specific guidance.

## Limitations and roadmap

Local indicators can miss scams or flag legitimate messages. AI output can be wrong; screenshot text may be misread. Risk labels are not calibrated probabilities. BEFORE cannot block transactions, guarantee detection or recovery, or predict the future. Provider availability, quota and latency vary. The deployed function, Linux Sharp binary and live multimodal assessment must be verified in the target Vercel environment. Future work may include stronger abuse protection, accessibility audits, broader localization and validated integrations—without implying those capabilities exist today.

Built for **PromptWars × Sphoorthy Engineering College**.
## Local screenshot OCR

English screenshot text can be recognized locally with Tesseract.js in a Web Worker, reviewed and corrected before the local assessment. OCR runs on the device; it can be inaccurate or miss text. The worker, WebAssembly core and English data are self-hosted from generated `public/ocr/` assets during `npm ci` and builds. OCR is lazy-loaded; language-data caching is disabled. Images and extracted content are not intentionally stored. AI visual enhancement remains optional and requires separate consent.
## Evidence inspection and private summaries

Scam Anatomy highlights only exact matches in the current message or reviewed OCR text, and explains why a signal may matter. An unmatched visual AI finding cannot be highlighted as verified text. The Decision Firewall offers context-specific verification steps and an optional copyable response; disengagement and independent verification are preferred. The locally generated summary excludes original content and excerpts by default, and can be copied or printed through the browser. Review it before sharing. Future Simulator outcomes remain hypothetical.
