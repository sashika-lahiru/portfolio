"use client";
import { useEffect, useRef } from "react";

/** Dots that fly together to spell a name. */
export default function ParticleName({ text, active }: { text: string; active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d", { willReadFrequently: true });
    if (!active || !canvas || !g) return;
    const { width, height } = canvas;
    g.clearRect(0, 0, width, height);
    g.font = "900 170px Arial Black, sans-serif";
    g.textAlign = "center";
    g.fillStyle = "#fff";
    g.fillText(text, width / 2, height * 0.45, width * 0.9);
    const data = g.getImageData(0, 0, width, height).data;
    const dots: { x: number; y: number; tx: number; ty: number }[] = [];
    for (let y = 0; y < height; y += 7)
      for (let x = 0; x < width; x += 7)
        if (data[(y * width + x) * 4 + 3] > 128)
          dots.push({ x: Math.random() * width, y: Math.random() * height, tx: x, ty: y });
    let raf = 0;
    const draw = () => {
      g.clearRect(0, 0, width, height);
      let far = 0;
      for (const dot of dots) {
        dot.x += (dot.tx - dot.x) * 0.06;
        dot.y += (dot.ty - dot.y) * 0.06;
        far = Math.max(far, Math.abs(dot.tx - dot.x) + Math.abs(dot.ty - dot.y));
        g.fillRect(dot.x, dot.y, 4, 4);
      }
      if (far > 0.4) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [active, text]);

  return <canvas ref={ref} width={1000} height={625} aria-hidden="true" />;
}
