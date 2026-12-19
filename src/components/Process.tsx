"use client";
import Words from "./Words";
import { CSSProperties, useCallback, useRef, useState } from "react";
import { steps } from "@/data/portfolio";
import { useScrollProgress } from "@/lib/motion";
import s from "./Process.module.css";

// The line is measured in "steps": one unit of x is the distance between two dots.
// The dot of step i sits at x = i + 1, so the line can start off the left of the screen.
const UNITS = steps.length + 3;
const waveY = (x: number) => 50 + 26 * Math.sin(x * 2.4);
const WAVE = Array.from({ length: UNITS * 24 + 1 }, (_, k) => `${((k / 24) * 100).toFixed(1)} ${waveY(k / 24).toFixed(2)}`).join("L");
// the same line three times, wide and faint to thin and solid: a glow without a costly blur
const GLOW = [[18, 0.05], [8, 0.14], [2, 1]];

/** Each scroll step slides the next one into place; the line lights up to it. */
export default function Process() {
  const section = useRef<HTMLElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);

  useScrollProgress(
    section,
    useCallback((p: number) => {
      bar.current?.style.setProperty("--p", p.toFixed(3));
      setCurrent(Math.round(p * steps.length)); // whole steps, so the one you read is never half off the screen
    }, []),
  );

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

        <div className={s.stage} style={{ "--f": current } as CSSProperties}>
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
              {[s.dim, s.lit].map((kind) => (
                <svg key={kind} className={kind} viewBox={`0 0 ${UNITS * 100} 100`} preserveAspectRatio="none">
                  {GLOW.map(([width, opacity]) => (
                    <path key={width} d={`M${WAVE}`} strokeWidth={width} strokeOpacity={opacity} vectorEffect="non-scaling-stroke" />
                  ))}
                </svg>
              ))}
              {Array.from({ length: steps.length + 1 }, (_, i) => (
                <span key={i} className={`${s.dot} ${i <= current ? s.passed : ""} ${i === current ? s.now : ""}`}
                  style={{ "--i": i, top: `${waveY(i + 1).toFixed(2)}%` } as CSSProperties} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
