import Link from "next/link";

export default function VoteSuccessPage() {
  return (
    <div className="mx-auto max-w-md px-[22px] py-24 text-center">
      <span
        className="inline-flex h-16 w-16 items-center justify-center rounded-full text-white text-2xl mb-6"
        style={{ background: "linear-gradient(180deg, var(--maroon-a), var(--maroon-b))" }}
      >
        ✓
      </span>
      <h1 className="sec" style={{ marginBottom: 12 }}>
        Vote Counted!
      </h1>
      <p style={{ color: "var(--muted)", margin: "0 0 32px", lineHeight: 1.6 }}>
        Thank you for supporting Chin American Idol. Your vote has been recorded.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/contestants" className="btn btn-vote">
          Vote Again
        </Link>
        <Link href="/" className="btn btn-ghost">
          Back Home
        </Link>
      </div>
    </div>
  );
}
