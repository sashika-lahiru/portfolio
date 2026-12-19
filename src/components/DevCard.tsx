"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { card } from "@/data/portfolio";
import s from "./Showcase.module.css";

const START = 1.8; // seconds to wait for the page loader

// A damped spring: the value chases its target and settles softly.
function spring(value: number, stiffness: number, damping: number) {
  return {
    value,
    speed: 0,
    target: 0,
    step(dt: number) {
      this.speed += ((this.target - this.value) * stiffness - this.speed * damping) * dt;
      this.value += this.speed * dt;
    },
  };
}

/** The lanyard card: drops in, sways, tilts toward the pointer and swings when brushed. */
export default function DevCard() {
  const root = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, inner = body.current, paper = face.current;
    if (!el || !inner || !paper) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const drop = spring(-120, 60, 11); // vh above its resting place
    const swing = spring(8, 14, 2.2); // degrees, hanging from the top of the strap
    const tiltX = spring(0, 110, 15);
    const tiltY = spring(0, 110, 15);
    const lift = spring(0, 110, 15); // 0 resting, 1 under the pointer

    let lastX: number | null = null;
    const rest = () => {
      tiltX.target = tiltY.target = lift.target = 0;
      lastX = null;
    };
    const move = (e: PointerEvent) => {
      const box = paper.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = (e.clientY - box.top) / box.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return rest();
      tiltY.target = (x - 0.5) * 26;
      tiltX.target = (0.5 - y) * 16;
      lift.target = 1;
      inner.style.setProperty("--gx", `${x * 100}%`);
      inner.style.setProperty("--gy", `${y * 100}%`);
      // brushing across the card pushes it
      if (lastX !== null) swing.speed -= Math.max(-30, Math.min(30, e.clientX - lastX)) * 0.12;
      lastX = e.clientX;
    };

    let frame = 0, began = 0, last = 0, lit = "";
    const section = el.closest("section");
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      began ||= now;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const t = (now - began) / 1000 - START;
      if (t < 0 || (section && section.getBoundingClientRect().bottom < 0)) return; // resting when scrolled past

      swing.target = Math.sin(t * 1.2) * 1.3;
      for (const value of [drop, swing, tiltX, tiltY, lift]) value.step(dt);

      const idle = Math.sin(t * 0.8) * 6 * (1 - lift.value); // slow turn while nobody touches it
      el.style.transform = `translateY(${drop.value}vh)`;
      el.style.rotate = `${swing.value}deg`;
      inner.style.transform = `perspective(900px) rotateX(${tiltX.value}deg) rotateY(${tiltY.value + idle}deg) scale(${1 + lift.value * 0.05})`;
      const glow = Math.max(0, Math.min(1, lift.value)).toFixed(2);
      if (glow !== lit) inner.style.setProperty("--lift", (lit = glow));
    };

    frame = requestAnimationFrame(loop);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, []);

  return (
    <div ref={root} data-drift className={s.card}>
      <div ref={body} className={s.cardBody}>
        <Image src="/images/card-lanyard.webp" alt="" width={442} height={1633} priority />
        <p className={s.strap} aria-hidden="true">{card.strap}</p>
        <div ref={face} className={s.cardFace}>
          <p className={s.cardTitle}>{card.title}<span>{card.year}</span></p>
          <Image className={s.cardPhoto} src="/images/card-portrait.webp" alt="" width={600} height={600} />
          <dl>
            {card.rows.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <i />
          <span className={s.glare} />
        </div>
      </div>
    </div>
  );
}
