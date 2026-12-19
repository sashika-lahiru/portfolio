"use client";
import Words from "./Words";
import { useEffect, useRef } from "react";
import { profile } from "@/data/portfolio";
import { loadFrames, paint } from "@/lib/motion";
import s from "./About.module.css";

const FRAMES = 77;
const FRONT = 22; // the frame where the face looks straight ahead

/** The face turns to follow the pointer. */
export default function About() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const frames = loadFrames("turn2", FRAMES, "webp");
    let want = FRONT, shown = FRONT, drawn = -1, raf = 0;
    const move = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      const x = Math.max(-1, Math.min(1, (e.clientX - box.left - box.width / 2) / (window.innerWidth * 0.4)));
      want = x < 0 ? FRONT + x * FRONT : FRONT + x * (FRAMES - 1 - FRONT);
    };
    const look = () => {
      shown += (want - shown) * 0.12;
      const i = Math.round(shown);
      if (i !== drawn && frames[i].complete) {
        paint(ref.current, frames[i]);
        drawn = i;
      }
      raf = requestAnimationFrame(look);
    };
    window.addEventListener("pointermove", move);
    look();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="about" className={s.about}>
      <div className={s.copy}>
        <p className="kicker" data-fx="up">ABOUT ME</p>
        <h2 data-fx="words"><Words text="Hi, I'm" /><br /><span className="outline"><Words text="Saranga." from={2} /></span></h2>
        <p data-fx="up">{profile.about}</p>
        <p className="kicker" data-fx="up">MOVE YOUR MOUSE. I&apos;M WATCHING.</p>
      </div>
      <canvas ref={ref} width={780} height={704} className={s.face} role="img" aria-label={`${profile.name} turning to follow the pointer`} />
    </section>
  );
}
