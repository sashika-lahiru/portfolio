import { CSSProperties, RefObject } from "react";
import { projects } from "@/data/portfolio";
import Icon from "./Icon";
import s from "./SidePanels.module.css";

/**
 * Facts on the left of the laptop and round badges on the right, for the project on screen.
 * The ring round each badge fills in turn as you scroll through the project: Showcase sets --q (0 to 1) on the list.
 */
export default function SidePanels({ active, rings }: { active: number; rings: RefObject<HTMLUListElement | null> }) {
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
      <ul key={`badges-${active}`} ref={rings} className={s.badges}>
        {project.badges.map(([icon, label], i) => (
          <li key={label} style={{ "--i": i } as CSSProperties}>
            <svg className={s.ring} viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="47" pathLength="1" className={s.track} />
              <circle cx="50" cy="50" r="47" pathLength="1" className={s.fill} />
            </svg>
            <Icon name={icon} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
