# BEFORE.

BEFORE is a decision firewall for suspicious content. It combines transparent local signal extraction with optional Gemini reasoning and an interactive fictional consequence simulator. Its visual system uses a Swiss editorial grid, paper/carbon surfaces, vermilion, Space Grotesk, Geist and IBM Plex Mono.

## Local development

```sh
npm install
npm run dev
npm test
npm run build
```

Copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` and optionally `GEMINI_MODEL` to enable Gemini. The default is `gemini-4-hydrogen`; a model appearing in the SDK listing does not guarantee quota or availability. Vite provides a local `/api/analyze` middleware; restart after changing environment variables. The key is server-only and must never use a `VITE_` prefix. Without a key, the API returns explicitly labeled local heuristic results; the local-check button works entirely in the browser.

## Deployment

Deploy the Vite project to Vercel with its `api/analyze.ts` serverless function. Configure the environment variables in Vercel and select a model available to your key. The provider timeout is 60 seconds, the browser timeout is 70 seconds, and the function requests a 75-second maximum duration; ensure your Vercel plan and function settings support it. The in-memory rate limiter is best-effort per instance, not a distributed production quota; use platform-level protection before public production use.

## Security and limitations

Consent is required before submitting text to Gemini. Remove passwords, OTPs, financial details and other secrets. No account or permanent content storage is used by this application; the provider receives submitted content when enabled and may process it under its terms. No suspicious URL is opened, resolved or checked for reputation. Local patterns and AI output are fallible indicators, not proof of fraud or safety. The model treats content as untrusted data, but prompt-injection resistance cannot be guaranteed. No sensitive input is intentionally logged.

Text, email, URLs and consented screenshots are supported. PNG, JPEG and WebP files up to 5 MB are decoded and compressed locally before upload; the server validates and decodes image bytes again, keeping requests under the deployment body limit. Screenshot analysis requires Gemini; if unavailable, manually enter visible text for a local check. Each assessment now includes Tribunal perspectives and illustrative decision branches in the same request. The simulator switches branches locally without further API calls. Local-check branches are generic, deterministic guidance rather than personalized predictions.

## Decision checkpoint and recovery

The investigation-aware Decision Firewall provides client-side checklists and does not block transactions. Completion is not proof of safety. Recovery selections remain in the browser and produce incident-specific guidance, including India’s official cybercrime reporting options. No recovery or checklist interactions make AI requests. Deterministic futures are category-aware illustrations, not predictions.

## Screenshot privacy

Screenshots may contain sensitive information. Remove private details before consenting. Image data is held in memory and sent to Gemini only for a consented request; it is not permanently stored by this application. Screenshot text may be misread. QR codes are not decoded and destinations are not verified or opened. Server-side image validation uses Sharp; deployment must support its native runtime dependency.
