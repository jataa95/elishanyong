"use client";

import { useState, type FormEvent } from "react";
import { getWork, order, site } from "@/content/site";

/** Composes a message, copies it, and opens the artist's Instagram inbox. Nothing is stored. */
export function Enquire() {
  const [sent, setSent] = useState<{ text: string; copied: boolean } | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Hello, I'm ${f.get("name")}. I'm writing about: ${f.get("about")}.\n\n${f.get("message")}`;
    let copied = true;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      copied = false;
    }
    setSent({ text, copied });
  };

  return (
    <form className="form" onSubmit={submit} onChange={() => setSent(null)}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>
        What it is about
        <select name="about" defaultValue="a work from the site">
          <option value="a work from the site">A work, not sure which</option>
          {order.map((id) => {
            const w = getWork(id);
            const label = id === "rose" ? "Untitled (watercolour, rose and green)" : w.title;
            return <option key={id}>{label}</option>;
          })}
          <option value="a commission">A commission</option>
          <option value="an exhibition or press">An exhibition or press</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button className="button" type="submit">Copy message</button>
      <div className="form__sent" role="status">
        {sent && (
          <>
            <p>{sent.copied ? "Copied. Open the chat and paste it in." : "Your browser blocked copying. Select this text, then open the chat:"}</p>
            {!sent.copied && <pre>{sent.text}</pre>}
            <a className="button button--line" href={site.message} target="_blank" rel="noreferrer">Open Instagram chat</a>
          </>
        )}
      </div>
    </form>
  );
}
