/**
 * ============================================================
 *  CLINIC DATA — EDIT EVERYTHING HERE
 * ============================================================
 *  This is the ONLY file you need to change to update the
 *  whole website: clinic name, phone, WhatsApp, address,
 *  timings, services, about text and FAQs all live here.
 *  Every page (Home, Services, About, Appointment,
 *  Contact, FAQ) reads from this file automatically.
 *
 *  After editing, save the file and the site updates.
 *  If deployed on Vercel, push to GitHub and Vercel
 *  redeploys on its own.
 *
 *  Items marked [PLACEHOLDER] are sample text — replace
 *  them with the clinic's real information.
 * ============================================================
 */

export const clinic = {
  name: "Skin Glow & Laser Center",
  tagline: "Skin · Laser · Aesthetics",
  city: "Mansehra",
  /** [PLACEHOLDER] Replace with the clinic's exact address. */
  address: "[PLACEHOLDER: Exact clinic address], Mansehra, Pakistan",
  addressShort: "Mansehra",
  phoneDisplay: "0316 5523559",
  phoneHref: "+923165523559",
  /** WhatsApp number, international format WITHOUT "+" or spaces. */
  whatsappNumber: "923165523559",
  whatsappDefaultMessage:
    "Hello, I would like to book an appointment at Skin Glow & Laser Center, Mansehra.",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Skin+Glow+%26+Laser+Center+Mansehra",
  heroTitleStart: "Healthy skin,",
  heroTitleAccent: "a natural glow.",
  heroText:
    "Skin Glow & Laser Center, Mansehra — laser and skin treatments with clear information and easy WhatsApp booking. Services, opening hours and appointments, all in one place.",

  about: {
    heading: "Skin and laser care for Mansehra, made simple",
    paragraphs: [
      "Skin Glow & Laser Center is located in Mansehra and focuses on skin and laser treatments. [PLACEHOLDER: Add the clinic's exact location and story here — when it started, who runs it, and what patients can expect.]",
      "Our goal is simple: clear information before you visit, honest guidance about which treatment suits your skin, and an appointment process that does not waste your time. That is why services, timings and WhatsApp booking are all available on this website.",
      "[PLACEHOLDER: Add doctor / practitioner introduction here — name, qualification, experience and areas of interest, once confirmed by the clinic.]",
    ],
    doctorName: "[Doctor Name — to be updated]",
    doctorTitle: "[Qualification — to be updated]",
    doctorBio:
      "[PLACEHOLDER: Short doctor introduction — experience, special interests and approach to patient care.]",
    values: [
      { title: "Clear information", text: "Services, opening hours and location — everything clear before you visit, so there is no confusion." },
      { title: "Easy booking", text: "Book your appointment on WhatsApp without waiting on a call. The clinic will confirm your time." },
      { title: "Honest guidance", text: "Your treatment options are explained before anything begins, so you can decide with confidence." },
      { title: "Skin-first approach", text: "Treatments are planned around your skin type and concerns, not a one-size-fits-all package." },
    ],
  },

  /**
   * Services — each gets its own page at /services/<slug>.
   * Generic sample categories; replace to match the clinic.
   * No prices shown — [PLACEHOLDER] add real prices only
   * when the clinic confirms them.
   */
  services: [
    {
      slug: "laser-hair-removal", name: "Laser Hair Removal", icon: "laser",
      short: "Long-term hair reduction for smooth skin, planned around your skin and hair type.",
      detail: "Laser hair removal targets the hair root to reduce unwanted hair growth over a series of sessions. A consultation first checks your skin and hair type, explains how many sessions you may need, and sets honest expectations before treatment begins.",
      includes: ["Skin and hair type assessment", "Session plan explained upfront", "Treatment for face and body areas", "After-care guidance for best results"],
    },
    {
      slug: "hydrafacial", name: "HydraFacial", icon: "droplet",
      short: "Deep cleansing and hydration treatment for a fresh, glowing complexion.",
      detail: "HydraFacial is a multi-step facial treatment that cleanses, exfoliates and hydrates the skin in one session. It is a popular choice before events or as regular skin maintenance, and the steps can be adjusted to your skin's needs.",
      includes: ["Deep cleansing and exfoliation", "Hydration and nourishment step", "Suitable before events and occasions", "Gentle, no-downtime approach"],
    },
    {
      slug: "skin-treatments", name: "Skin Treatments", icon: "sparkle",
      short: "Facials and skin therapies tailored to dullness, dryness and uneven texture.",
      detail: "Not every skin needs the same treatment. After looking at your skin, the clinic can suggest a suitable facial or skin therapy for concerns like dullness, dryness, roughness or uneven texture — with the steps and expected results explained first.",
      includes: ["Skin assessment before treatment", "Facials for glow and hydration", "Texture and dullness care", "Home-care guidance to maintain results"],
    },
    {
      slug: "acne-care", name: "Acne Care", icon: "shield",
      short: "Assessment and treatment planning for acne-prone and breakout-prone skin.",
      detail: "Acne has many causes, so treatment starts with understanding your skin and your current routine. The clinic can plan suitable treatments and guide you on habits and products that help — and flag when a medical review is needed.",
      includes: ["Acne and skin assessment", "Treatment plan for your skin type", "Guidance on daily skin routine", "Follow-up to track progress"],
    },
    {
      slug: "pigmentation", name: "Pigmentation & Brightening", icon: "sun",
      short: "Care for dark spots, tanning and uneven skin tone, with sun-protection guidance.",
      detail: "Dark spots, tanning and uneven tone are common concerns in our climate. Treatment options depend on the cause and depth of pigmentation, so an assessment comes first — along with honest guidance on sun protection, which matters as much as the treatment itself.",
      includes: ["Pigmentation assessment", "Brightening treatment options", "Sun-protection guidance", "Realistic expectations explained upfront"],
    },
    {
      slug: "anti-aging", name: "Anti-Aging Treatments", icon: "leaf",
      short: "Treatments that support firmer, fresher-looking skin as it matures.",
      detail: "As skin matures, it loses firmness and glow. Anti-aging treatments aim to support skin quality and a fresher appearance. A consultation explains which options suit your skin, what results to expect, and how to maintain them.",
      includes: ["Skin maturity assessment", "Firmness and glow treatments", "Maintenance plan guidance", "Honest, natural-looking goals"],
    },
  ],

  /** Opening hours. `hours: null` shows "Call to confirm". Friday closed (confirmed by clinic). */
  timings: [
    { day: "Monday", hours: "1:00 PM – 6:00 PM" },
    { day: "Tuesday", hours: "1:00 PM – 6:00 PM" },
    { day: "Wednesday", hours: "1:00 PM – 6:00 PM" },
    { day: "Thursday", hours: "1:00 PM – 6:00 PM" },
    { day: "Friday", hours: "Closed" },
    { day: "Saturday", hours: "1:00 PM – 6:00 PM" },
    { day: "Sunday", hours: "1:00 PM – 6:00 PM" },
  ],

  faqs: [
    { question: "How do I book an appointment?", answer: "Tap any 'Book Appointment' button on this website or fill in the appointment form — WhatsApp will open with your message ready to send. You can also WhatsApp or call us directly on 0316 5523559. The clinic will confirm your time." },
    { question: "Where is the clinic located?", answer: "Skin Glow & Laser Center is in Mansehra. [PLACEHOLDER: Add the exact address here.] Use the directions button on our Contact page to open the location in Google Maps." },
    { question: "What are the clinic opening hours?", answer: "1:00 PM – 6:00 PM, Saturday to Thursday. Friday is closed. The latest hours are always listed on our Contact page." },
    { question: "Can I walk in without an appointment?", answer: "Walk-in patients may be accommodated when slots are available, but patients with appointments are seen first. To avoid waiting, we recommend booking on WhatsApp before you visit." },
    { question: "How much does treatment cost?", answer: "Fees depend on the treatment and the area being treated. [PLACEHOLDER: Update with the clinic's price list / fee policy.] Message us on WhatsApp with the treatment you are interested in and we will guide you." },
    { question: "How many laser hair removal sessions will I need?", answer: "It varies with hair type, skin type and the area being treated. At your consultation, the clinic will assess your skin and explain a realistic session plan before you commit to anything." },
    { question: "Is there any downtime after a HydraFacial?", answer: "HydraFacial is generally a gentle treatment with little to no downtime for most people, which is why it is popular before events. The clinic will advise you based on your skin at the time of treatment." },
    { question: "Which treatment is right for my skin?", answer: "That depends on your skin type and your main concern — acne, pigmentation, dullness, unwanted hair or aging. Book a consultation on WhatsApp and the clinic will assess your skin and explain your options honestly." },
  ],

  footerNote: "Sample website — design demo",
} as const;

/** Builds a WhatsApp chat link with a pre-filled message. */
export function whatsappLink(message: string = clinic.whatsappDefaultMessage) {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Finds a service by its URL slug (used by /services/[slug]). */
export function getService(slug: string) {
  return clinic.services.find((s) => s.slug === slug);
}
