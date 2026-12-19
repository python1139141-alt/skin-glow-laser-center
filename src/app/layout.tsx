import type { Metadata } from "next";
import { Playfair_Display, Jost } from "next/font/google";
import { clinic, whatsappLink } from "@/data/clinic";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WhatsAppIcon } from "@/components/AppointmentForm";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

const body = Jost({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${clinic.name} | Skin & Laser Clinic in ${clinic.city}`,
  description: `${clinic.name}, ${clinic.city}. Laser hair removal, HydraFacial, skin treatments, acne care, pigmentation and anti-aging. Book your appointment on WhatsApp: ${clinic.phoneDisplay}.`,
  keywords: [
    "skin clinic Mansehra",
    "laser hair removal Mansehra",
    "HydraFacial Mansehra",
    "Skin Glow & Laser Center",
    "acne treatment Mansehra",
  ],
  openGraph: {
    title: `${clinic.name} | Skin & Laser Clinic in ${clinic.city}`,
    description: `Skin and laser treatments in Mansehra. Book your appointment on WhatsApp: ${clinic.phoneDisplay}.`,
    type: "website",
    locale: "en_PK",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          className="wa-float"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book appointment on WhatsApp"
        >
          <WhatsAppIcon className="icon icon-lg" />
          <span>Book Appointment</span>
        </a>
      </body>
    </html>
  );
}
