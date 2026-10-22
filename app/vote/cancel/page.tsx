import Link from "next/link";

export default function VoteCancelPage() {
  return (
    <div className="mx-auto max-w-md px-[22px] py-24 text-center">
      <span
        className="inline-flex h-16 w-16 items-center justify-center rounded-full text-2xl mb-6"
        style={{ border: "1px solid var(--line)", color: "var(--red)" }}
      >
        ×
      </span>
      <h1 className="sec" style={{ marginBottom: 12 }}>
        Checkout Cancelled
      </h1>
      <p style={{ color: "var(--muted)", margin: "0 0 32px", lineHeight: 1.6 }}>
        No worries — no payment was made. You can try again whenever you&rsquo;re ready.
      </p>
      <Link href="/contestants" className="btn btn-vote">
        Back to Contestants
      </Link>
    </div>
  );
}
