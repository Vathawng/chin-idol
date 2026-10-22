import Link from "next/link";
import type { ReactNode } from "react";

// Shared shell for the legal/policy pages (privacy, terms, refunds).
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
    <div className="mx-auto max-w-3xl px-[22px] py-16 sm:py-20">
      <Link href="/" className="link">
        <span className="ar" aria-hidden="true">←</span> Back home
      </Link>

      <h1 className="sec" style={{ fontSize: "clamp(32px, 5vw, 46px)", margin: "22px 0 6px" }}>
        {title}
      </h1>
      <p style={{ color: "var(--chrome-dim)", fontSize: 14, margin: "0 0 40px" }}>
        Last updated: {lastUpdated}
      </p>

      <div className="prose-dark text-[16px] space-y-5 [&_h2]:text-[20px] [&_h2]:leading-tight [&_h2]:mt-10 [&_h2]:mb-1 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
        {children}
      </div>
    </div>
  );
}
