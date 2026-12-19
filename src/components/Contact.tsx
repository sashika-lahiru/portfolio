"use client";
import Words from "./Words";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { profile, tags } from "@/data/portfolio";
import s from "./Contact.module.css";

type Body = { x: number; y: number; vx: number; vy: number; tilt: number; drag: boolean; lastX: number; lastY: number; moved: number };

/** Tags fall, pile up, and can be thrown around or picked. */
export default function Contact() {
  const section = useRef<HTMLElement>(null);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const bodies = useRef<Body[]>([]);
  const [picked, setPicked] = useState<string[]>([]);

  useEffect(() => {
    const box = section.current;
    if (!box) return;
    bodies.current = tags.map((_, i) => ({
      x: 40 + ((i * 137) % Math.max(200, window.innerWidth - 220)), y: -80 - i * 60,
      vx: ((i % 3) - 1) * 1.5, vy: 0, tilt: ((i * 23) % 30) - 15, drag: false, lastX: 0, lastY: 0, moved: 0,
    }));
    let raf = 0, last = 0;
    const step = (now = performance.now()) => {
      const f = last ? Math.min(2, (now - last) * 0.06) : 1; // 1 = one 60 Hz frame
      last = now;
      const width = box.clientWidth, floor = (box.querySelector("footer")?.offsetTop ?? box.clientHeight - 100) - 10;
      const list = bodies.current.map((body, i) => ({ body, el: pills.current[i]! }));
      for (const { body, el } of list) {
        if (!body.drag) { body.vy += 0.5 * f; body.x += body.vx * f; body.y += body.vy * f; }
        const w = el.offsetWidth, h = el.offsetHeight;
        if (body.y > floor - h) { body.y = floor - h; body.vy = body.vy > 1.5 ? body.vy * -0.35 : 0; body.vx *= 0.9; }
        if (body.x < 0 || body.x > width - w) { body.x = Math.max(0, Math.min(width - w, body.x)); body.vx *= -0.6; }
      }
      for (let i = 0; i < list.length; i++)
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i], b = list[j];
          const ox = (a.el.offsetWidth + b.el.offsetWidth) / 2 - Math.abs(a.body.x + a.el.offsetWidth / 2 - (b.body.x + b.el.offsetWidth / 2));
          const oy = a.el.offsetHeight - Math.abs(a.body.y - b.body.y);
          if (ox <= 0 || oy <= 0) continue;
          if (ox < oy) {
            const side = a.body.x < b.body.x ? 1 : -1;
            a.body.x -= (side * ox) / 2; b.body.x += (side * ox) / 2; a.body.vx *= 0.7; b.body.vx *= 0.7;
          } else {
            const side = a.body.y < b.body.y ? 1 : -1;
            a.body.y -= (side * oy) / 2; b.body.y += (side * oy) / 2; a.body.vy *= 0.5; b.body.vy *= 0.5;
          }
        }
      for (const { body, el } of list) el.style.transform = `translate(${body.x}px, ${body.y}px) rotate(${body.tilt}deg)`;
      raf = requestAnimationFrame(step);
    };
    const watcher = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) step();
    }, { threshold: 0.2 });
    watcher.observe(box);
    return () => { watcher.disconnect(); cancelAnimationFrame(raf); };
  }, []);

  const grab = (i: number) => (e: PointerEvent<HTMLButtonElement>) => {
    Object.assign(bodies.current[i], { drag: true, moved: 0, lastX: e.clientX, lastY: e.clientY });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const drag = (i: number) => (e: PointerEvent) => {
    const body = bodies.current[i];
    if (!body?.drag) return;
    body.vx = e.clientX - body.lastX; body.vy = e.clientY - body.lastY;
    body.x += body.vx; body.y += body.vy; body.moved += Math.abs(body.vx) + Math.abs(body.vy);
    body.lastX = e.clientX; body.lastY = e.clientY;
  };
  const drop = (i: number) => () => { bodies.current[i].drag = false; };
  const toggle = (tag: string, i: number) => () => {
    if (bodies.current[i].moved > 6) return;
    setPicked((list) => (list.includes(tag) ? list.filter((t) => t !== tag) : [...list, tag]));
  };

  const subject = picked.length ? `?subject=${encodeURIComponent(`Project: ${picked.join(", ")}`)}` : "";
  return (
    <section id="contact" ref={section} className={s.contact}>
      <p className="kicker" data-fx="up">START A PROJECT</p>
      <h2 data-fx="words"><Words text="Got a project?" /><br /><span className="outline"><Words text="Let's talk." from={3} /></span></h2>
      {tags.map((tag, i) => (
        <button key={tag} type="button" ref={(el) => { pills.current[i] = el; }} aria-pressed={picked.includes(tag)}
          className={`${s.pill} ${picked.includes(tag) ? s.picked : ""}`}
          onPointerDown={grab(i)} onPointerMove={drag(i)} onPointerUp={drop(i)} onPointerCancel={drop(i)} onClick={toggle(tag, i)}>
          {tag}
        </button>
      ))}
      <footer className={s.footer} data-fx="up">
        <a className={s.send} href={`mailto:${profile.email}${subject}`}>Send a message →</a>
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <span>Tap the tags you need, or throw them around.</span>
      </footer>
    </section>
  );
}
