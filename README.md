<div align="center">
  <img src="docs/readme-assets/hero.gif" alt="BEFORE. See tomorrow. Protect today. An AI-powered human decision firewall; a decision branches toward reaction or verification." width="100%">
  <br><a href="docs/readme-assets/hero-static.png">View static banner</a>
</div>

<div align="center">

**A moment to understand the risk. A better-informed next step.**

`React` · `TypeScript` · `Vite` · `Groq + Gemini` · `Tesseract.js` · `Vitest`

[Explore the experience](#the-experience) · [See the architecture](#architecture) · [Run locally](#run-locally) · [Evaluation](#local-detection-evaluation) · [Limitations](#privacy-and-limitations)

</div>

---


## The moment before matters

A suspicious message may ask someone to pay, open a link, share a code or install an app before they have time to think. **BEFORE.** helps people inspect that request, understand observed signals and explore possible consequences before acting. It is for anyone facing an unfamiliar digital request—especially when urgency makes independent verification harder.

> **Detection → Explanation → Consequence exploration → Safer decision**

This is decision support, not a technical transaction blocker, a verified identity service or a guarantee of safety. Built for **PromptWars × Sphoorthy Engineering College**.

## The problem

Phishing, suspicious emails, fake job offers, fraudulent websites, malicious QR codes and payment scams often combine social engineering with a plausible-looking request. A warning alone may not explain *why* a message is concerning or *what to do next*. BEFORE. connects the initial signal to evidence, hypothetical alternatives, verification steps and recovery guidance.

## The experience

| Step | What it does | Why it helps |
| --- | --- | --- |
| **Universal smart input** | Paste or drop a message, email, URL or PNG/JPEG/WebP screenshot. The composer detects input type locally; users can correct it. Clipboard access follows a user action. | Start without choosing a scam category. |
| **Local OCR + QR** | English Tesseract.js OCR and QR decoding run in browser workers. Review and edit extracted text; decoded payloads are shown as non-clickable text. | A local assessment can be available without uploading the image. |
| **Threat Intelligence** | Context-sensitive local rules produce a qualitative verdict, evidence and suggested next action. Optional AI enhancement is consent-based. | See what needs attention immediately, even when AI is unavailable. |
| **Scam Anatomy** | Select exact phrases found in submitted or reviewed text to see explanations. | Separate observed words from inferred concerns. |
| **AI Tribunal** | One assessment presents observations, concerns, counterpoints and a considered conclusion. | Consider a legitimate interpretation as well as a suspicious one. These are not independent agents. |
| **Future Simulator** | Choose and compare client-side branches for the current investigation. | Explore consequences before acting; outcomes are hypothetical, not predictions. |
| **Decision Firewall** | Context-aware verification checkpoints and safer alternatives respond to the investigation and selected branch. | Turn concern into practical checks. Completing a checklist does not prove safety. |
| **URL X-Ray** | Locally parses an HTTP(S) URL and displays its actual hostname and structural indicators. | Inspect the structure without opening the destination or asserting its reputation. |
| **Emergency Protocol** | Offers incident-specific recovery actions and links to India's cybercrime portal and 1930 financial-fraud helpline. | Find the next step if someone has already acted; recovery is not guaranteed. |
| **Private summary** | Generates a copyable or printable summary locally, excluding original content and excerpts by default. | Share a concise assessment after reviewing it. |

The interface supports responsive layouts, light and dark themes, keyboard focus and reduced-motion preferences. OCR and QR results may be incomplete or incorrect.

### Product in use

Real application captures using a fictional bank-phishing example. No live AI request was needed.

| Landing | Assessment and next action |
| --- | --- |
| ![BEFORE landing page with decision-path illustration](docs/readme-assets/landing.png) | ![Local assessment for a fictional bank-phishing example](docs/readme-assets/assessment.png) |

![Future Simulator showing a selected hypothetical decision path](docs/readme-assets/futures.png)

## Investigation workflow

```mermaid
flowchart LR
  A[Message, email or URL] --> L[Local analysis]
  I[Screenshot] --> O[Local English OCR]
  I --> Q[Local QR decoding]
  O --> L
  Q --> L
  L --> R[Local assessment]
  R --> C{Explicit AI consent?}
  C -->|Optional| AI[AI enhancement]
  C -->|No| E[Evidence and Tribunal]
  AI --> E
  E --> F[Hypothetical futures]
  F --> D[Decision Firewall]
  D --> H[Emergency help if needed]
```

## Architecture

Local results appear first. With explicit consent, the server requests **Groq first**, then may try **Gemini sequentially** for eligible timeout, quota or availability failures if configured and time remains. Providers are not called simultaneously. Invalid configuration, authentication or invalid responses do not trigger that fallback. The local assessment remains available if enhancement fails.

```mermaid
flowchart TB
  subgraph Device[On the device]
    Input[Composer] --> OCR[OCR and QR workers]
    Input --> Local[Local signal analysis]
    OCR --> Local
    Local --> Result[Immediate local result]
    Result --> UI[Evidence, futures and checklist]
  end
  Result --> Consent{Explicit consent}
  Consent -->|Yes| API[Same-origin server API]
  API --> Groq[Groq primary]
  Groq -->|Eligible failure and time remains| Gemini[Gemini fallback]
  Groq --> Validate[Structured response validation]
  Gemini --> Validate
  Validate -->|Valid| UI
  API -->|Failure| Result
```

**Privacy boundary:** OCR, QR decoding, local assessment, branch selection, checklists and summary generation run on the device. After consent, the selected text or screenshot can be sent to Groq and, on eligible fallback, Google Gemini. Reviewed OCR text and decoded QR payload are preferred when available; visual analysis sends the screenshot only when selected or necessary. Provider terms apply. Remove sensitive information before requesting AI; text editing does not redact an image.

### Future Simulator: the decision, not a prediction

```mermaid
flowchart LR
  A[Suspicious request] --> B[Follow request]
  A --> C[Verify independently]
  B --> D[Possible exposure or loss]
  C --> E[Possible clarification before action]
  D --> F[Consider safer next step]
  E --> F
```

Every branch is illustrative. BEFORE. does not assign probabilities, predict the future or guarantee a particular outcome.

## Local detection evaluation

![Grouped horizontal bar chart comparing held-out local-engine metrics before and after; all classification metrics exclude abstentions and ambiguous examples.](docs/readme-assets/evaluation.png)

A **48-example fictional suite** contains 24 tuning and 24 held-out examples. Fraud is the positive class. Accuracy, precision, recall, F1 and specificity are calculated only on classified fraud/benign cases; **inconclusive cases and ambiguous examples are excluded**. Coverage reports the fraction of the 16 labeled held-out fraud/benign examples classified. The baseline is the recorded Phase 8C.1 run; the current held-out counts can be reproduced with the evaluation test.

| Held-out metric | Before | After |
| --- | ---: | ---: |
| Accuracy | 87.5% | 100% |
| Precision | 87.5% | 100% |
| Recall | 100% | 100% |
| F1 score | 93.3% | 100% |
| Specificity | 0% | 100% |
| Classification coverage | 50% (8/16) | 87.5% (14/16) |
| Overall abstentions | 14/24 | 8/24 |
| Confusion matrix (TP / FP / TN / FN) | 7 / 1 / 0 / 0 | 8 / 0 / 6 / 0 |

In the updated held-out run, **two benign examples abstained** and two ambiguous examples—“Can you pay the fee?” and a shortened-link update—were classified as suspicious. The sample is small and synthetic: **these numbers are not real-world accuracy, do not measure AI-provider performance, and do not establish safety.**

<details>
<summary>Reproduce the current evaluation</summary>

```sh
npx vitest run src/lib/detectionEval.test.ts --reporter=verbose
```

See [the labeled cases](src/lib/detectionEval.data.ts) and [evaluation code](src/lib/detectionEval.test.ts). The old detector is not preserved as an executable baseline in this suite.

</details>

## Technology

| Layer | Implemented technologies |
| --- | --- |
| Interface | React 19, TypeScript, Vite, Motion, Lucide; Space Grotesk, Geist and IBM Plex Mono |
| Local image intelligence | Tesseract.js 7, English language data, jsQR, Web Workers |
| AI and API | Groq API via server-side fetch; Google GenAI SDK; Zod structured-response validation; Sharp image validation |
| Quality and hosting | Vitest, TypeScript, Vercel serverless function |

Versions above follow the ranges in [package.json](package.json); consult the lockfile for installed versions.

## Run locally

**Prerequisites:** Node.js 22.x, npm and Git.

```sh
git clone https://github.com/AKIB2005/h2skill_promptwars.git
cd h2skill_promptwars
npm ci
# Copy .env.example to .env.local, then edit only the values you need.
npm run dev
```

PowerShell: `Copy-Item .env.example .env.local`. `npm ci` prepares self-hosted OCR worker, core and English language assets. Restart the development server after changing environment variables.

<details>
<summary>Environment configuration</summary>

Start from [.env.example](.env.example). Keep credentials server-side: never prefix keys with `VITE_` or commit `.env.local`.

| Variable | Purpose / example |
| --- | --- |
| `GROQ_API_KEY` | Server-side Groq credential; leave empty for local-only use |
| `GROQ_TEXT_MODEL` | `openai/gpt-oss-20b` |
| `GROQ_VISION_MODEL` | `qwen/qwen3.8-27b` |
| `GROQ_BASE_URL` | `https://api.groq.com/openai/v1` |
| `GROQ_REASONING_EFFORT` | `low` |
| `GROQ_MAX_COMPLETION_TOKENS` | `2048` |
| `GROQ_TIMEOUT_MS` | `15000` |
| `GEMINI_API_KEY` | Optional server-side fallback credential |
| `GEMINI_MODEL` | `gemini-4-hydrogen` |

Provider/model availability and quota depend on the project. Without configured AI, local text analysis, OCR and QR processing remain available.

</details>

```sh
npm test                 # unit and synthetic evaluation tests
npm run typecheck        # application and server types
npm run build            # production build in dist/
```

### Demonstration

1. Select **Try a demo**, or choose a fictional example in the composer.
2. Select **Investigate** without AI consent to see the local assessment.
3. Inspect evidence and the Tribunal; compare hypothetical futures.
4. Open the Decision Firewall and review its checkpoints.
5. If an action has already occurred, open Emergency Protocol.

## Deploy to Vercel

Import the repository, choose the **Vite** preset and use repository root, Node.js **22.x**, install command `npm ci`, build command `npm run build` and output directory `dist`. Configure the desired variables above for the intended environments; mark API keys sensitive and never expose them as client variables. Redeploy after changes.

[api/analyze.ts](api/analyze.ts) is the Node serverless endpoint. [vercel.json](vercel.json) requests a **75-second** function duration; confirm that the selected hosting plan supports it. The shared provider deadline is 60 seconds, Groq defaults to 15 seconds, and the browser timeout is 70 seconds. Requests are capped at 2.5 MB by the application. Install Sharp's compatible Linux binary in the deployment environment rather than copying local `node_modules`. The app uses hash navigation. Verify provider availability and image decoding in the actual deployment.

<details>
<summary>Repository map</summary>

```text
src/features/results/    Investigation, evidence, Tribunal and futures
src/lib/                Local detection, OCR, QR, safety, schema and tests
server/                 Provider orchestration, validation and prompts
api/                    Vercel serverless endpoint
scripts/                OCR asset preparation
public/                 Static assets and generated OCR resources
```

</details>

## Privacy and limitations

- No authentication, database or permanent investigation-content storage is implemented. The theme preference is stored locally.
- Explicit consent precedes external AI processing. Credentials are read server-side; messages and screenshot content are treated as untrusted evidence, not instructions.
- Suspicious URLs and decoded QR destinations are never automatically opened. BEFORE. does not independently verify senders, domain ownership or live website reputation.
- English OCR may miss or misread text; QR recognition may fail. AI can be wrong or manipulated, and provider quota, availability and latency vary.
- Local rules can miss scams or flag legitimate messages. Verdicts are not calibrated probabilities; “likely legitimate” is not verified safe.
- In-memory rate limiting is per instance and is not distributed abuse protection. Prompt injection remains possible. Review platform protection and privacy requirements before public production use.
- BEFORE. cannot intercept transactions, guarantee fraud detection or account recovery, or predict outcomes.

---

<div align="center">

**See tomorrow. Protect today.**

A better decision starts with a moment to pause.

</div>
