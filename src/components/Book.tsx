"use client";
import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { achievements, bookSpreads, education, type BookPage } from "@/data/portfolio";
import { clamp, loadFrames, useScrollProgress } from "@/lib/motion";
import s from "./Book.module.css";

const FRAMES = 276;
const TRIGGER = 0.03; // how far into the section you scroll before the move starts
const PLAY_SECONDS = 5.5; // the whole move, start to the open book (make smaller for faster)
const REWIND_SECONDS = 1; // going back past the start
const BACK_SECONDS = 0.8; // going back by scrolling up: how quickly the picture follows
const smooth = (x: number) => x * x * (3 - 2 * x);
// The book: the first spread is the real one (education, achievements); the others turn in after it.
const SPREADS: { left: BookPage; right: BookPage }[] = [
  { left: { label: "EDUCATION", items: education }, right: { label: "ACHIEVEMENTS", items: achievements } },
  ...bookSpreads,
];
const FLIPS = SPREADS.length - 1;

// Where the laptop's black screen is in the video (frames 0, 6, 12 ... 150, in the video's 1280 x 704 pixels): left, top and right edge.
// The screen is 1.57 times as wide as tall. After frame 150 the laptop has left the picture.
const SL = [20, 41, 69, 103, 142, 182, 218, 252, 283, 312, 336, 359, 378, 395, 410, 422, 431, 438, 442, 444, 438, 392, 300, 160, -41, -266];
const ST = [7, 16, 28, 45, 63, 82, 100, 117, 133, 148, 162, 173, 183, 192, 199, 205, 210, 213, 214, 215, 214, 213, 211, 209, 207, 205];
const SR = [1247, 1226, 1197, 1161, 1124, 1085, 1049, 1015, 983, 953, 929, 906, 887, 869, 854, 841, 831, 824, 819, 817, 811, 765, 673, 533, 332, 107];
const SCREEN_END = 150, SCREEN_W = 1200, SCREEN_H = 764; // the text on the screen is laid out 1200 x 764 and then scaled onto it
const along = (list: number[], frame: number) => { const x = Math.min(SCREEN_END, frame) / 6, i = Math.min(list.length - 2, Math.floor(x)); return list[i] + (list[i + 1] - list[i]) * (x - i); };

/** The achievements as a short list (on the laptop screen, and on phones above the desk). */
function Achievements() {
  return (
    <>
      <p>ACHIEVEMENTS</p>
      <ol>
        {achievements.map((item) => (
          <li key={item.title}><b>{item.when}</b><span><strong>{item.title}</strong><small>{item.text}</small></span></li>
        ))}
      </ol>
    </>
  );
}
const FLIP_START = 0.3, FLIP_END = 0.93; // the part of the scroll in which the pages turn
const FLIP_SECONDS = 0.9; // one page turn

/** One page of the book: a script heading and a list. */
function Leaf({ page, offset = 0 }: { page: BookPage; offset?: number }) {
  return (
    <div className={s.leaf}>
      <p className={s.label}>{page.label}</p>
      {page.photos && (
        <div className={s.photos}>
          {page.photos.map((photo, i) => (
            <figure key={photo.src} className={s.photo} style={{ "--tilt": `${i % 2 ? 1.4 : -1.2}deg` } as React.CSSProperties}>
              <Image src={photo.src} width={photo.w} height={photo.h} alt={photo.alt} loading="eager" sizes="40vw" />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
      <ol>
        {page.items.map((item, i) => (
          <li key={item.title} style={{ "--i": i + offset } as React.CSSProperties}>
            <b>{item.when}</b>
            <span><strong>{item.title}</strong><small>{item.text}</small></span>
          </li>
        ))}
      </ol>
    </div>
  );
}
// On a phone the picture is cropped to a tall strip. This is where the action is in it (0 = left edge, 1 = right edge), every 4th frame,
// so the strip follows the laptop and then the book.
const FOCUS = [0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.499, 0.497, 0.493, 0.489, 0.483, 0.478, 0.472, 0.467, 0.461, 0.456, 0.45, 0.444, 0.439, 0.433, 0.428, 0.422, 0.417, 0.413, 0.411, 0.413, 0.422, 0.435, 0.45, 0.467, 0.484, 0.502, 0.521, 0.54, 0.56, 0.579, 0.595, 0.606, 0.611, 0.612, 0.61, 0.606, 0.602, 0.597, 0.591, 0.583, 0.575, 0.567, 0.559, 0.552, 0.546, 0.54, 0.535, 0.53, 0.526, 0.522, 0.518, 0.516, 0.513, 0.511, 0.509, 0.506, 0.504, 0.502, 0.501];
const focusAt = (frame: number) => { const x = frame / 4, i = Math.min(FOCUS.length - 2, Math.floor(x)); return FOCUS[i] + (FOCUS[i + 1] - FOCUS[i]) * (x - i); };

/** After the laptop: the camera pulls back from its screen, crosses the desk and comes down onto an open book. The pages hold the story. */
export default function Book() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const target = useRef(0);
  const pagesL = useRef<(HTMLDivElement | null)[]>([]);
  const pagesR = useRef<(HTMLDivElement | null)[]>([]);
  const sheets = useRef<(HTMLDivElement | null)[]>([]);
  const screenText = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  useScrollProgress(section, useCallback((p: number) => { target.current = p; }, []));

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const portrait = window.matchMedia("(max-width: 700px), (max-aspect-ratio: 1/1)");
    let frames: HTMLImageElement[] | null = null, near = false, raf = 0, last = performance.now();
    let video = 0, lastP = 0, up = false, idx = 0, turn = 0, drawn = -1, mixed = -1, hintSet = "", screenSet = "", goneSet = "", introSet = "", pageSet = "", closeSet = "", openSet = "";
    // the frames are only fetched when the section is a couple of screens away
    const watcher = new IntersectionObserver(([entry]) => {
      near = entry.isIntersecting;
      if (near && !frames) frames = loadFrames("book", FRAMES, "webp");
    }, { rootMargin: "250% 0px" });
    watcher.observe(el);

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      const step = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      if (!near) return;
      // Like the laptop at the top of the page, the move plays by itself once you reach it, quickly, and does not follow the scroll distance.
      // Scrolling back up rewinds it. Scrolling on ahead can only make it catch up faster, never leave it behind.
      const p = target.current;
      if (p < lastP - 0.003) up = true; else if (p > lastP + 0.003) up = false; // which way the person is scrolling
      lastP = p;
      const going = p > TRIGGER;
      const ceiling = clamp(p / FLIP_START);
      if (up && video > ceiling) {
        // scrolling back up: the picture runs backwards with the scroll, and is back at the laptop by the time the section leaves
        video = Math.max(ceiling, video - step / BACK_SECONDS);
      } else if (up) {
        // already back far enough: wait for the scroll
      } else if (going) video = Math.min(1, video + step / PLAY_SECONDS);
      else video = Math.max(0, video - step / REWIND_SECONDS);
      const ahead = going ? clamp((target.current - TRIGGER) / 0.85) : 0;
      if (video < ahead) video = Math.min(ahead, video + step / 1.2);

      // the picture is 276 frames; between two of them the next one is faded in, so it glides instead of stepping
      const pos = video * (FRAMES - 1);
      const frame = Math.floor(pos), mix = Math.round((pos - frame) * 8) / 8;
      if (frames && (frame !== drawn || mix !== mixed)) {
        const ready = (k: number) => frames![k].complete && frames![k].naturalWidth > 0;
        let k = frame; // a frame that has not loaded yet shows the nearest loaded one, earlier first, then later
        while (k > 0 && !ready(k)) k--;
        if (!ready(k)) { k = frame; while (k < FRAMES - 1 && !ready(k)) k++; }
        if (ready(k)) {
          const ctx = canvas.current?.getContext("2d");
          if (ctx && canvas.current) {
            ctx.globalAlpha = 1;
            ctx.drawImage(frames[k], 0, 0, canvas.current.width, canvas.current.height);
            const next = Math.min(FRAMES - 1, frame + 1);
            if (k === frame && mix > 0 && next !== frame && ready(next)) {
              ctx.globalAlpha = mix;
              ctx.drawImage(frames[next], 0, 0, canvas.current.width, canvas.current.height);
              ctx.globalAlpha = 1;
            }
          }
          if (k === frame) { drawn = frame; mixed = mix; }
        }
      }
      // at the start the picture is a little too big, so the laptop screen reaches every edge of the window (no bezel); it settles as the camera pulls back
      const open = (1 - smooth(clamp(video / 0.2))).toFixed(3);
      if (open !== openSet) { el.style.setProperty("--open", open); openSet = open; }
      // the last part moves in a little closer, so the two pages fill the screen
      const close = smooth(clamp((video - 0.65) / 0.35)).toFixed(3);
      if (close !== closeSet) { el.style.setProperty("--close", close); closeSet = close; }
      if (portrait.matches && canvas.current) {
        const box = canvas.current, shown = box.clientHeight * (box.width / box.height); // the width the picture has when it fills the height
        const at = clamp((focusAt(pos) * shown - box.clientWidth / 2) / Math.max(1, shown - box.clientWidth));
        box.style.objectPosition = `${(at * 100).toFixed(1)}% 50%`;
      } else if (canvas.current?.style.objectPosition) canvas.current.style.objectPosition = "";
      // the text on the laptop's screen follows the screen through the video: the same place, size and fade as the laptop itself
      const text = screenText.current, box0 = canvas.current;
      if (text && box0) {
        let state = "off";
        if (!portrait.matches && pos < SCREEN_END + 8) {
          const cw = box0.clientWidth, ch = box0.clientHeight, cs = Math.max(cw / 1280, ch / 720);
          const ox = (cw - 1280 * cs) / 2, oy = (ch - 720 * cs) / 2; // object-fit: cover, centred
          const grow = (1 + (1 - smooth(clamp(video / 0.2))) * 0.16) * (1 + smooth(clamp((video - 0.65) / 0.35)) * 0.14); // the picture's own scale (CSS), around 50% 52%
          const l = along(SL, pos), t = along(ST, pos), r = along(SR, pos);
          const x = cw / 2 + grow * (ox + l * cs - cw / 2), y = ch * 0.52 + grow * (oy + t * (720 / 704) * cs - ch * 0.52);
          const k = (grow * cs * (r - l)) / SCREEN_W;
          const fade = clamp((SCREEN_END + 4 - pos) / 12);
          state = `${x.toFixed(1)}|${y.toFixed(1)}|${k.toFixed(4)}|${fade.toFixed(2)}`;
          if (state !== screenSet) {
            text.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${k.toFixed(4)})`;
            text.style.opacity = fade.toFixed(2);
            text.style.visibility = "visible";
          }
        } else if (screenSet !== "off") text.style.visibility = "hidden";
        screenSet = state;
      }
      // turning the pages: each step of scroll turns one page, in its own time, so a page is never left half turned
      const tf = clamp((p - FLIP_START) / (FLIP_END - FLIP_START)) * FLIPS;
      if (video >= 0.98) while (idx < FLIPS && tf > idx + 0.15) idx++;
      while (idx > 0 && tf < idx - 0.95) idx--;
      const move = step / FLIP_SECONDS;
      turn += Math.max(-move, Math.min(move, idx - turn));
      const n = SPREADS.length, phone = portrait.matches;
      const into = (j: number) => (j <= 0 ? 1 : j >= n ? 0 : clamp((turn - (j - 0.04)) / 0.04)); // page j has landed on the left
      const began = (j: number) => clamp((turn - j) / 0.03); // page j has started to lift
      for (let j = 0; j < n; j++) {
        const l = phone ? clamp(1 - Math.abs(turn - j) * 2.2) : into(j) * (1 - into(j + 1));
        const r = phone ? l : (j === 0 ? 1 : began(j - 1)) * (j === n - 1 ? 1 : 1 - began(j));
        const a = pagesL.current[j], b = pagesR.current[j];
        if (a && a.dataset.o !== l.toFixed(3)) { a.dataset.o = l.toFixed(3); a.style.opacity = l.toFixed(3); }
        if (b && b.dataset.o !== r.toFixed(3)) { b.dataset.o = r.toFixed(3); b.style.opacity = r.toFixed(3); }
      }
      for (let i = 0; i < FLIPS; i++) {
        const sheet = sheets.current[i];
        if (!sheet) continue;
        const f = turn - i, on = f > 0.0005 && f < 0.9995 && !phone && video > 0.9;
        const state = on ? f.toFixed(4) : "off";
        if (sheet.dataset.o === state) continue;
        sheet.dataset.o = state;
        sheet.style.visibility = on ? "visible" : "hidden";
        if (on) {
          sheet.style.transform = `rotateY(${(-180 * smooth(clamp(f))).toFixed(2)}deg)`;
          sheet.style.setProperty("--paper", (clamp(f / 0.03) * clamp((1 - f) / 0.03) * smooth(clamp((video - 0.9) / 0.1))).toFixed(3)); // no paper over the desk while the picture rewinds
          sheet.style.setProperty("--shade", (Math.sin(Math.PI * clamp(f)) * 0.5).toFixed(3));
        }
      }
      for (let j = 0; j < n; j++) { const d = dots.current[j]; if (d) d.style.opacity = (0.25 + 0.75 * clamp(1 - Math.abs(turn - j))).toFixed(2); }
      const hint = (smooth(clamp((video - 0.9) / 0.1)) * (1 - clamp(turn * 5))).toFixed(2);
      if (hint !== hintSet) { el.style.setProperty("--hint", hint); hintSet = hint; }
      const intro = (1 - smooth(clamp(video / 0.08))).toFixed(3);
      const gone = smooth(clamp((video - 0.4) / 0.12)).toFixed(3); // phones: the achievements stay until the laptop has left the picture
      const page = smooth(clamp((video - 0.9) / 0.1)).toFixed(3);
      if (intro !== introSet) { el.style.setProperty("--intro", intro); introSet = intro; }
      if (gone !== goneSet) { el.style.setProperty("--gone", gone); goneSet = gone; }
      if (page !== pageSet) { el.style.setProperty("--page", page); pageSet = page; }
    };
    raf = requestAnimationFrame(render);
    return () => { cancelAnimationFrame(raf); watcher.disconnect(); };
  }, []);

  return (
    <section id="story" ref={section} className={s.section}>
      <div className={s.pin}>
        <canvas ref={canvas} width={1280} height={720} className={s.canvas} role="img" aria-label="A laptop on a white desk, then an open book" />

        <div ref={screenText} className={s.screenText} style={{ width: SCREEN_W, height: SCREEN_H }}>
          <div className={s.achievements}><Achievements /></div>
          <div className={s.screenHead}>
            <p className="kicker">THE STORY</p>
            <h2>Before the keys,<br />there were <span className="outline">books</span>.</h2>
          </div>
        </div>

        <div className={s.intro}>
          <p className="kicker">THE STORY</p>
          <h2>Before the keys,<br />there were <span className="outline">books</span>.</h2>
        </div>

        <div className={s.phoneAchievements}><Achievements /></div>

        <div className={s.spread}>
          {SPREADS.map((sp, j) => (
            <div key={`l${j}`} ref={(node) => { pagesL.current[j] = node; }} className={s.pageL} style={{ opacity: j === 0 ? 1 : 0 }}><Leaf page={sp.left} /></div>
          ))}
          {SPREADS.map((sp, j) => (
            <div key={`r${j}`} ref={(node) => { pagesR.current[j] = node; }} className={s.pageR} style={{ opacity: j === 0 ? 1 : 0 }}><Leaf page={sp.right} offset={j === 0 ? education.length : 0} /></div>
          ))}
          {SPREADS.slice(0, FLIPS).map((sp, i) => (
            <div key={`s${i}`} ref={(node) => { sheets.current[i] = node; }} className={s.sheet} aria-hidden="true">
              <div className={`${s.face} ${s.front}`}><div className={s.inner}><Leaf page={sp.right} offset={i === 0 ? education.length : 0} /></div></div>
              <div className={`${s.face} ${s.back}`}><div className={s.inner}><Leaf page={SPREADS[i + 1].left} /></div></div>
            </div>
          ))}
          <p className={s.hint}>Keep scrolling to turn the page</p>
          <div className={s.dots} aria-hidden="true">
            {SPREADS.map((_, j) => <span key={j} ref={(node) => { dots.current[j] = node; }} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
