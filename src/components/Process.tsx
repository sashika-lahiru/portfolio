"use client";
import { useCallback, useRef } from "react";
import { steps } from "@/data/portfolio";
import { clamp, useScrollProgress } from "@/lib/motion";
import s from "./Process.module.css";

/** Scrolling down moves the steps sideways along a line. */
export default function Process() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);

  useScrollProgress(
    section,
    useCallback((p: number) => {
      const row = track.current;
      if (row) row.style.transform = `translateX(${-p * Math.max(0, row.scrollWidth - window.innerWidth)}px)`;
      if (path.current) path.current.style.strokeDashoffset = String(1 - clamp(0.15 + p));
    }, []),
  );

  return (
    <section id="process" ref={section} className={s.section}>
      <div className={s.pin}>
        <div ref={track} className={s.track}>
          <div>
            <p className="kicker">THE PROCESS</p>
            <h2>How I turn ideas<br /><span className="outline">into products</span></h2>
          </div>
          {steps.map((step, i) => (
            <div key={step.title} className={s.step}>
              <b>0{i + 1}</b>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
          <h2>Then we <span className="outline">launch.</span></h2>
        </div>
        <svg className={s.wave} viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <path ref={path} d="M0 70C150 0 250 100 400 50S650 0 750 60S900 90 1000 30" fill="none" stroke="#fff" strokeWidth="2" pathLength={1} strokeDasharray="1" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </section>
  );
}
