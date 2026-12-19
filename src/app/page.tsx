import Link from "next/link";
import { clinic, whatsappLink } from "@/data/clinic";
import AppointmentForm, { WhatsAppIcon } from "@/components/AppointmentForm";
import TimingsTable from "@/components/TimingsTable";
import { GlowMark } from "@/components/Header";
import { CtaBand, ServiceCard } from "@/components/ui";

export default function HomePage() {
  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="hero-orb hero-orb-a" aria-hidden="true" />
        <div className="hero-orb hero-orb-b" aria-hidden="true" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              Skin &amp; Laser Clinic · {clinic.city}
            </p>
            <h1>
              {clinic.heroTitleStart}{" "}
              <em>{clinic.heroTitleAccent}</em>
            </h1>
            <p className="hero-text">{clinic.heroText}</p>
            <div className="hero-actions">
              <a
                className="btn btn-whatsapp btn-lg"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Book Appointment on WhatsApp
              </a>
              <Link href="/services" className="btn btn-ghost btn-lg">
                View Services
              </Link>
            </div>
            <ul className="hero-points">
              <li>Booking without waiting on a call</li>
              <li>Opening hours and services, clear upfront</li>
              <li>Open 1:00 PM – 6:00 PM in {clinic.city}</li>
            </ul>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-arch">
              <GlowMark className="hero-glowmark" />
              <div className="hero-arch-ring" />
              <p className="hero-arch-text">
                Laser · HydraFacial
                <br />
                Skin Treatments
              </p>
            </div>
            <div className="hero-card hero-card-top">
              <strong>Appointment</strong>
              <span>Book on WhatsApp</span>
            </div>
            <div className="hero-card hero-card-bottom">
              <strong>{clinic.phoneDisplay}</strong>
              <span>Call or WhatsApp</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- SERVICES PREVIEW ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our Services</p>
              <h2>Treatments for every skin concern</h2>
            </div>
            <Link href="/services" className="btn btn-outline">
              All services →
            </Link>
          </div>
          <div className="services-grid">
            {clinic.services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- WHY / VALUES ---------- */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Why {clinic.name}</p>
              <h2>Easy for patients, from day one</h2>
            </div>
            <Link href="/about" className="btn btn-outline">
              About the clinic →
            </Link>
          </div>
          <div className="values-grid">
            {clinic.about.values.map((v, i) => (
              <article key={v.title} className="value-card">
                <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- BOOKING + TIMINGS ---------- */}
      <section className="section" id="book">
        <div className="container booking-grid">
          <div className="booking-copy">
            <p className="eyebrow">Book Appointment</p>
            <h2>Fill the form, confirm on WhatsApp</h2>
            <p>
              Enter your name, number and service — WhatsApp will open with your
              message ready to send, and the clinic will confirm your time.
              Prefer to call? Reach us at{" "}
              <a href={`tel:${clinic.phoneHref}`}>{clinic.phoneDisplay}</a>.
            </p>
            <div className="timings-card">
              <h3>Clinic Hours</h3>
              <TimingsTable />
              <Link href="/contact" className="text-link">
                Location and directions →
              </Link>
            </div>
          </div>
          <div className="booking-form-wrap">
            <AppointmentForm />
          </div>
        </div>
      </section>

      {/* ---------- FAQ PREVIEW ---------- */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Common Questions</p>
              <h2>Frequently asked questions</h2>
            </div>
            <Link href="/faq" className="btn btn-outline">
              All questions →
            </Link>
          </div>
          <div className="faq-list">
            {clinic.faqs.slice(0, 4).map((f) => (
              <details key={f.question} className="faq-item">
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
