// In @sentry/nextjs v11 the build-time config helper lives in the ./config
// subpath (the main entry is runtime-only), so import withSentryConfig there.
import { withSentryConfig } from "@sentry/nextjs/config";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**.supabase.co' },
    ],
  },
};

export default withSentryConfig(nextConfig, {
  // Org/project and the source-map upload token are read from the environment
  // (SENTRY_ORG, SENTRY_PROJECT, SENTRY_AUTH_TOKEN). With no token set, the
  // build still succeeds — it just skips uploading source maps.
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,

  // Upload a wider set of client files so production stack traces resolve to
  // the original source.
  widenClientFileUpload: true,

  // Proxy Sentry requests through a first-party route so ad-blockers don't drop
  // client-side error reports.
  tunnelRoute: "/monitoring",

  // Quiet during local/CI builds; the plugin still logs real problems.
  silent: !process.env.CI,
});
