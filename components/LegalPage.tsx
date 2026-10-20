import Link from "next/link";
import type { ReactNode } from "react";

// Shared shell for the legal/policy pages (privacy, terms, refunds) so they
// share one consistent, readable layout. Prose styling is kept local to this
// component via the `legal-prose` conventions below.
export default function LegalPage({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 sm:px-8 py-16 sm:py-20">
      <Link
        href="/"
        className="font-body text-[13px] uppercase tracking-[0.14em] text-ink/70 hover:text-[#8a2532] transition-colors"
      >
        ← Back home
      </Link>

      <h1 className="font-display text-[36px] sm:text-[44px] leading-none text-ink uppercase mt-6 mb-2">
        {title}
      </h1>
      <p className="font-body text-[14px] text-ink/70 mb-10">
        Last updated: {lastUpdated}
      </p>

      <div className="legal-prose font-body text-[16px] leading-relaxed text-ink/90 space-y-5 [&_h2]:font-display [&_h2]:uppercase [&_h2]:text-ink [&_h2]:text-[20px] [&_h2]:leading-tight [&_h2]:mt-10 [&_h2]:mb-1 [&_a]:text-[#8a2532] [&_a]:underline [&_a]:underline-offset-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_strong]:font-semibold">
        {children}
      </div>
    </div>
  );
}
