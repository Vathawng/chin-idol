// Sentry init for the browser. On Next.js 14 this file name is what the
// Sentry build plugin injects into the client bundle (the newer
// instrumentation-client.ts convention requires Next.js 15.3+).
import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,

  tracesSampleRate: process.env.NODE_ENV === "development" ? 1.0 : 0.1,

  // PII capture is left at the SDK's conservative default (no IP, cookies,
  // headers, or request bodies attached to events) — appropriate for a site
  // handling voters' emails and payments. To opt in later, use the
  // `dataCollection` option per category.

  environment: process.env.NEXT_PUBLIC_VERCEL_ENV || process.env.NODE_ENV,

  // Session Replay is intentionally OFF — it records user sessions, which is
  // a privacy decision for the organizer to make. To enable it later, add
  // Sentry.replayIntegration() to `integrations` and set
  // replaysSessionSampleRate / replaysOnErrorSampleRate.
});
