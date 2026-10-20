import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | Chin American Idol",
  description:
    "The terms that govern voting and use of the Chin American Idol website.",
};

// NOTE FOR THE ORGANIZER: tailored starting draft. Have it reviewed before
// launch and complete every [bracketed] placeholder, especially the governing
// law/jurisdiction and the legal entity name.

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" lastUpdated="October 20, 2026">
      <p>
        These Terms govern your use of chinamericanidol.com (the
        &ldquo;Site&rdquo;) and participation in voting for Chin American Idol
        (the &ldquo;Competition&rdquo;), operated by{" "}
        <strong>[Organizer legal name — to be completed]</strong>. By using the
        Site or casting a vote, you agree to these Terms.
      </p>

      <h2>Voting and payment</h2>
      <ul>
        <li>
          Votes cost <strong>$1.00 USD each</strong>. There is no limit on how
          many votes you may cast. No account is required.
        </li>
        <li>
          Payments are processed securely by Stripe. By paying, you authorize
          the charge for the number of votes you selected.
        </li>
        <li>
          All votes are final. Please review our{" "}
          <Link href="/refunds">Refund Policy</Link> before you pay.
        </li>
        <li>
          Votes are a paid contribution to support the Competition. They do not
          purchase any product and do not guarantee any outcome for any
          contestant.
        </li>
      </ul>

      <h2>Eligibility</h2>
      <p>
        You must be at least 13 years old (or the age of majority where you
        live, if your card issuer requires it) to make a payment on the Site. By
        voting, you confirm the payment method you use is yours or that you are
        authorized to use it.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>
          use bots, scripts, or other automated means to vote or to interfere
          with the Site;
        </li>
        <li>
          attempt to bypass rate limits, payment, or security measures, or
          submit fraudulent payments;
        </li>
        <li>disrupt, overload, or attempt to gain unauthorized access to the Site.</li>
      </ul>

      <h2>Integrity of results</h2>
      <p>
        The organizer may void votes that appear fraudulent, unauthorized, or
        made in violation of these Terms, and may correct technical or
        tabulation errors. The organizer&rsquo;s determination of results is
        final.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Site, the Chin American Idol name and logo, and its content are
        owned by the organizer or its licensors and may not be copied or used
        without permission.
      </p>

      <h2>Disclaimers and limitation of liability</h2>
      <p>
        The Site is provided &ldquo;as is&rdquo; without warranties of any kind,
        to the fullest extent permitted by law. To the fullest extent permitted
        by law, the organizer will not be liable for indirect, incidental, or
        consequential damages arising from your use of the Site. Nothing in
        these Terms limits any rights you have under mandatory consumer
        protection laws.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms are governed by the laws of{" "}
        <strong>[State/Country — to be completed]</strong>, without regard to
        its conflict-of-laws rules.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these Terms from time to time. Continued use of the Site
        after changes means you accept the updated Terms.
      </p>

      <h2>Contact</h2>
      <p>
        <a href="mailto:cyona@info.org">cyona@info.org</a>
      </p>
    </LegalPage>
  );
}
