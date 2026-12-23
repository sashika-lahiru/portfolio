// line icons drawn on a 24x24 grid
export const ICONS = {
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M11 18h2",
  server: "M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  code: "M9 8l-5 4 5 4 M15 8l5 4-5 4",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M3 12h18 M12 3c-5 5-5 13 0 18 M12 3c5 5 5 13 0 18",
  gift: "M4 11h16v10H4z M3 7h18v4H3z M12 7v14 M12 7c-2-5-8-3-5 0 M12 7c2-5 8-3 5 0",
  sim: "M7 3h7l5 5v13H7z M10 12h6v6h-6z",
  live: "M12 12h.01 M8 8a6 6 0 0 0 0 8 M16 8a6 6 0 0 1 0 8 M5 5a10 10 0 0 0 0 14 M19 5a10 10 0 0 1 0 14",
  paddle: "M14 3a6 6 0 0 1 4 10.5L13 15l-4-4 1.5-5A6 6 0 0 1 14 3z M11 13l-6 6 M19 19h.01",
  db: "M4 6c0-2 16-2 16 0v12c0 2-16 2-16 0z M4 6c0 2 16 2 16 0 M4 12c0 2 16 2 16 0",
  layout: "M3 4h18v16H3z M3 9h18 M9 9v11",
  bolt: "M13 2L4 14h7l-1 8 9-12h-7z",
  lock: "M6 11h12v10H6z M8 11V7a4 4 0 0 1 8 0v4",
  upload: "M12 16V4 M7 9l5-5 5 5 M4 20h16",
  calendar: "M4 6h16v15H4z M4 11h16 M8 3v5 M16 3v5",
  check: "M5 12l5 5 9-10",
  bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4z M10 21h4",
  users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M2 20c0-4 3-6 7-6s7 2 7 6 M17 5a3 3 0 0 1 0 6 M19 14c2 .6 3 2.6 3 5",
  chart: "M4 20V10 M10 20V4 M16 20v-7 M22 20H2",
  warn: "M12 3L2 20h20z M12 10v5 M12 18h.01",
  image: "M3 4h18v16H3z M3 16l5-5 5 5 3-3 5 5 M9 9h.01",
} as const;

export type IconName = keyof typeof ICONS;

/** A line icon in the current text colour. */
export default function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={ICONS[name]} />
    </svg>
  );
}
