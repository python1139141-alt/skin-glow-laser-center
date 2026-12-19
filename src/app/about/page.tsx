import type { Metadata } from "next";
import Link from "next/link";
import { clinic } from "@/data/clinic";
import { GlowMark } from "@/components/Header";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: `About | ${clinic.name}, ${clinic.city}`,
  description: `About ${clinic.name}, ${clinic.address}. Clear information, honest guidance and easy WhatsApp booking. Call ${clinic.phoneDisplay}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Clinic"
        title={clinic.about.heading}
        text={`${clinic.address} — call or WhatsApp for an appointment: ${clinic.phoneDisplay}`}
      />

      <section className="section">
        <div className="container about-grid">
          <div className="about-visual" aria-hidden="true">
            <div className="hero-arch">
              <GlowMark className="hero-glowmark" />
              <div className="hero-arch-ring" />
            </div>
          </div>
          <div className="about-copy">
            {clinic.about.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
            <div className="hero-actions">
              <Link href="/appointment" className="btn btn-primary btn-lg">
                Book Appointment
              </Link>
              <Link href="/services" className="btn btn-ghost btn-lg">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Meet the Doctor</p>
              <h2>Doctor introduction</h2>
            </div>
          </div>
          <article className="doctor-card">
            <span className="doctor-avatar" aria-hidden="true">
              <GlowMark />
            </span>
            <div>
              <h3>{clinic.about.doctorName}</h3>
              <p className="doctor-title">{clinic.about.doctorTitle}</p>
              <p>{clinic.about.doctorBio}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our Approach</p>
              <h2>Easy for patients, from day one</h2>
            </div>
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

      <CtaBand />
    </>
  );
}
