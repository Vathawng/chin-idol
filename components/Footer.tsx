import Link from "next/link";
import Image from "next/image";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Live", href: "/watch" },
  { label: "Contestants", href: "/#contestants" },
];

export default function Footer() {
  return (
    <footer className="border-t border-chrome/35 bg-[#17150f] text-white">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-32 pt-16 pb-12">
        {/* Brand + navigation */}
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.png"
              alt="Chin American Idol"
              width={176}
              height={127}
              className="h-16 w-auto"
            />
            <p className="font-body text-[14px] text-[#EAE3D4]/60">
              © {new Date().getFullYear()} Chin American Idol
            </p>
          </div>

          <div className="flex flex-col gap-6 md:items-end">
            <nav className="flex flex-col gap-3 md:items-end">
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
            <a
              href="mailto:cyona@info.org"
              className="font-body text-[15px] text-white underline decoration-chrome/50 decoration-1 underline-offset-4 transition-colors hover:text-chrome hover:decoration-chrome focus-visible:outline-none focus-visible:text-chrome"
            >
              cyona@info.org
            </a>
          </div>
        </div>

        {/* Built-by credit — chin-dictionary layout, coloured to the footer's cream text */}
        <div className="mt-14 flex items-center gap-[9px]">
          <span className="font-body text-[14px] font-normal text-[#EAE3D4]/60">Built by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/vbx-mark-cream.svg"
            alt=""
            aria-hidden="true"
            width={20}
            height={22}
            className="h-[30px] w-auto"
          />
          <span className="font-body text-[14px] font-semibold tracking-[-0.07px] text-[#EAE3D4]/90">
            VBX Web Services
          </span>
        </div>
      </div>
    </footer>
  );
}
