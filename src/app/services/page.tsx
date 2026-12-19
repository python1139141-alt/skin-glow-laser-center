import type { Metadata } from "next";
import { clinic } from "@/data/clinic";
import { CtaBand, PageHero, ServiceCard } from "@/components/ui";

export const metadata: Metadata = {
  title: `Services | ${clinic.name}, ${clinic.city}`,
  description: `Skin and laser services at ${clinic.name}, ${clinic.addressShort}: laser hair removal, HydraFacial, skin treatments, acne care, pigmentation and anti-aging. Book on WhatsApp ${clinic.phoneDisplay}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Skin & laser services, clear and simple"
        text="Read about each treatment first, then book your appointment with confidence. Questions? Ask us on WhatsApp."
      />
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {clinic.services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
          <p className="section-note">
            Note: This services list will be updated as confirmed by the clinic.
            The right treatment for your skin is confirmed after a
            consultation.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
