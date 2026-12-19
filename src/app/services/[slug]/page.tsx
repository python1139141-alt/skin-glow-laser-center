import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { clinic, getService, whatsappLink } from "@/data/clinic";
import AppointmentForm, { WhatsAppIcon } from "@/components/AppointmentForm";
import { CtaBand, PageHero, ServiceIcon } from "@/components/ui";

export function generateStaticParams() {
  return clinic.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: `Services | ${clinic.name}` };
  return {
    title: `${service.name} in ${clinic.city} | ${clinic.name}`,
    description: `${service.short} ${clinic.name}, ${clinic.addressShort}. Book on WhatsApp ${clinic.phoneDisplay}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = clinic.services.filter((s) => s.slug !== slug);

  return (
    <>
      <PageHero eyebrow="Service" title={service.name} text={service.short} />
      <section className="section">
        <div className="container detail-grid">
          <article className="detail-copy">
            <span className="service-icon-wrap service-icon-wrap-lg">
              <ServiceIcon icon={service.icon} />
            </span>
            <h2>What is {service.name}?</h2>
            <p>{service.detail}</p>

            <h3>What this treatment includes</h3>
            <ul className="check-list">
              {service.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="detail-actions">
              <a
                className="btn btn-whatsapp btn-lg"
                href={whatsappLink(
                  `Hello, I would like to book an appointment for ${service.name} at ${clinic.name}.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                Book this service
              </a>
              <Link href="/services" className="btn btn-ghost btn-lg">
                ← All services
              </Link>
            </div>
          </article>

          <aside className="detail-side">
            <div className="booking-form-wrap">
              <h3 className="form-title">Book an appointment</h3>
              <AppointmentForm defaultService={service.name} />
            </div>
            <nav className="other-services" aria-label="Other services">
              <h3>Other services</h3>
              {others.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.name} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </nav>
          </aside>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
