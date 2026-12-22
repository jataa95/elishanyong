"use client";

import { useEffect, useRef } from "react";

/** A sentence that lights up word by word as it is scrolled through. */
export function Lit({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.children) as HTMLElement[];
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = (innerHeight * 0.88 - r.top) / (r.height + innerHeight * 0.32);
      words.forEach((w, i) => {
        const o = Math.min(1, Math.max(0, p * (words.length + 5) - i) / 5);
        w.style.opacity = String(0.2 + 0.8 * o);
      });
    };
    const queue = () => { raf ||= requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);
  return (
    <p ref={ref} className="lit">
      {text.split(" ").map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}
