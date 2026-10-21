// Next.js server-side registration hook (stable since Next 14.0.4). Loads the
// matching Sentry init for whichever server runtime is booting.
import * as Sentry from "@sentry/nextjs";

export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./sentry.server.config");
  }

  if (process.env.NEXT_RUNTIME === "edge") {
    await import("./sentry.edge.config");
  }
}

// Captures unhandled server-side request errors. The hook fires on Next.js 15+;
// on 14.2.x it's harmlessly ignored and server errors are still captured via
// the Sentry build plugin's automatic route/server-component wrapping.
export const onRequestError = Sentry.captureRequestError;
