// Sentry init for the Edge runtime (middleware, edge route handlers).
// Loaded from instrumentation.ts when NEXT_RUNTIME === "edge".
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,
  // PII left at the SDK's conservative default (none attached) — see
  // sentry.server.config.ts.
  environment: process.env.VERCEL_ENV || process.env.NODE_ENV,
});
