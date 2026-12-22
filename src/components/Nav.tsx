"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { sections, site } from "@/content/site";
import { Signature } from "./Signature";

const links = [...sections, { id: "enquire", label: "Enquire" }];

export function Nav() {
  const [room, setRoom] = useState({ tone: "hero", id: "top" });
  const [away, setAway] = useState(false);
  const menu = useRef<HTMLDivElement>(null);

  // Take on the colour of whichever room is currently under the bar.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) setRoom({ tone: el.dataset.tone ?? "night", id: el.id });
      }),
      { rootMargin: "-36px 0px -95% 0px" },
    );
    document.querySelectorAll("[data-tone]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Step aside while scrolling down, return on the way up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 8) return;
      setAway(scrollY > last && scrollY > innerHeight * 0.5);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  const link = (l: (typeof links)[number]) => (
    <a key={l.id} href={`#${l.id}`} aria-current={room.id === l.id ? "true" : undefined}>{l.label}</a>
  );

  return (
    <>
      <header className={`nav nav--${room.tone}`} data-away={away ? "" : undefined}>
        <nav className="nav__side" aria-label="Works">
          {links.slice(0, 3).map(link)}
          <span className="stroke stroke--l" />
        </nav>
        <a href="#top" className="nav__mark" aria-label={`${site.name}, back to top`}>
          <Signature />
        </a>
        <nav className="nav__side" aria-label="More">
          <span className="stroke stroke--r" />
          {links.slice(3).map(link)}
          <button className="nav__toggle" popoverTarget="menu">Menu</button>
        </nav>
      </header>
      <div id="menu" popover="auto" ref={menu} className="menu">
        <Image src="/works/last-refuge-still-life.webp" alt="" width={1900} height={2489} sizes="100vw" />
        <div className="menu__top">
          <span className="stroke" />
          <button popoverTarget="menu" popoverTargetAction="hide">Close</button>
        </div>
        <nav aria-label="Menu">
          {links.map((l, i) => (
            <a key={l.id} href={`#${l.id}`} style={{ "--i": i } as CSSProperties} onClick={() => menu.current?.hidePopover()}>{l.label}</a>
          ))}
        </nav>
        <p className="menu__foot">
          <a href={site.instagram} target="_blank" rel="noreferrer">{site.handle}</a>
          <span>{site.place}</span>
        </p>
      </div>
    </>
  );
}
