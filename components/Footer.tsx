import Link from "next/link";
import Image from "next/image";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Live", href: "/watch" },
  { label: "Contestants", href: "/#contestants" },
];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Refund Policy", href: "/refunds" },
];

export default function Footer() {
  return (
    <footer className="border-t border-chrome/35 bg-[#17150f] text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-32 pt-16 pb-12">
        {/* Brand (logo + copyright) with the page links aligned on the right */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="Chin American Idol"
              width={176}
              height={127}
              className="h-16 w-auto"
            />
            <p className="font-body text-[18px] text-[#EAE3D4]/75">
              © {new Date().getFullYear()} Chin American Idol
            </p>
          </div>

          <nav className="flex gap-8">
            {NAV.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-body text-[13px] uppercase tracking-[0.14em] text-[#EAE3D4]/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Cream divider */}
        <div className="mt-8 border-t border-[#EAE3D4]/25" />

        {/* Inquiries */}
        <p className="mt-8 font-body text-[15px] text-[#EAE3D4]/75">
          For inquiries, please contact{" "}
          <a
            href="mailto:cyona@info.org"
            className="text-white underline decoration-chrome/50 decoration-1 underline-offset-4 transition-colors hover:text-chrome hover:decoration-chrome focus-visible:outline-none focus-visible:text-chrome"
          >
            cyona@info.org
          </a>
        </p>

        {/* Legal */}
        <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {LEGAL.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-body text-[13px] text-[#EAE3D4]/75 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-none focus-visible:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Built-by credit — chin-dictionary layout + Geist, coloured to the footer's cream text */}
        <div
          className="mt-8 flex items-center gap-[9px]"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          <span className="text-[14px] font-normal text-[#EAE3D4]/60">Built by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/vbx-mark-cream.svg"
            alt=""
            aria-hidden="true"
            width={20}
            height={22}
            className="h-[30px] w-auto"
          />
          <span className="text-[14px] font-semibold tracking-[-0.07px] text-[#EAE3D4]/90">
            VBX Web Services
          </span>
        </div>
      </div>
    </footer>
  );
}
