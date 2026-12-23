"use client";
import { MouseEvent, useEffect, useRef, useState } from "react";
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

  // Skills sits after the whole laptop scene: go straight there (a smooth scroll would play the scene and land half way through its zoom)
  const markJump = () => {
    // tells the laptop scene this is a link, not hand scrolling: it goes straight to its final state instead of playing
    const root = document.documentElement;
    root.dataset.jump = "1";
    setTimeout(() => delete root.dataset.jump, 1600);
  };
  const jumpToSkills = (e: MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById("skills");
    if (!el) return;
    markJump();
    e.preventDefault();
    const root = document.documentElement;
    root.style.scrollBehavior = "auto";
    el.scrollIntoView();
    root.style.scrollBehavior = "";
    history.replaceState(null, "", "#skills");
  };

  return (
    <header className={s.header}>
      <a href="#work" className={s.mono} aria-label="Back to top" onClick={markJump}>SL.</a>
      <nav ref={menu} className={s.menu}>
        <span className={s.thumb} aria-hidden="true" />
        {LINKS.map((id) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined} onClick={id === "skills" ? jumpToSkills : markJump}>
            {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>
      <a href="#talk" className={s.talk} onClick={markJump}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
    </header>
  );
}
