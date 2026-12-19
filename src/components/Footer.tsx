import Link from "next/link";
import { clinic, whatsappLink } from "@/data/clinic";
import { GlowMark } from "./Header";
import { WhatsAppIcon } from "./AppointmentForm";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-badge brand-badge-light">
            <GlowMark />
          </span>
          <strong>{clinic.name}</strong>
          <p>{clinic.address}</p>
          <p>
            <a href={`tel:${clinic.phoneHref}`}>{clinic.phoneDisplay}</a>
          </p>
          <a
            className="btn btn-whatsapp btn-sm"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Book on WhatsApp
          </a>
        </div>

        <nav className="footer-col" aria-label="Footer navigation">
          <h3>Pages</h3>
          <Link href="/">Home</Link>
          <Link href="/services">Services</Link>
          <Link href="/about">About</Link>
          <Link href="/appointment">Book Appointment</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/contact">Contact &amp; Hours</Link>
        </nav>

        <nav className="footer-col" aria-label="Services">
          <h3>Services</h3>
          {clinic.services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </nav>

        <div className="footer-col">
          <h3>Timings</h3>
          {clinic.timings.map((t) => (
            <p key={t.day} className="footer-timing">
              <span>{t.day}</span>
              <span>{t.hours ?? "Call to confirm"}</span>
            </p>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <p>
          © {new Date().getFullYear()} {clinic.name}, {clinic.city}. All
          rights reserved.
        </p>
        <p className="footer-note">{clinic.footerNote}</p>
      </div>
    </footer>
  );
}
