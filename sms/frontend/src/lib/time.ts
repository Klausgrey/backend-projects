import type { ClassSlot } from "../types";

export const DAYS = ["", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
export const DAYS_SHORT = ["", "Mon", "Tue", "Wed", "Thu", "Fri"];

/** 1–5 for Monday–Friday, 0 at weekends. */
export function todayIndex(d = new Date()) {
  const n = d.getDay();
  return n >= 1 && n <= 5 ? n : 0;
}

/** Dates of this week's Monday–Friday (next week's if today is a weekend). */
export function weekDates(d = new Date()) {
  const base = new Date(d);
  const n = base.getDay();
  const toMon = n === 0 ? 1 : n === 6 ? 2 : 1 - n;
  base.setDate(base.getDate() + toMon);
  return [1, 2, 3, 4, 5].map((i) => {
    const x = new Date(base);
    x.setDate(base.getDate() + i - 1);
    return x;
  });
}

export const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
export const nowMin = () => new Date().getHours() * 60 + new Date().getMinutes();
export const fmt12 = (t: string) => {
  const h = Number(t.slice(0, 2));
  return `${((h + 11) % 12) + 1}:${t.slice(3, 5)}${h < 12 ? "am" : "pm"}`;
};

/** The next class from now, looking ahead through the week. */
export function nextClass(slots: ClassSlot[]) {
  const t = todayIndex();
  const m = nowMin();
  const sorted = [...slots].sort((a, b) => a.day - b.day || toMin(a.start) - toMin(b.start));
  const later = sorted.find((s) => (s.day === t && toMin(s.end) > m) || s.day > t);
  const found = later ?? sorted[0];
  if (!found) return null;
  const live = found.day === t && toMin(found.start) <= m && toMin(found.end) > m;
  return { slot: found, today: found.day === t, live };
}

export function relDays(iso: string) {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const d = new Date(iso);
  d.setHours(0, 0, 0, 0);
  const n = Math.round((+d - +start) / 86400000);
  if (n < 0) return n === -1 ? "yesterday" : `${-n} days ago`;
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  return `in ${n} days`;
}

export function ago(iso: string) {
  const s = (Date.now() - +new Date(iso)) / 1000;
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const d = Math.floor(s / 86400);
  return d === 1 ? "yesterday" : `${d} days ago`;
}

export const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
};
