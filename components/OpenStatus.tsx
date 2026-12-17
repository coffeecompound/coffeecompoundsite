"use client";

import { useEffect, useState } from "react";
import { SITE, SPECIAL_HOURS } from "@/lib/site";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const TZ = "America/Denver";

/** The shop's local date (YYYY-MM-DD), weekday index and minutes since midnight, whatever the visitor's timezone. */
function shopNow(d = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(d)
      .map((x) => [x.type, x.value])
  );
  return { date: `${p.year}-${p.month}-${p.day}`, day: DAYS.indexOf(p.weekday), mins: Number(p.hour) * 60 + Number(p.minute) };
}

const toMins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const fmt = (t: string) => {
  const m = toMins(t);
  const h = Math.floor(m / 60) % 12 || 12;
  return `${h}${m % 60 ? `:${String(m % 60).padStart(2, "0")}` : ""} ${m < 720 ? "AM" : "PM"}`;
};

/** Hours for a date, with holiday hours taking priority over the weekly schedule. */
function hoursFor(date: string, day: number) {
  const special = SPECIAL_HOURS.find((h) => h.date === date);
  if (special) return { open: special.open, close: special.close };
  const h = SITE.hours.find((x) => (x.days as readonly string[]).includes(DAYS[day]));
  return { open: h?.open ?? null, close: h?.close ?? null };
}

function status() {
  const now = shopNow();
  const today = hoursFor(now.date, now.day);
  if (today.open && today.close && now.mins >= toMins(today.open) && now.mins < toMins(today.close)) {
    const left = toMins(today.close) - now.mins;
    return { open: true, text: left <= 30 ? `Closing soon · ${fmt(today.close)}` : `Open now · until ${fmt(today.close)}` };
  }
  if (today.open && now.mins < toMins(today.open)) return { open: false, text: `Closed · opens ${fmt(today.open)}` };
  // Find the next open day within a week.
  for (let i = 1; i <= 7; i++) {
    const d = new Date(Date.now() + i * 86400000);
    const n = shopNow(d);
    const h = hoursFor(n.date, n.day);
    if (h.open) return { open: false, text: `Closed · opens ${i === 1 ? "tomorrow" : DAYS[n.day].slice(0, 3)} ${fmt(h.open)}` };
  }
  return { open: false, text: "Closed" };
}

/** Live "Open now" badge. Renders nothing on the server (the page is static), then fills in on the visitor's device. */
export default function OpenStatus() {
  const [s, setS] = useState<ReturnType<typeof status> | null>(null);
  useEffect(() => {
    const tick = () => setS(status());
    tick();
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, []);
  if (!s) return null;
  return (
    <span className="inline-flex items-center gap-1.5 font-bold whitespace-nowrap">
      <span aria-hidden="true" className={`w-2 h-2 rounded-full ${s.open ? "cc-ping bg-[#4ADE80] shadow-[0_0_0_3px_rgba(74,222,128,0.25)]" : "bg-[#F87171]"}`} />
      {s.text}
      <span aria-hidden="true" className="text-banner-gold font-normal mx-1">•</span>
    </span>
  );
}
