"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/", live: false },
  { label: "Live", href: "/watch", live: true },
  { label: "Contestants", href: "/contestants", live: false },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <nav className="nav wrap" aria-label="Primary">
        <Link href="/" className="brand" onClick={() => setMenuOpen(false)} aria-label="Chin American Idol home">
          <Image src="/images/logo.png" alt="Chin American Idol" width={238} height={172} quality={90} priority />
          <span>Chin American Idol</span>
        </Link>

        <div className="nav-links">
          {NAV_LINKS.map((link) => (
            <Link key={link.label} href={link.href} className={isActive(link.href) ? "on" : undefined}>
              {link.label}
              {link.live && <span className="dot" aria-hidden="true" />}
            </Link>
          ))}
        </div>

        <Link href="/contestants" className="btn btn-vote nav-vote">
          Vote Now
        </Link>

        <button
          className="hamburger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`} id="mobile-menu">
        <div className="wrap">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={isActive(link.href) ? "on" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contestants" className="btn btn-vote" onClick={() => setMenuOpen(false)}>
            Vote Now
          </Link>
        </div>
      </div>
    </header>
  );
}
