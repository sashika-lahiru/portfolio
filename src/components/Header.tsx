"use client";
import { useEffect, useRef, useState } from "react";
import s from "./Header.module.css";

const LINKS = ["skills", "process", "contact"];

/** Floating glass menu. The white pill slides to the section you are reading. */
export default function Header() {
  const menu = useRef<HTMLElement>(null);
  const [active, setActive] = useState(LINKS[0]);

  useEffect(() => {
    const update = () => {
      const passed = LINKS.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight / 2);
      setActive(passed.at(-1) ?? LINKS[0]);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const box = menu.current;
    if (!box) return;
    const place = () => {
      const link = box.querySelector<HTMLElement>(`[href="#${active}"]`);
      if (!link) return;
      box.style.setProperty("--left", `${link.offsetLeft}px`);
      box.style.setProperty("--width", `${link.offsetWidth}px`);
    };
    place();
    const watch = new ResizeObserver(place); // the web font changes the link widths when it arrives
    watch.observe(box);
    return () => watch.disconnect();
  }, [active]);

  return (
    <header className={s.header}>
      <a href="#work" className={s.mono} aria-label="Back to top">SL.</a>
      <nav ref={menu} className={s.menu}>
        <span className={s.thumb} aria-hidden="true" />
        {LINKS.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
            {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
      <a href="#contact" className={s.talk}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
    </header>
  );
}
