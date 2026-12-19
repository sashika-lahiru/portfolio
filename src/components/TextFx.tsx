"use client";
import { useEffect } from "react";

/** Marks each [data-fx] element with data-in the first time it scrolls into view; the CSS does the moving. */
export default function TextFx() {
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          watcher.unobserve(entry.target);
        }
      },
      { threshold: 0.25 },
    );
    // text is only hidden once we know it can be shown again
    document.documentElement.classList.add("fx");
    for (const element of document.querySelectorAll("[data-fx]")) watcher.observe(element);
    return () => {
      watcher.disconnect();
      document.documentElement.classList.remove("fx");
    };
  }, []);
  return null;
}
