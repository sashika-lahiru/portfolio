"use client";
import { useEffect, useState } from "react";
import { skills } from "@/data/portfolio";
import s from "./Toolkit.module.css";

export default function Toolkit() {
  const [current, setCurrent] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (hovering) return;
    const timer = setInterval(() => setCurrent((i) => (i + 7) % skills.length), 1400);
    return () => clearInterval(timer);
  }, [hovering]);

  const [name, description] = skills[current];
  return (
    <section id="skills" className={s.toolkit}>
      <div className={s.copy}>
        <p className="kicker">THE TOOLKIT</p>
        <h2>Every key is a tool <span className="outline">I ship</span> with.</h2>
        <p className={s.name}>{name}</p>
        <p className={s.description}>{description}</p>
      </div>
      <div className={s.board} onPointerEnter={() => setHovering(true)} onPointerLeave={() => setHovering(false)}>
        {skills.map(([skill], i) => (
          <button key={skill} type="button" className={i === current ? s.down : undefined} onPointerEnter={() => setCurrent(i)} onFocus={() => setCurrent(i)}>
            {skill}
          </button>
        ))}
      </div>
    </section>
  );
}
