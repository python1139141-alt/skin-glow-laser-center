import Link from "next/link";
import { clinic, whatsappLink } from "@/data/clinic";
import { WhatsAppIcon } from "./AppointmentForm";

type Service = (typeof clinic.services)[number];

const ICON_PATHS: Record<string, React.ReactNode> = {
  laser: (
    <>
      <path d="M4 20 16.5 7.5" />
      <path d="M14 4l1.2 3L18 8.2 15.2 9.4 14 12l-1.2-2.6L10 8.2 12.8 7 14 4Z" />
      <path d="M19 14l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z" />
      <circle cx="6" cy="18" r="1.6" />
    </>
  ),
  droplet: (
    <>
      <path d="M12 3.5c3.2 4 6 7.6 6 11a6 6 0 1 1-12 0c0-3.4 2.8-7 6-11Z" />
      <path d="M9.2 14.5a2.9 2.9 0 0 0 2.3 3.2" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.7 4.6L18 9.2l-4.3 1.6L12 15.4l-1.7-4.6L6 9.2l4.3-1.6L12 3Z" />
      <path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 5 6v5.5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-2.5Z" />
      <path d="m9 11.5 2 2 4-4" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19C5 11 10 5.5 19 5c.5 9-5 14-13 14" />
      <path d="M5 19c2.5-5.5 6-9.5 10.5-12" />
    </>
  ),
};

export function ServiceIcon({ icon }: { icon: string }) {
  return (
    <svg
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[icon] ?? ICON_PATHS.sparkle}
    </svg>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon-wrap">
          <ServiceIcon icon={service.icon} />
        </span>
        <span className="service-num">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <h3>{service.name}</h3>
      <p>{service.short}</p>
      <Link href={`/services/${service.slug}`} className="text-link">
        View details <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1>{title}</h1>
        {text && <p className="page-hero-text">{text}</p>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <h2>Your glow starts with one message.</h2>
          <p>
            Book your appointment on WhatsApp today — {clinic.name},{" "}
            {clinic.city}. Call: {clinic.phoneDisplay}
          </p>
        </div>
        <div className="cta-actions">
          <a
            className="btn btn-whatsapp btn-lg"
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Book on WhatsApp
          </a>
          <Link href="/appointment" className="btn btn-outline-light btn-lg">
            Appointment Form
          </Link>
        </div>
      </div>
    </section>
  );
}
