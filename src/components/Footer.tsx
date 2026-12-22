import Image from "next/image";
import { getWork, sections, site, type WorkId } from "@/content/site";
import { Signature } from "./Signature";
import { WorkButton } from "./Viewer";

const listed: WorkId[] = ["refuge", "ontology", "yellow", "catatonic", "shape", "dahl"];

export function Footer() {
  return (
    <footer className="footer" data-tone="night">
      <Image className="footer__still" src="/works/last-refuge-still-life.webp" alt="" width={1900} height={2489} sizes="(max-width: 820px) 100vw, 60vw" />
      <div className="footer__lists">
        <div>
          <h2>Works</h2>
          <ul>
            {listed.map((id) => <li key={id}><WorkButton id={id}>{getWork(id).title}</WorkButton></li>)}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2>Rooms</h2>
          <ul>
            {sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2>{site.place}</h2>
          <ul>
            <li><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="#enquire">Enquire</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__sign" aria-hidden="true">
        <span className="stroke stroke--l" />
        <Signature />
        <span className="stroke stroke--r" />
      </div>
      <div className="footer__legal">
        <p>© 2026 {site.name}. All works and images belong to the artist.</p>
        <a href="#top">Back to top</a>
        <a href="https://ojdzn.vercel.app" target="_blank" rel="noreferrer">Site by oj.dzn</a>
      </div>
    </footer>
  );
}
