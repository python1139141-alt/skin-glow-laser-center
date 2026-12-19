import type { Metadata } from "next";
import { clinic, whatsappLink } from "@/data/clinic";
import AppointmentForm, { WhatsAppIcon } from "@/components/AppointmentForm";
import TimingsTable from "@/components/TimingsTable";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: `Book Appointment | ${clinic.name}, ${clinic.city}`,
  description: `Book a skin / laser appointment at ${clinic.name}, ${clinic.addressShort} on WhatsApp ${clinic.phoneDisplay}. No waiting on calls.`,
};

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title="Book your appointment, without the wait"
        text="Fill in the form and WhatsApp will open with your message ready to send — or simply WhatsApp or call us directly."
      />
      <section className="section">
        <div className="container booking-grid">
          <div className="booking-copy">
            <h2>How booking works</h2>
            <ol className="steps-list">
              <li>
                <strong>Fill in the form</strong>
                <span>Enter your name, number, service and preferred time.</span>
              </li>
              <li>
                <strong>Send it on WhatsApp</strong>
                <span>Your message will be ready — just press send.</span>
              </li>
              <li>
                <strong>The clinic confirms</strong>
                <span>Your appointment time will be confirmed on WhatsApp.</span>
              </li>
            </ol>

            <div className="contact-actions">
              <a
                className="btn btn-whatsapp"
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Message us on WhatsApp
              </a>
              <a className="btn btn-outline" href={`tel:${clinic.phoneHref}`}>
                Call: {clinic.phoneDisplay}
              </a>
            </div>

            <div className="timings-card">
              <h3>Clinic Hours</h3>
              <TimingsTable />
            </div>
          </div>

          <div className="booking-form-wrap">
            <h3 className="form-title">Appointment form</h3>
            <AppointmentForm />
          </div>
        </div>
      </section>
    </>
  );
}
