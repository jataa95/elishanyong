"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { getWork, site, spec } from "@/content/site";
import { WorkButton } from "./Viewer";

/** The Last Refuge in a dark room. The visitor carries the light. */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const work = getWork("refuge");
  const view = work.views[0];

  useEffect(() => {
    const el = stage.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Positions are percentages of the painting. Begin at the candle.
    let x = 15, y = 40, raf = 0, last = -1e9;
    let target: [number, number] | null = null;
    const start = performance.now();

    const tick = (now: number) => {
      if (target && now - last > 5000) target = null;
      const t = (now - start) / 1000;
      const [tx, ty] = target ?? (t < 1.6 ? [15, 40] : [57 + Math.sin(t * 0.35) * 13, 31 + Math.sin(t * 0.52) * 9]);
      const ease = target ? 0.09 : 0.022;
      x += (tx - x) * ease;
      y += (ty - y) * ease;
      el.style.setProperty("--x", `${x.toFixed(2)}%`);
      el.style.setProperty("--y", `${y.toFixed(2)}%`);
      raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      target = [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
      last = performance.now();
    };
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(hero);
    hero.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
    };
  }, []);

  const img = { src: view.src, width: view.w, height: view.h, sizes: "(max-width: 820px) 100vw, 56vw", quality: 85 } as const;
  return (
    <section className="hero" id="top" data-tone="hero">
      <div className="hero__stage" ref={stage}>
        <Image {...img} alt={view.alt} className="hero__dim" preload />
        <Image {...img} alt="" className="hero__lit" loading="eager" />
      </div>
      <div className="hero__text">
        <h1>
          <span>Elisha</span> <span>Nyong</span>
        </h1>
        <p className="hero__line">Black figuration in baroque light. Paintings and drawings from {site.place}.</p>
      </div>
      <p className="hero__label">
        <WorkButton id="refuge" className="link"><em>{work.title}</em></WorkButton>
        <span>{spec(work)}</span>
      </p>
    </section>
  );
}
