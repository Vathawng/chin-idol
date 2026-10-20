import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Chin American Idol",
  description:
    "How Chin American Idol collects, uses, and protects your information when you vote.",
};

// NOTE FOR THE ORGANIZER: this is a tailored starting draft based on how the
// site currently works (anonymous voting, $1/vote through Stripe, no user
// accounts). Review it against your actual operations and have it checked
// before launch. Replace every [bracketed] placeholder with real details.

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" lastUpdated="October 20, 2026">
      <p>
        This Privacy Policy explains how Chin American Idol (&ldquo;we,&rdquo;
        &ldquo;us,&rdquo; the &ldquo;Competition&rdquo;), operated by{" "}
        <strong>[Organizer legal name — to be completed]</strong>, handles
        information when you use chinamericanidol.com (the &ldquo;Site&rdquo;)
        and cast votes. Voting is anonymous — you do not create an account.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Payment and vote details.</strong> When you vote, payment is
          processed by Stripe. Stripe collects your email address and payment
          card details directly. We receive and store your email address, the
          number of votes, the amount paid, and the contestant you voted for. We
          do <strong>not</strong> receive or store your full card number.
        </li>
        <li>
          <strong>Technical information.</strong> We briefly process your IP
          address to rate-limit checkout and prevent abuse. IP records are
          deleted automatically a short time after your visit (currently within
          about 10 minutes).
        </li>
        <li>
          <strong>Aggregate analytics.</strong> We use Vercel Web Analytics to
          understand overall traffic. It is privacy-friendly and{" "}
          <strong>does not use cookies</strong>, does not track you across other
          websites, and does not build an advertising profile of you.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        The Site does not set advertising or cross-site tracking cookies. If you
        proceed to payment, Stripe may set cookies on its own checkout pages to
        process your transaction securely; those are governed by Stripe&rsquo;s
        privacy policy.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To process your votes and payments.</li>
        <li>To detect, prevent, and respond to fraud, abuse, and technical issues.</li>
        <li>To understand aggregate traffic and improve the Site.</li>
        <li>To contact you about a transaction if there is a problem with it.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>
        We do not sell your personal information. We share it only with the
        service providers that make the Site work:
      </p>
      <ul>
        <li>
          <strong>Stripe</strong> — payment processing (
          <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          ).
        </li>
        <li>
          <strong>Supabase</strong> — secure database hosting for vote records (
          <a href="https://supabase.com/privacy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          ).
        </li>
        <li>
          <strong>Vercel</strong> — website hosting and cookieless analytics (
          <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
            privacy policy
          </a>
          ).
        </li>
      </ul>
      <p>
        We may also disclose information if required by law or to protect the
        Competition, voters, or the public.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Vote records (including the associated email and payment amount) are
        retained for the duration of the Competition and for our financial and
        tax records afterward. IP records used for rate-limiting are deleted
        within minutes, as described above.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example, under the GDPR in the EU/UK or
        the CCPA in California), you may have the right to access, correct, or
        delete the personal information we hold about you, or to object to
        certain processing. To make a request, email{" "}
        <a href="mailto:cyona@info.org">cyona@info.org</a>. We will respond
        within the time required by applicable law.
      </p>

      <h2>Children</h2>
      <p>
        The Site is intended for a general audience and is not directed to
        children under 13. We do not knowingly collect personal information from
        children under 13. If you believe a child has provided us information,
        contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The &ldquo;Last
        updated&rdquo; date above shows when it last changed.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy or your information:{" "}
        <a href="mailto:cyona@info.org">cyona@info.org</a>
        {" "}· <strong>[Organizer mailing address — to be completed]</strong>.
      </p>
    </LegalPage>
  );
}
