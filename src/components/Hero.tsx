"use client";

import { useEffect, useRef } from "react";
import { getWork, site, spec } from "@/content/site";
import { Film } from "./Film";
import { WorkButton } from "./Viewer";

/** The artist at work on Yellow Ambitions in a dark room. The visitor carries the light. */
export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const work = getWork("yellow");

  useEffect(() => {
    const el = stage.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Positions are percentages of the painting. Begin on the yellow cushion.
    let x = 40, y = 82, raf = 0, last = -1e9;
    let target: [number, number] | null = null;
    const start = performance.now();

    const tick = (now: number) => {
      if (target && now - last > 5000) target = null;
      const t = (now - start) / 1000;
      const [tx, ty] = target ?? (t < 1.6 ? [40, 82] : [55 + Math.sin(t * 0.35) * 13, 34 + Math.sin(t * 0.52) * 12]);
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

  return (
    <section className="hero" id="top" data-tone="hero">
      <div className="hero__stage" ref={stage}>
        <Film name="hero" w={720} h={958} label="The artist painting the face in Yellow Ambitions" eager />
      </div>
      <div className="hero__text">
        <h1>
          <span>Elisha</span> <span>Nyong</span>
        </h1>
        <p className="hero__line">Black figuration in baroque light. Paintings and drawings from {site.place}.</p>
      </div>
      <p className="hero__label">
        <WorkButton id="yellow" className="link"><em>{work.title}</em></WorkButton>
        <span>{spec(work)}</span>
      </p>
    </section>
  );
}
