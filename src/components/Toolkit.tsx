"use client";
import Words from "./Words";
import { CSSProperties, PointerEvent, useCallback, useRef, useState } from "react";
import { projects, skills } from "@/data/portfolio";
import { useScrollProgress } from "@/lib/motion";
import s from "./Toolkit.module.css";

// the groups in the order their keys sit on the board
const GROUPS = [...new Set(skills.map((skill) => skill[2]))].map((name) => ({
  name,
  first: skills.findIndex((skill) => skill[2] === name),
  count: skills.filter((skill) => skill[2] === name).length,
}));

/** The projects whose "Built with" line names this skill. */
const usedIn = (skill: string) =>
  projects.filter((p) => p.facts.some(([label, value]) => label === "Built with" && value.split(" · ").includes(skill))).map((p) => p.title);

/** A keyboard of skills that types itself as you scroll: five steps, and each step presses a whole group of keys.
 */
export default function Toolkit() {
  const section = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0); // which group the scroll is on
  const [focus, setFocus] = useState<number | null>(null); // a single key chosen with the pointer

  const stepRef = useRef(0);
  useScrollProgress(
    section,
    useCallback((p: number) => {
      const next = Math.min(GROUPS.length - 1, Math.floor(p * GROUPS.length));
      if (next === stepRef.current) return;
      stepRef.current = next;
      setStep(next);
      setFocus(null); // scrolling takes over from the pointer
    }, []),
  );

  // scroll to the middle of a group's step
  const jump = (index: number) => {
    const el = section.current;
    if (el) window.scrollTo({ top: el.offsetTop + ((index + 0.5) / GROUPS.length) * (el.offsetHeight - window.innerHeight) });
  };

  // the board leans a little toward the pointer
  const lean = (e: PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    board.current?.style.setProperty("--rx", `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`);
    board.current?.style.setProperty("--ry", `${(0.5 - (e.clientY - box.top) / box.height) * 7}deg`);
  };

  const pick = focus === null ? null : skills[focus];
  const group = pick ? pick[2] : GROUPS[step].name;
  const inGroup = skills.filter((skill) => skill[2] === group);
  const work = pick ? usedIn(pick[0]) : [...new Set(inGroup.flatMap((skill) => usedIn(skill[0])))];
  const name = pick ? pick[0] : group;
  const description = pick ? pick[1] : inGroup.map((skill) => skill[0]).join(" · ");
  const note = pick ? group : `${inGroup.length} ${inGroup.length === 1 ? "key" : "keys"}`;

  return (
    <section id="skills" ref={section} className={s.section}>
      <div className={s.pin} onPointerMove={lean}>
        <div className={s.head}>
          <p className="kicker" data-fx="up">THE TOOLKIT</p>
          <h2 data-fx="words"><Words text="Every key" /><br /><Words text="is a tool I" from={2} /> <span className="outline"><Words text="ship" from={6} /></span> <Words text="with." from={7} /></h2>
        </div>

        <div className={s.side} data-fx="up">
          <div className={s.pressing}>
            <p className={s.label}>YOU&apos;RE PRESSING</p>
            <div key={name} className="swap">
              <p className={s.name}>{name}</p>
              <p className={s.description}>{description}</p>
              <p className={s.label}>{note}{work.length > 0 && ` · USED IN ${work.join(", ")}`}</p>
            </div>
          </div>

          <ol className={s.groups}>
            {GROUPS.map((g, i) => (
              <li key={g.name}>
                <button type="button" aria-current={g.name === group ? "true" : undefined} onClick={() => jump(i)}>
                  <small>0{i + 1}</small>
                  <span>{g.name}</span>
                  <small>{g.count} {g.count === 1 ? "key" : "keys"}</small>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div ref={board} data-fx="keys" className={s.board} onPointerLeave={() => setFocus(null)}>
          {skills.map(([skill, , kind, mark], i) => {
            // the whole group goes down together, one key after another; a key chosen with the pointer goes down alone
            const down = pick ? i === focus : kind === group;
            const first = GROUPS.find((g) => g.name === kind)?.first ?? 0;
            return (
            <button key={skill} type="button" style={{ animationDelay: `${i * 35}ms`, "--w": `${(i - first) * 55}ms` } as CSSProperties}
              className={`${down ? s.down : ""} ${!down && kind === group ? s.lit : ""}`}
              onPointerEnter={() => setFocus(i)} onFocus={() => setFocus(i)} onClick={() => setFocus(i)}>
              <b aria-hidden="true">{mark}</b>
              <span>{skill}</span>
              <i className={s.kl} aria-hidden="true" /><i className={s.kr} aria-hidden="true" />
            </button>
            );
          })}
          <a href="#contact" className={s.space}>SPACE FOR YOUR IDEA<i className={s.kl} aria-hidden="true" /><i className={s.kr} aria-hidden="true" /></a>
          <i className={s.wl} aria-hidden="true" /><i className={s.wr} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
