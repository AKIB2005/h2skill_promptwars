# BEFORE.

A decision firewall for investigating suspicious content, understanding manipulation and considering consequences before acting. Its differentiator is an interactive consequence simulation paired with a foundation for evidence-based investigation.

## Setup

```sh
npm install
npm run dev
```

React, TypeScript, Vite, Motion, Lucide and CSS design tokens power Phase 1. Run `npm run typecheck`, `npm test`, and `npm run build` to verify.

## Status and privacy

Phase 1 includes a fictional simulator, investigation input, general decision guidance, emergency guidance and a structured tribunal preview. The AI engine is not connected; no results are generated. Submitted content is held only in the current page state, not permanently stored, and URLs are never fetched. No account is required. Theme preference alone is stored locally.

Future AI integration should use a secure Vercel serverless function with server-side secrets and explicit disclosure before sending content to a provider. No database, authentication or analytics is included. Never place API keys in client code.
