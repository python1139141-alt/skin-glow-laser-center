import type { Metadata } from "next";
import { clinic, whatsappLink } from "@/data/clinic";
import { WhatsAppIcon } from "@/components/AppointmentForm";
import TimingsTable from "@/components/TimingsTable";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: `Contact & Hours | ${clinic.name}, ${clinic.city}`,
  description: `${clinic.name}, ${clinic.address}. Phone/WhatsApp ${clinic.phoneDisplay}. Opening hours and directions.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Location, hours and contact"
        text="Visiting the clinic or have a question? Everything you need is right here."
      />
      <section className="section">
        <div className="container contact-grid">
          <article className="contact-card">
            <h2>Visit us</h2>
            <p className="contact-big">{clinic.name}</p>
            <p>{clinic.address}</p>
            <a
              className="btn btn-primary"
              href={clinic.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions on Google Maps →
            </a>
            <div className="map-placeholder" aria-hidden="true">
              <span className="map-pin">📍</span>
              <span>{clinic.addressShort}</span>
              <small>Exact location pin to be embedded once confirmed by the clinic</small>
            </div>
          </article>

          <article className="contact-card">
            <h2>Get in touch</h2>
            <p className="contact-big">{clinic.phoneDisplay}</p>
            <p>Call or WhatsApp us for appointments and questions.</p>
            <div className="contact-actions">
              <a
                className="btn btn-whatsapp"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                WhatsApp us
              </a>
              <a className="btn btn-outline" href={`tel:${clinic.phoneHref}`}>
                Call us
              </a>
            </div>
          </article>

          <article className="contact-card">
            <h2>Clinic Hours</h2>
            <TimingsTable />
            <p className="section-note">
              Friday is closed; Saturday and Sunday are open.
            </p>
          </article>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
