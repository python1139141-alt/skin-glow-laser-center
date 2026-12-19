import type { Metadata } from "next";
import { clinic } from "@/data/clinic";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: `FAQ | ${clinic.name}, ${clinic.city}`,
  description: `Common patient questions about appointments, timings, fees and treatments at ${clinic.name}, ${clinic.addressShort}.`,
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions"
        text="Answers to common questions about appointments, opening hours, fees and treatments. Still have a question? Message us on WhatsApp."
      />
      <section className="section">
        <div className="container container-narrow">
          <div className="faq-list">
            {clinic.faqs.map((f) => (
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
