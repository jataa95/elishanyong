"use client";

import { useEffect, useRef, useState } from "react";

/** Silent studio footage: plays only while on screen, and can be paused. */
export function Film({ name, label, w, h, className = "", eager = false }: { name: string; label: string; w: number; h: number; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    held.current = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !held.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={`film ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <video ref={ref} muted loop playsInline preload={eager ? "auto" : "none"} poster={`/film/${name}.jpg`} src={`/film/${name}.mp4`} aria-label={label}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} film: ${label}`}>
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">{playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5 13 8l-9 5.5z" />}</svg>
      </button>
    </div>
  );
}
