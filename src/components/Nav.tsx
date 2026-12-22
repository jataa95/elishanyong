"use client";

import { useEffect, useRef, useState } from "react";
import { sections, site } from "@/content/site";
import { Signature } from "./Signature";

export function Nav() {
  const [tone, setTone] = useState("hero");
  const menu = useRef<HTMLDivElement>(null);

  // Take on the colour of whichever room is currently under the bar.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setTone((e.target as HTMLElement).dataset.tone ?? "night")),
      { rootMargin: "-36px 0px -95% 0px" },
    );
    document.querySelectorAll("[data-tone]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const links = [...sections, { id: "enquire", label: "Enquire" }];
  return (
    <>
      <header className={`nav nav--${tone}`}>
        <a href="#top" className="nav__mark" aria-label={`${site.name}, back to top`}>
          <Signature />
        </a>
        <nav className="nav__links" aria-label="Sections">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`}>{l.label}</a>
          ))}
        </nav>
        <button className="nav__toggle" popoverTarget="menu">Menu</button>
      </header>
      <div id="menu" popover="auto" ref={menu} className="menu">
        <button className="menu__close" popoverTarget="menu" popoverTargetAction="hide">Close</button>
        <nav aria-label="Menu">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => menu.current?.hidePopover()}>{l.label}</a>
          ))}
        </nav>
      </div>
    </>
  );
}
