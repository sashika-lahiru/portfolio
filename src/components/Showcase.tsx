"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { profile, projects } from "@/data/portfolio";
import { clamp, loadFrames, paint, useScrollProgress } from "@/lib/motion";
import ParticleName from "./ParticleName";
import s from "./Showcase.module.css";

const FRAMES = 97;

/** Hero, laptop reveal and projects as one scroll-driven scene. */
export default function Showcase() {
  const section = useRef<HTMLElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    frames.current = loadFrames("laptop", FRAMES, "webp");
  }, []);

  useScrollProgress(
    section,
    useCallback((p: number) => {
      const leave = clamp(p / 0.1); // the desk scene leaves
      hero.current?.style.setProperty("--leave", String(leave));
      if (canvas.current) canvas.current.style.opacity = String(clamp((p - 0.04) / 0.06));
      paint(canvas.current, frames.current[Math.round(clamp((p - 0.1) / 0.34) * (FRAMES - 1))]);
      if (line.current) {
        line.current.style.transform = `scaleX(${clamp((p - 0.44) / 0.05)})`;
        line.current.style.opacity = p > 0.43 && p < 0.5 ? "1" : "0";
      }
      setActive(p < 0.5 ? -1 : Math.min(projects.length - 1, Math.floor((p - 0.5) / 0.125)));
    }, []),
  );

  // the layers drift with the pointer
  useEffect(() => {
    const move = (e: PointerEvent) => {
      hero.current?.style.setProperty("--x", String(e.clientX / window.innerWidth - 0.5));
      hero.current?.style.setProperty("--y", String(e.clientY / window.innerHeight - 0.5));
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <section id="work" ref={section} className={s.section}>
      <div className={s.pin}>
        <div ref={hero} className={s.hero}>
          <h1 className={s.giant} aria-label={profile.name}>
            {[...profile.firstName].map((letter, i) => (
              <span key={i} style={{ animationDelay: `${1.8 + i * 0.09}s` }}>{letter}</span>
            ))}
          </h1>
          <div className={s.desk}>
            <Image src="/images/desk.webp" alt="" width={1209} height={918} priority />
          </div>
          <div className={s.me}>
            <Image src="/images/me.webp" alt={`${profile.name} holding a laptop`} width={991} height={959} priority />
          </div>
          <p className={s.script}>{profile.tagline}</p>
          <div className={s.card}>
            <i />
            <div>
              <b>DEVELOPER CARD</b>
              <span>{profile.name}</span>
              <span>{profile.role}</span>
              <span>{profile.location}</span>
            </div>
          </div>
          <p className={s.hint}>SCROLL ↓</p>
        </div>

        <div className={s.stage}>
          <canvas ref={canvas} width={1280} height={704} className={s.canvas} />
          <div className={s.screen}>
            <div ref={line} className={s.line} />
            {projects.map((project, i) => (
              <article key={project.title} className={`${s.theme} ${s[project.theme]} ${active === i ? s.on : ""}`}>
                {project.theme === "particle" && <ParticleName text={profile.firstName} active={active === i} />}
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                {project.theme !== "particle" && <Image src="/images/me.webp" alt="" width={991} height={959} />}
              </article>
            ))}
          </div>
        </div>

        {active >= 0 && (
          <p className={s.caption}>
            <small>0{active + 1} / 0{projects.length}</small>
            {projects[active].label}
          </p>
        )}
      </div>
    </section>
  );
}
