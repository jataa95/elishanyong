"use client";

import { useEffect, useRef } from "react";

/** Silent studio footage: plays only while on screen. Reduced motion keeps the still frame. */
export function Film({ name, label, w, h, className = "", eager = false }: { name: string; label: string; w: number; h: number; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`film ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <video ref={ref} muted loop playsInline preload={eager ? "auto" : "none"} poster={`/film/${name}.jpg`} src={`/film/${name}.mp4`} aria-label={label} />
    </div>
  );
}
