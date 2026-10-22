import Link from "next/link";
import Image from "next/image";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Live", href: "/watch" },
  { label: "Contestants", href: "/contestants" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refunds" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Image src="/images/logo.png" alt="Chin American Idol" width={176} height={127} />
            <span>© {new Date().getFullYear()} Chin American Idol</span>
          </div>
          <nav className="foot-nav" aria-label="Footer">
            {NAV.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="foot-rule" />

        <div className="foot-sub">
          <p className="inq">
            For inquiries, please contact <a href="mailto:cyona@info.org">cyona@info.org</a>
          </p>
          <div className="foot-legal">
            {LEGAL.map((link) => (
              <Link key={link.label} href={link.href}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <p className="foot-credit" style={{ fontFamily: "var(--font-geist-sans)" }}>
          <span className="by">Built by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/vbx-mark-cream.svg" alt="" aria-hidden="true" width={20} height={22} />
          <span className="nm">VBX Web Services</span>
        </p>
      </div>
    </footer>
  );
}
