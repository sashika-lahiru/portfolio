"use client";
import { RefObject, useEffect, useRef } from "react";

export const clamp = (v: number) => Math.max(0, Math.min(1, v));

/** Calls `onProgress` with 0..1 while a tall section scrolls past the screen. */
export function useScrollProgress(ref: RefObject<HTMLElement | null>, onProgress: (p: number) => void) {
  const callback = useRef(onProgress);
  useEffect(() => {
    callback.current = onProgress;
  });
  useEffect(() => {
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const box = el.getBoundingClientRect();
      callback.current(clamp(-box.top / Math.max(1, box.height - window.innerHeight)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ref]);
}

export function loadFrames(folder: string, count: number, type: string) {
  return Array.from({ length: count }, (_, i) => {
    const image = new Image();
    image.src = `/frames/${folder}/${i}.${type}`;
    return image;
  });
}

export function paint(canvas: HTMLCanvasElement | null, image: HTMLImageElement | undefined) {
  if (!canvas || !image) return;
  const draw = () => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  };
  if (image.complete && image.naturalWidth) draw();
  else image.onload = draw;
}
