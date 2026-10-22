"use client";

import { useState } from "react";

type VotingStatus =
  | { open: true; round: { id: string; name: string; opens_at: string; closes_at: string } }
  | {
      open: false;
      round: null;
      nextRound: { id: string; name: string; opens_at: string; closes_at: string } | null;
    };

function formatDate(iso: string) {
  return new Date(iso).toLocaleString(undefined, {
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function VoteWidget({
  contestantId,
  contestantName,
  pricePerVote,
  votingStatus,
}: {
  contestantId: string;
  contestantName: string;
  pricePerVote: number;
  votingStatus: VotingStatus;
}) {
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const presets = [1, 5, 10, 25];

  async function handleVote() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contestantId, quantity: qty }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      window.location.href = data.url;
    } catch (e: any) {
      setError(e.message || "Couldn't start checkout. Please try again.");
      setLoading(false);
    }
  }

  if (!votingStatus.open) {
    return (
      <div className="widget">
        <h3>Voting Closed</h3>
        <p className="closed-note">
          {votingStatus.nextRound
            ? `Voting for "${votingStatus.nextRound.name}" opens ${formatDate(
                votingStatus.nextRound.opens_at
              )}.`
            : "There's no voting round open right now — check back soon."}
        </p>
      </div>
    );
  }

  return (
    <div className="widget" aria-label={`Vote for ${contestantName}`}>
      <h3>Vote for {contestantName}</h3>
      <p className="price">
        ${pricePerVote.toFixed(2)} per vote · no limit on how many you cast
      </p>
      <p className="closes">
        {votingStatus.round.name} closes {formatDate(votingStatus.round.closes_at)}
      </p>

      <div className="presets">
        {presets.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setQty(p)}
            className={`preset${qty === p ? " on" : ""}`}
          >
            {p} vote{p > 1 ? "s" : ""}
          </button>
        ))}
      </div>

      <div className="stepper">
        <button
          type="button"
          className="step"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease votes"
        >
          −
        </button>
        <input
          type="number"
          min={1}
          value={qty}
          onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
          aria-label="Number of votes"
        />
        <button
          type="button"
          className="step"
          onClick={() => setQty((q) => q + 1)}
          aria-label="Increase votes"
        >
          +
        </button>
        <span className="total">
          Total: <b>${(qty * pricePerVote).toFixed(2)}</b>
        </span>
      </div>

      {error && (
        <p className="price" style={{ color: "var(--red)", marginBottom: 14 }}>
          {error}
        </p>
      )}

      <button onClick={handleVote} disabled={loading} className="btn btn-vote go">
        {loading
          ? "Redirecting to secure checkout…"
          : `Vote ${qty} time${qty > 1 ? "s" : ""} — checkout with Stripe`}
      </button>
      <p className="fine">No account needed. Payments are processed securely by Stripe.</p>
    </div>
  );
}
