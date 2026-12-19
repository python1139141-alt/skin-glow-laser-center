"use client";

import { useEffect, useState } from "react";
import { clinic } from "@/data/clinic";

/** Opening-hours table that highlights today's row. */
export default function TimingsTable() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    // getDay(): 0 = Sunday ... 6 = Saturday
    const names = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    setToday(names[new Date().getDay()]);
  }, []);

  return (
    <ul className="timings-list">
      {clinic.timings.map((t) => {
        const isToday = t.day === today;
        return (
          <li key={t.day} className={isToday ? "timing-row is-today" : "timing-row"}>
            <span className="timing-day">
              {t.day}
              {isToday && <span className="today-badge">Today</span>}
            </span>
            <span className={t.hours ? "timing-hours" : "timing-hours is-call"}>
              {t.hours ?? "Call to confirm"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
