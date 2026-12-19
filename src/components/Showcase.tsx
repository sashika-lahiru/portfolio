"use client";
import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { profile, projects } from "@/data/portfolio";
import { clamp, loadFrames, paint } from "@/lib/motion";
import ParticleName from "./ParticleName";
import Callouts from "./Callouts";
import DevCard from "./DevCard";
import SidePanels from "./SidePanels";
import s from "./Showcase.module.css";

const FRAMES = 193;
const REVEAL_SECONDS = 1.8; // make smaller for a faster laptop move

/** Hero, laptop reveal and projects as one scroll-driven scene with a single figure. */
export default function Showcase() {
  const section = useRef<HTMLElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    // the sharp photo is frame 0, lined up exactly with the video that follows it
    const still = new window.Image();
    still.src = "/frames/reveal2/still.webp";
    const frames = loadFrames("reveal2", FRAMES, "webp");
    let time = 0, last = performance.now(), drawn: HTMLImageElement | null = null, raf = 0, flipped = -1;

    const render = (now: number) => {
      const step = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const box = section.current?.getBoundingClientRect();
      const scrolled = box ? -box.top / window.innerHeight : 0; // in screens

      // one small scroll plays the whole laptop move; scrolling back up rewinds it
      time = scrolled > 0.04 ? clamp(time + step / REVEAL_SECONDS) : clamp(time - step / 1.1);

      const enter = clamp(time / 0.3);
      const eased = enter * enter * (3 - 2 * enter);
      // the backdrop turns over while the laptop comes up: white moves from the bottom to the top
      const flip = time * time * (3 - 2 * time);
      if (flip !== flipped && sky.current) sky.current.style.translate = `0 ${-50 * flip}%`;
      flipped = flip;
      // the header turns dark while the white top is behind it
      document.documentElement.toggleAttribute("data-light-top", flip > 0.6 && !!box && box.bottom > 70);
      hero.current?.style.setProperty("--leave", String(clamp(time / 0.2)));
      stage.current?.style.setProperty("--enter", String(eased));

      const i = Math.round(clamp((time - 0.04) / 0.96) * (FRAMES - 1));
      // In frames 67-141 the figure walks off the video's left side, so on wide
      // screens slide the video over until its edge is the screen's edge.
      const gap = stage.current ? Math.max(0, (document.documentElement.clientWidth - stage.current.offsetWidth) / 2) : 0;
      const dock = clamp((i - 40) / 27) * clamp((175 - i) / 34);
      stage.current?.style.setProperty("--dock", `${-gap * dock}px`);

      const image = i === 0 ? still : frames[i];
      if (image !== drawn && image.complete && image.naturalWidth) {
        paint(canvas.current, image);
        drawn = image;
      }
      setActive(time < 1 ? -1 : Math.max(0, Math.min(projects.length - 1, Math.floor((scrolled - 0.5) / 0.6))));
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.removeAttribute("data-light-top");
    };
  }, []);

  // the layers drift with the pointer, easing after it so the figure never jumps
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let toX = 0, toY = 0, x = 0, y = 0, raf = 0, last = performance.now();
    // only the layers that move are updated, not the whole section
    const layers = section.current?.querySelectorAll<HTMLElement>("[data-drift]") ?? [];
    const move = (e: PointerEvent) => {
      toX = e.clientX / window.innerWidth - 0.5;
      toY = e.clientY / window.innerHeight - 0.5;
    };
    const follow = (now: number) => {
      const ease = 1 - Math.exp(-Math.min(0.05, Math.max(0, now - last) / 1000) * 5); // same speed on any screen
      last = now;
      if (Math.abs(toX - x) + Math.abs(toY - y) > 0.0005) {
        x += (toX - x) * ease;
        y += (toY - y) * ease;
        for (const layer of layers) {
          layer.style.setProperty("--x", x.toFixed(4));
          layer.style.setProperty("--y", y.toFixed(4));
        }
      }
      raf = requestAnimationFrame(follow);
    };
    window.addEventListener("pointermove", move);
    raf = requestAnimationFrame(follow);
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="work" ref={section} className={s.section}>
      <div className={s.pin}>
        <div ref={sky} className={s.sky} aria-hidden="true" />
        <div ref={hero} className={s.hero}>
          <h1 className="srOnly">{profile.name}</h1>
          <p data-drift className={s.giant} aria-hidden="true">
            {[...profile.firstName].map((letter, k) => <span key={k} style={{ "--i": k } as CSSProperties}>{letter}</span>)}
          </p>
          {/* first in the hero, so it is behind the figure and leaves with the rest of the first screen */}
          <div data-drift className={s.desk}>
            <Image src="/images/desk-sharp.webp" alt="" width={1390} height={738} priority />
          </div>
          <p data-drift className={s.script}>{profile.tagline}</p>
          <Callouts />
          <DevCard />
          <p className={s.hint}>SCROLL INTO THE WORK <span>↓</span></p>
        </div>

        <div ref={stage} data-drift className={s.stage}>
          <canvas ref={canvas} width={1792} height={986} className={s.canvas} role="img" aria-label={`${profile.name} holding a laptop`} />
          <div className={s.screen}>
            {active >= 0 && <div className={s.line} />}
            {projects.map((project, i) => (
              <article key={project.title} className={`${s.theme} ${s[project.theme]} ${active === i ? s.on : ""}`}>
                {project.theme === "particle" && <ParticleName text={profile.firstName} active={active === i} />}
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                {project.theme !== "particle" && <Image src="/images/me-cut.webp" alt="" width={991} height={959} />}
              </article>
            ))}
          </div>
        </div>

        {active >= 0 && <SidePanels active={active} />}

        {active >= 0 && (
          <p key={active} className={s.caption}>
            <small>0{active + 1} / 0{projects.length}</small>
            {projects[active].label}
          </p>
        )}
      </div>
    </section>
  );
}
