import { CSSProperties } from "react";
import { projects } from "@/data/portfolio";
import s from "./SidePanels.module.css";

// line icons drawn on a 24x24 grid
const ICONS = {
  phone: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M11 18h2",
  server: "M4 4h16v6H4z M4 14h16v6H4z M8 7h.01 M8 17h.01",
  heart: "M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z",
  code: "M9 8l-5 4 5 4 M15 8l5 4-5 4",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M3 12h18 M12 3c-5 5-5 13 0 18 M12 3c5 5 5 13 0 18",
  gift: "M4 11h16v10H4z M3 7h18v4H3z M12 7v14 M12 7c-2-5-8-3-5 0 M12 7c2-5 8-3 5 0",
  sim: "M7 3h7l5 5v13H7z M10 12h6v6h-6z",
  live: "M12 12h.01 M8 8a6 6 0 0 0 0 8 M16 8a6 6 0 0 1 0 8 M5 5a10 10 0 0 0 0 14 M19 5a10 10 0 0 1 0 14",
  paddle: "M14 3a6 6 0 0 1 4 10.5L13 15l-4-4 1.5-5A6 6 0 0 1 14 3z M11 13l-6 6 M19 19h.01",
};

/** Facts on the left of the laptop and round badges on the right, for the project on screen. */
export default function SidePanels({ active }: { active: number }) {
  const project = projects[active];
  return (
    <>
      <ul key={`facts-${active}`} className={s.facts}>
        {project.facts.map(([label, value], i) => (
          <li key={label} style={{ "--i": i } as CSSProperties}>
            <small>{label}</small>
            <b>{value}</b>
          </li>
        ))}
      </ul>
      <ul key={`badges-${active}`} className={s.badges}>
        {project.badges.map(([icon, label], i) => (
          <li key={label} style={{ "--i": i } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={ICONS[icon]} />
            </svg>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
