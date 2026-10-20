import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Refund Policy | Chin American Idol",
  description: "Our policy on refunds for votes cast on Chin American Idol.",
};

// NOTE FOR THE ORGANIZER: tailored starting draft. CONFIRM your actual refund
// stance before launch — the default below treats votes as final/non-refundable
// except for duplicate or failed charges. Stripe and card networks require a
// clearly stated, accessible refund policy.

export default function RefundsPage() {
  return (
    <LegalPage title="Refund Policy" lastUpdated="October 20, 2026">
      <p>
        When you vote on chinamericanidol.com, you make a $1-per-vote
        contribution that is processed by Stripe and recorded immediately.
      </p>

      <h2>Votes are final</h2>
      <p>
        Because each vote is counted as soon as your payment succeeds,{" "}
        <strong>votes are generally non-refundable</strong>. Please make sure you
        have selected the right contestant and the right number of votes before
        you pay.
      </p>

      <h2>When we will issue a refund</h2>
      <p>We will review and, where appropriate, refund a payment if:</p>
      <ul>
        <li>you were charged more than once for the same vote (a duplicate charge);</li>
        <li>
          you were charged but a technical error prevented your vote from being
          recorded;
        </li>
        <li>the charge was unauthorized; or</li>
        <li>a refund is required by applicable law.</li>
      </ul>

      <h2>How to request a refund</h2>
      <p>
        Email <a href="mailto:cyona@info.org">cyona@info.org</a> within{" "}
        <strong>[number] days</strong> of the charge. Include the email address
        you used at checkout and the approximate date and amount, so we can
        locate the payment. We aim to respond within a few business days.
      </p>

      <h2>Chargebacks</h2>
      <p>
        If something looks wrong with a charge, please contact us first — we can
        usually resolve it faster than a bank dispute.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:cyona@info.org">cyona@info.org</a>
      </p>
    </LegalPage>
  );
}
