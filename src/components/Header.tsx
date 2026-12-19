"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clinic, whatsappLink } from "@/data/clinic";
import { WhatsAppIcon } from "./AppointmentForm";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/** Sparkle / glow mark used as the clinic logo. */
export function GlowMark({ className = "glow-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M32 4l4.6 17.4L54 26l-17.4 4.6L32 48l-4.6-17.4L10 26l17.4-4.6L32 4Z"
        fill="currentColor"
      />
      <path
        d="M50 42l1.8 6.2L58 50l-6.2 1.8L50 58l-1.8-6.2L42 50l6.2-1.8L50 42Z"
        fill="currentColor"
        opacity="0.65"
      />
      <circle cx="15" cy="47" r="3.2" fill="currentColor" opacity="0.5" />
    </svg>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${clinic.name} — home`}>
          <span className="brand-badge">
            <GlowMark />
          </span>
          <span className="brand-text">
            <strong>{clinic.name}</strong>
            <small>{clinic.tagline} · {clinic.city}</small>
          </span>
        </Link>

        <nav className="main-nav" aria-label="Main navigation">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "nav-link is-active" : "nav-link"}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a className="header-phone" href={`tel:${clinic.phoneHref}`}>
            {clinic.phoneDisplay}
          </a>
          <a
            className="btn btn-whatsapp btn-sm"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Book Appointment
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={isActive(item.href) ? "mobile-link is-active" : "mobile-link"}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/appointment"
            className="mobile-link mobile-link-cta"
            onClick={() => setOpen(false)}
          >
            Book Appointment
          </Link>
          <a className="mobile-link" href={`tel:${clinic.phoneHref}`}>
            Call: {clinic.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
