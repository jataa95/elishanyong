"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Inertial scrolling for mouse users. Pauses while a painting is open. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({ duration: 1.1, anchors: true, autoRaf: true });
    const html = document.documentElement;
    const mo = new MutationObserver(() => (html.classList.contains("viewing") ? lenis.stop() : lenis.start()));
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => {
      mo.disconnect();
      lenis.destroy();
    };
  }, []);
  return null;
}
