"use client";

import Image from "next/image";
import { useState } from "react";
import { getWork, spec } from "@/content/site";
import { Film } from "./Film";

const notes = [
  { name: "The candle", at: [15, 38], text: "Barely alight, its smoke already drifting. In vanitas painting a candle is time, running out." },
  { name: "The books and strings", at: [17, 47], text: "Learning and music: what a mind gathers, and what fades as soon as it is played." },
  { name: "The globe", at: [32, 42], text: "The whole world and its ambitions, set down on a side table." },
  { name: "The gaze", at: [61, 23], text: "She looks straight back. Everything else in the room is arranged around that." },
];

export function Reading() {
  const [on, setOn] = useState<number | null>(null);
  const work = getWork("refuge");
  const v = work.views[0];
  const n = on === null ? null : notes[on];
  return (
    <article className="reading">
      <div className="reading__frame">
        <Image src={v.src} alt={v.alt} width={v.w} height={v.h} sizes="(max-width: 820px) 200vw, 110vw" quality={85}
          style={n ? { transform: "scale(2.7)", transformOrigin: `${n.at[0]}% ${n.at[1]}%` } : undefined} />
      </div>
      <div className="reading__text">
        <h3>{work.title}</h3>
        <p className="spec">{spec(work)}</p>
        <p>A visual story of the search for truth, knowledge and self-return within, when all else falters.</p>
        <ul className="notes">
          {notes.map((x, i) => (
            <li key={x.name}>
              <button type="button" aria-expanded={on === i} onClick={() => setOn(on === i ? null : i)}>{x.name}</button>
              <div className="notes__body" inert={on !== i}><p>{x.text}</p></div>
            </li>
          ))}
        </ul>
        <figure className="reading__film">
          <Film name="underdrawing" w={716} h={904} label="The artist drawing The Last Refuge in pencil on the bare canvas" />
          <figcaption>The same room in pencil, before any paint.</figcaption>
        </figure>
      </div>
    </article>
  );
}
