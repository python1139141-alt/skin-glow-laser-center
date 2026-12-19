"use client";

import { useState } from "react";
import { clinic, whatsappLink } from "@/data/clinic";

/**
 * Appointment form.
 * On submit it opens WhatsApp with a pre-filled message to the
 * clinic's number (set in src/data/clinic.ts) — no backend needed.
 */
export default function AppointmentForm({
  defaultService,
}: {
  defaultService?: string;
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(
    defaultService ?? clinic.services[0].name,
  );
  const [when, setWhen] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const lines = [
      `Hello, I would like to book an appointment at ${clinic.name}.`,
      "",
      `Name: ${name || "-"}`,
      `Phone: ${phone || "-"}`,
      `Service: ${service}`,
      `Preferred day/time: ${when || "Any available time"}`,
    ];
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
  }

  return (
    <form className="appt-form" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="appt-name">Your name</label>
        <input
          id="appt-name"
          type="text"
          autoComplete="name"
          placeholder="e.g. Ahmed Khan"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="appt-phone">Your phone / WhatsApp</label>
        <input
          id="appt-phone"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          placeholder="e.g. 03xx xxxxxxx"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="appt-service">Service</label>
        <select
          id="appt-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {clinic.services.map((s) => (
            <option key={s.name} value={s.name}>
              {s.name}
            </option>
          ))}
          <option value="Other / Not sure">Other / Not sure</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="appt-when">Preferred day &amp; time</label>
        <input
          id="appt-when"
          type="text"
          placeholder="e.g. Tomorrow at 3 PM, or Saturday afternoon"
          value={when}
          onChange={(e) => setWhen(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-whatsapp btn-block">
        <WhatsAppIcon />
        Book Appointment on WhatsApp
      </button>
      <p className="form-note">
        WhatsApp will open with your message ready — just press send.
        The clinic will confirm your appointment.
      </p>
    </form>
  );
}

export function WhatsAppIcon({ className = "icon" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.95 6.45 17.5 2 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.55-3.7 8.24-8.25 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.35-.77-1.84-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28z" />
    </svg>
  );
}
