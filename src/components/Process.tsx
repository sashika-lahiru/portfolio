"use client";
import Words from "./Words";
import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { steps } from "@/data/portfolio";
import { clamp, useScrollProgress } from "@/lib/motion";
import s from "./Process.module.css";

// The line is measured in "steps": one unit of x is the distance between two dots.
// The dot of step i sits at x = i + 1, so the line can start off the left of the screen.
const UNITS = steps.length + 3;
const waveY = (x: number) => 50 + 26 * Math.sin(x * 2.4);
const WAVE = Array.from({ length: UNITS * 24 + 1 }, (_, k) => `${((k / 24) * 100).toFixed(1)} ${waveY(k / 24).toFixed(2)}`).join("L");
// the same line three times, wide and faint to thin and solid: a glow without a costly blur
const GLOW = [[18, 0.05], [8, 0.14], [2, 1]];

const line = (className: string) => (
  <svg className={className} viewBox={`0 0 ${UNITS * 100} 100`} preserveAspectRatio="none">
    {GLOW.map(([width, opacity]) => (
      <path key={width} d={`M${WAVE}`} strokeWidth={width} strokeOpacity={opacity} vectorEffect="non-scaling-stroke" />
    ))}
  </svg>
);

/** Scrolling slides the steps along and the line grows with them. The motion is eased, so nothing jumps. */
export default function Process() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const goal = useRef(0); // where the scroll says we should be, in steps (0 to steps.length)
  const [current, setCurrent] = useState(0); // the step you are reading
  const [reached, setReached] = useState(0); // the last dot the line has passed

  useScrollProgress(
    section,
    useCallback((p: number) => {
      bar.current?.style.setProperty("--p", p.toFixed(3));
      // the line rests on each step for a while, then glides to the next one
      const x = p * steps.length, i = Math.floor(x), t = clamp((x - i - 0.25) / 0.5);
      goal.current = i + t * t * (3 - 2 * t);
    }, []),
  );

  // follow the goal a little behind it, every frame, so the track and the line move as one smooth thing
  useEffect(() => {
    let raf = 0, last = performance.now(), f = 0, setF = -1, c = 0, r = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      f += (goal.current - f) * (1 - Math.exp(-dt * 6));
      if (Math.abs(goal.current - f) < 0.0004) f = goal.current;
      if (f !== setF) { stage.current?.style.setProperty("--f", f.toFixed(4)); setF = f; }
      const nearest = Math.round(f), passed = Math.floor(f + 0.02);
      if (nearest !== c) { c = nearest; setCurrent(c); }
      if (passed !== r) { r = passed; setReached(r); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="process" ref={section} className={s.section}>
      <div className={s.pin}>
        <div className={s.head}>
          <p className="kicker" data-fx="up">THE PROCESS</p>
          <h2 data-fx="words"><Words text="How I turn ideas" /><br /><span className="outline"><Words text="into products" from={4} /></span></h2>
          <p className={s.count} aria-hidden="true">
            0{Math.min(current + 1, steps.length)} / 0{steps.length}
            <i ref={bar} />
          </p>
        </div>

        <div ref={stage} className={s.stage}>
          <div className={s.track}>
            {steps.map((step, i) => (
              <div key={step.title} className={`${s.step} ${i === current ? s.on : ""}`} style={{ "--i": i } as CSSProperties}>
                <b aria-hidden="true">0{i + 1}</b>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <span className={s.chip}><small>You get</small>{step.gets}</span>
              </div>
            ))}
            <div className={`${s.step} ${s.end} ${current === steps.length ? s.on : ""}`} style={{ "--i": steps.length } as CSSProperties}>
              <h3>Then we <span className="outline">launch.</span></h3>
              <a href="#contact" className={s.chip}><small>Next</small>Tell me your idea ↗</a>
            </div>

            <div className={s.wave} style={{ "--units": UNITS } as CSSProperties} aria-hidden="true">
              {/* the faint full line, then the bright one inside a box that grows to the current dot */}
              {line(s.dim)}
              <div className={s.litBox}>{line(s.lit)}</div>
              {Array.from({ length: steps.length + 1 }, (_, i) => (
                <span key={i} className={`${s.dot} ${i <= reached ? s.passed : ""} ${i === current ? s.now : ""}`}
                  style={{ "--i": i, top: `${waveY(i + 1).toFixed(2)}%` } as CSSProperties} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
