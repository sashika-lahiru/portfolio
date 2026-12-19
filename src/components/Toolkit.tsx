"use client";
import Words from "./Words";
import { PointerEvent, useCallback, useRef, useState } from "react";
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

/** A keyboard of skills that types itself as you scroll: each step presses the next key. */
export default function Toolkit() {
  const section = useRef<HTMLElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useScrollProgress(
    section,
    useCallback((p: number) => setCurrent(Math.min(skills.length - 1, Math.floor(p * skills.length))), []),
  );

  // scroll to the point where a group's first key is pressed
  const jump = (first: number) => {
    const el = section.current;
    if (el) window.scrollTo({ top: el.offsetTop + ((first + 0.5) / skills.length) * (el.offsetHeight - window.innerHeight) });
  };

  // the board leans a little toward the pointer
  const lean = (e: PointerEvent) => {
    const box = e.currentTarget.getBoundingClientRect();
    board.current?.style.setProperty("--rx", `${((e.clientX - box.left) / box.width - 0.5) * 8}deg`);
    board.current?.style.setProperty("--ry", `${(0.5 - (e.clientY - box.top) / box.height) * 7}deg`);
  };

  const [name, description, group] = skills[current];
  const work = usedIn(name);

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
              <p className={s.label}>{group}{work.length > 0 && ` · USED IN ${work.join(", ")}`}</p>
            </div>
          </div>

          <ol className={s.groups}>
            {GROUPS.map((g, i) => (
              <li key={g.name}>
                <button type="button" aria-current={g.name === group ? "true" : undefined} onClick={() => jump(g.first)}>
                  <small>0{i + 1}</small>
                  <span>{g.name}</span>
                  <small>{g.count} {g.count === 1 ? "key" : "keys"}</small>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div ref={board} data-fx="keys" className={s.board}>
          {skills.map(([skill, , kind, mark], i) => (
            <button key={skill} type="button" style={{ animationDelay: `${i * 35}ms` }}
              className={`${i === current ? s.down : ""} ${kind === group ? s.lit : ""}`}
              onPointerEnter={() => setCurrent(i)} onFocus={() => setCurrent(i)} onClick={() => setCurrent(i)}>
              <b aria-hidden="true">{mark}</b>
              <span>{skill}</span>
            </button>
          ))}
          <a href="#contact" className={s.space}>SPACE FOR YOUR IDEA</a>
        </div>
      </div>
    </section>
  );
}
