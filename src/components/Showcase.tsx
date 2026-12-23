"use client";
import Image from "next/image";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { liveLinks, profile, projects } from "@/data/portfolio";
import { clamp, loadFrames, paint } from "@/lib/motion";
import ProjectScreen from "./ProjectScreens";
import Callouts from "./Callouts";
import DevCard from "./DevCard";
import NextSlide from "./NextSlide";
import SidePanels from "./SidePanels";
import s from "./Showcase.module.css";

const FRAMES = 193;
const smooth = (x: number) => x * x * (3 - 2 * x);

const OUTRO = 0.35; // screens of scrolling after the last project; the switch and the zoom start on their own at the first of them
const SWITCH_SECONDS = 0.35, ZOOM_SECONDS = 0.7; // the next slide comes onto the laptop screen, then the laptop fills the window

/** Scale and move the stage so the laptop screen grows to cover the window (z = 0 is as it normally sits, 1 is full screen). */
function zoomStage(stage: HTMLElement, pin: HTMLElement, z: number) {
  let zs = 1, zx = 0, zy = 0;
  const pw = pin.clientWidth, ph = pin.clientHeight, W = stage.offsetWidth, H = stage.offsetHeight;
  const cover = Math.max(pw / (0.601 * W), ph / (0.662 * H));
  if (z > 0) {
    const portrait = window.matchMedia("(max-width: 700px), (max-aspect-ratio: 1/1)").matches;
    const lift = portrait ? Math.max(0, 0.52 * window.innerHeight - 0.3575 * window.innerWidth - 98) : 0; // same as --lift in the CSS
    const x0 = pw / 2 - W / 2, y0 = ph - H - lift; // where the stage sits
    const cx = x0 + 0.5025 * W, cy = y0 + 0.428 * H; // middle of the laptop screen
    const ox = x0 + 0.56 * W, oy = y0 + H; // the stage scales around this point
    zs = 1 + z * (cover - 1);
    zx = cx + (pw / 2 - cx) * z - (ox + zs * (cx - ox));
    zy = cy + (ph / 2 - cy) * z - (oy + zs * (cy - oy));
  }
  stage.style.setProperty("--pw", String(pw));
  stage.style.setProperty("--ph", String(ph));
  stage.style.setProperty("--zf", cover.toFixed(4)); // the scale at full screen: the next screen inside the laptop is sized with it
  stage.style.setProperty("--zs", zs.toFixed(4));
  stage.style.setProperty("--zx", `${zx.toFixed(1)}px`);
  stage.style.setProperty("--zy", `${zy.toFixed(1)}px`);
}
const REVEAL_SECONDS = 1.8; // make smaller for a faster laptop move

/** Hero, laptop reveal and projects as one scroll-driven scene with a single figure. */
export default function Showcase() {
  const section = useRef<HTMLElement>(null);
  const sky = useRef<HTMLDivElement>(null);
  const rings = useRef<HTMLUListElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(-1);
  const [near, setNear] = useState(false); // the next page is only put on the laptop screen when the last project is close

  useEffect(() => {
    // the sharp photo is frame 0, lined up exactly with the video that follows it
    const still = new window.Image();
    still.src = "/frames/reveal2/still.webp";
    const frames = loadFrames("reveal2", FRAMES, "webp");
    let time = 0, last = performance.now(), drawn: HTMLImageElement | null = null, raf = 0, flipped = -1, lifted = -1, tilted = -1, shown = -1, ring = 0, ringSet = -1, page = 0, pageSet = -1, pageOf = -2, zoom = 0, swap = 0, swapT = 0, zoomT = 0, fadeT = 0, held = false, zoomKey = "", nearNow = false, firstFrame = true, snap = false;
    let pageEl: Element | null | undefined = null;

    const render = (now: number) => {
      const step = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      const box = section.current?.getBoundingClientRect();
      const scrolled = box ? -box.top / window.innerHeight : 0; // in screens

      // a header link (Skills, Process...) or a page load part-way down lands straight on the finished scene instead of replaying it
      snap = firstFrame || document.documentElement.dataset.jump === "1";
      firstFrame = false;
      if (snap && scrolled > 0.04) time = 1;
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
      // on phones the laptop rises to the middle of the screen as it arrives (0 to 1, eased)
      // (these two use the exact position in the video, not the whole frame number, so they glide instead of stepping)
      const at = clamp((time - 0.04) / 0.96) * (FRAMES - 1);
      const rise = clamp((at - 110) / 70), lift = rise * rise * rise * (rise * (rise * 6 - 15) + 10);
      if (lift !== lifted) { stage.current?.style.setProperty("--mid", lift.toFixed(3)); lifted = lift; }
      // The video crops the head at its top edge while the figure leans in. On a phone that edge would be in the middle
      // of the screen, so for those frames (0 to 1) the camera tilts up and the edge sits at the top of the screen.
      // Long, soft start and end so the picture drifts up instead of jumping.
      const lean = clamp(at / 50), back = clamp((170 - at) / 70);
      const tilt = lean * lean * lean * (lean * (lean * 6 - 15) + 10) * back * back * back * (back * (back * 6 - 15) + 10);
      if (tilt !== tilted) { stage.current?.style.setProperty("--cov", tilt.toFixed(3)); tilted = tilt; }

      const image = i === 0 ? still : frames[i];
      if (image !== drawn && image.complete && image.naturalWidth) {
        paint(canvas.current, image);
        drawn = image;
      }
      const which = time < 1 ? -1 : Math.max(0, Math.min(projects.length - 1, Math.floor((scrolled - 0.5) / 0.6)));
      if (which !== shown) { shown = which; ring = 0; ringSet = -1; setActive(which); }
      // how far through this project you have scrolled; the rings beside the laptop fill with it, eased
      const through = clamp((scrolled - 0.5 - Math.max(0, which) * 0.6) / 0.6);
      ring += (through - ring) * (1 - Math.exp(-step * 7));
      if (Math.abs(ring - ringSet) > 0.002) { rings.current?.style.setProperty("--q", ring.toFixed(3)); ringSet = ring; }
      // after the last project the laptop comes up to full screen, and the next section is on its screen
      const out = scrolled - 0.5 - 0.6 * projects.length;
      if ((out > -0.9) !== nearNow) { nearNow = out > -0.9; setNear(nearNow); }
      // the switch and the zoom play by themselves once you pass the last project (and run backwards when you scroll up), one after the other
      const going = which >= 0 && out > 0.02;
      // The animation runs on its own clock, never on scroll speed. If you scroll past the end before it has finished, the laptop
      // stays on screen (fixed) until its zoom is done, then fades away over the real page.
      const atEnd = which >= 0 && out >= OUTRO - 0.01;
      // far below (scrollbar drag, End key, a link that was not marked): nothing to hold, go straight to the final state
      if (snap || (going && out > OUTRO + 1.5)) { swapT = zoomT = going ? 1 : 0; if (out > OUTRO + 1.5) fadeT = 1; }
      else if (going) { if (swapT < 1) swapT = Math.min(1, swapT + step / SWITCH_SECONDS); else zoomT = Math.min(1, zoomT + step / ZOOM_SECONDS); }
      else if (zoomT > 0) zoomT = Math.max(0, zoomT - step / (ZOOM_SECONDS * 0.8));
      else swapT = Math.max(0, swapT - step / (SWITCH_SECONDS * 0.8));
      swap = smooth(swapT);
      zoom = smooth(zoomT);
      const handOver = atEnd && zoomT >= 1;
      fadeT = snap ? (handOver ? 1 : 0) : handOver ? Math.min(1, fadeT + step / 0.35) : Math.max(0, fadeT - step / 0.2);
      const st = stage.current, pin = st?.offsetParent as HTMLElement | null | undefined;
      if (st && pin) {
        // the laptop's copy of the next page is exactly the window now, and the real one starts under it: hand over
        const hold = atEnd && fadeT < 1 && out > OUTRO + 0.002; // scrolled on past the end while the laptop is still finishing: keep it where it is
        if (hold !== held) { held = hold; pin.style.position = hold ? "fixed" : ""; pin.style.inset = hold ? "0 auto auto 0" : ""; pin.style.width = hold ? "100%" : ""; }
        pin.style.visibility = fadeT >= 1 ? "hidden" : "";
        pin.style.opacity = fadeT > 0 && fadeT < 1 ? String(1 - smooth(fadeT)) : "";
        const key = `${swap}|${zoom}|${pin.clientWidth}|${pin.clientHeight}`;
        if (key !== zoomKey) {
          zoomKey = key;
          zoomStage(st, pin, zoom);
          // while it grows, keep it on its own layer so the move is only the graphics card scaling it (smooth); once it has settled, let the text sharpen
          st.style.willChange = zoom > 0.005 && zoom < 0.995 ? "transform, translate" : zoom >= 0.995 ? "auto" : "";
          section.current?.toggleAttribute("data-covered", swap > 0.995); // the next slide covers the project pages: stop painting them
          section.current?.style.setProperty("--zoom", zoom.toFixed(3));
          section.current?.style.setProperty("--sw", swap.toFixed(3));
        }
      }
      // a website on the laptop scrolls with you: a short rest at the top and at the bottom, eased in between
      const target = clamp((through - 0.08) / 0.84);
      if (which !== pageOf) { pageOf = which; page = target; pageSet = -1; pageEl = which >= 0 ? screen.current?.querySelectorAll("article")[which] : null; }
      page += (target - page) * (1 - Math.exp(-step * 6));
      if (Math.abs(page - pageSet) > 0.001) { (pageEl as HTMLElement | null | undefined)?.style.setProperty("--sc", page.toFixed(3)); pageSet = page; }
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
    <section id="work" ref={section} className={s.section} style={{ height: `${(1.5 + 0.6 * projects.length + OUTRO) * 100}vh` }}>
      <div className={s.pin}>
        <div ref={sky} className={s.sky} aria-hidden="true" />
        <div ref={hero} className={s.hero}>
          <h1 className="srOnly">{profile.name}, full-stack developer in Colombo, Sri Lanka</h1>
          <p data-drift className={s.giant} aria-hidden="true">
            {[...profile.firstName].map((letter, k) => <span key={k} style={{ "--i": k } as CSSProperties}>{letter}</span>)}
          </p>
          {/* first in the hero, so it is behind the figure and leaves with the rest of the first screen */}
          <div data-drift className={s.desk}>
            <Image src="/images/desk-sharp-fix.webp" alt="" width={1390} height={738} priority />
          </div>
          <p data-drift className={s.script}>{profile.tagline}</p>
          <Callouts />
          <DevCard />
          <p className={s.hint}>SCROLL INTO THE WORK <span>↓</span></p>
        </div>

        <div ref={stage} data-drift className={s.stage}>
          <canvas ref={canvas} width={1792} height={986} className={s.canvas} role="img" aria-label={`${profile.name} holding a laptop`} />
          <div ref={screen} className={s.screen}>
            {active >= 0 && <div className={s.line} />}
            {projects.map((project, i) => (
              <article key={project.title} className={`${s.theme} ${active === i ? s.on : ""}`} aria-hidden={active !== i}>
                <ProjectScreen name={project.screen} live={active === i} />
              </article>
            ))}
            {/* the next slide, on the laptop's screen: a light, static page. Sized so that at full screen it lines up with the real one below */}
            <div className={s.next} aria-hidden="true"><div className={s.nextPage}>{near && <NextSlide preview />}</div></div>
          </div>
        </div>

        {active >= 0 && <SidePanels active={active} rings={rings} />}

        {active >= 0 && (
          <div key={active} className={s.caption}>
            <small>0{active + 1} / 0{projects.length}</small>
            <h3>{projects[active].title}</h3>
            <p>{projects[active].text}</p>
            {liveLinks[projects[active].screen] && (
              <a className={s.visit} href={liveLinks[projects[active].screen]} target="_blank" rel="noopener noreferrer">
                Visit live site <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
