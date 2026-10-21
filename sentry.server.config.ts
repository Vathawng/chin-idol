// Sentry init for the Node.js server runtime (API routes, server components,
// server actions). Loaded from instrumentation.ts when NEXT_RUNTIME === "nodejs".
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,

  // Request tracing. Full sampling in dev; 10% in production to keep volume
  // (and cost) reasonable under voting-round traffic spikes.
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // PII capture is left at the SDK's conservative default: IP addresses,
  // cookies, request headers, and bodies are NOT attached to events. This site
  // processes voters' emails and payment data, and none of that should leak
  // into error reports — see the site privacy policy. To opt in later, use the
  // `dataCollection` option per category.

  // Tag events with the deploy environment so prod/preview are separable.
  environment: process.env.VERCEL_ENV || process.env.NODE_ENV,
});
