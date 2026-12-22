import Image from "next/image";
import type { CSSProperties } from "react";
import { Enquire } from "@/components/Enquire";
import { Film } from "@/components/Film";
import { Hero } from "@/components/Hero";
import { Lit } from "@/components/Lit";
import { Nav } from "@/components/Nav";
import { Reading } from "@/components/Reading";
import { Signature } from "@/components/Signature";
import { Picture, Viewer, WorkButton } from "@/components/Viewer";
import { getWork, order, sections, site, spec, type WorkId } from "@/content/site";

const hung: WorkId[] = ["yellow", "refuge", "shape", "dahl"];

const stages = [
  { src: "/works/artist-easel.webp", w: 1284, h: 1410, alt: "The artist at the easel, the face half drawn and the arms only outlined", text: "The face first, everything else still a line." },
  { src: "/works/shape-early.webp", w: 1410, h: 1284, alt: "The drawing part way, face finished, hands and arms left as pencil outlines", text: "Hair begins. The hands wait." },
  { src: "/works/shape-hand.webp", w: 1284, h: 1410, alt: "A hand with a charcoal pencil working beside the drawn ear and eye", text: "Charcoal, up against the ear." },
  { src: "/works/shape-detail.webp", w: 1440, h: 1582, alt: "Finished detail of the eye, hand and gathered hair", text: "Finished." },
];

function Caption({ id }: { id: WorkId }) {
  const w = getWork(id);
  return (
    <>
      <h3>{w.title}</h3>
      {spec(w) && <p className="spec">{spec(w)}</p>}
    </>
  );
}

export default function Home() {
  return (
    <Viewer>
      <Nav />
      <main>
        <Hero />

        <section className="statement" data-tone="night" aria-label="Statement">
          <Lit text="“By engaging ‘Blackness’ as inheritance, memory, and reverence, I’ve found a language that gives my work its inner gravity.”" />
          <p className="statement__more">
            “While Vanitas currently shapes my visual direction, Negritude remains the deeper current beneath it all.”
          </p>
        </section>

        <section className="oils" id="oils" data-tone="night">
          <h2 className="sr-only">Oils</h2>
          <Reading />

          <article className="ontology">
            <Picture id="ontology" sizes="(max-width: 820px) 100vw, 58vw" />
            <div>
              <Caption id="ontology" />
              <p>
                A visual hymn to the eternal inward journey, the act of turning back into one’s own spiritual origin. Her
                back is half-offered to the world, half-claimed by shadow.
              </p>
              <p className="quiet">The painting that names the collection, to which <em>The Last Refuge</em> also belongs.</p>
            </div>
          </article>

          <article className="yellow">
            <div className="yellow__text">
              <div><Caption id="yellow" /></div>
              <figure>
                <Film name="yellow" w={720} h={958} label="The artist painting the face in Yellow Ambitions" />
                <figcaption>Working on the face.</figcaption>
              </figure>
            </div>
            <Picture id="yellow" sizes="(max-width: 820px) 100vw, 62vw" />
          </article>

          <article className="catatonic">
            <Picture id="catatonic" sizes="(max-width: 820px) 100vw, 48vw" />
            <div>
              <p className="verse">
                Between light and shadow she holds her own.
                <br />Swallows for memory.
                <br />A red torque for insistence.
                <br />Oil, patience, and a quiet question.
              </p>
              <Caption id="catatonic" />
            </div>
          </article>
        </section>

        <section className="paper" id="paper" data-tone="paper">
          <h2>On paper, the light is already there.</h2>
          <article className="shape">
            <Picture id="shape" sizes="(max-width: 820px) 100vw, 56vw" />
            <div><Caption id="shape" /></div>
          </article>
          <ol className="stages" aria-label="The Shape of Becoming in progress">
            {stages.map((s) => (
              <li key={s.src}>
                <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 820px) 70vw, 24vw" />
                <p>{s.text}</p>
              </li>
            ))}
          </ol>

          <div className="water">
            <div className="water__a">
              <Picture id="dahl" sizes="(max-width: 820px) 100vw, 46vw" />
              <Caption id="dahl" />
            </div>
            <div className="water__b">
              <blockquote>
                <p>“The feeling of not being sure of what to do next has been the best thing about this entire period.”</p>
                <footer>On returning to watercolour after eight or nine years, with no tutorials: “just pure instincts, muscle memory and finesse.”</footer>
              </blockquote>
              <Picture id="rose" sizes="(max-width: 820px) 80vw, 32vw" />
              <Caption id="rose" />
            </div>
            <div className="water__c">
              <Picture id="study" sizes="(max-width: 820px) 100vw, 36vw" />
              <Caption id="study" />
            </div>
          </div>
        </section>

        <section className="studio" id="studio" data-tone="night">
          <h2>In the studio</h2>
          <div className="studio__grid">
            <Film className="studio__rider" name="rider" w={712} h={730} label="The artist painting an officer on a dark horse" />
            <Film className="studio__walk" name="studio" w={716} h={938} label="A slow look around the studio, canvases leaning along the wall" />
            <Image className="studio__room" src="/works/studio-room.webp" alt="The studio: a painting on the easel, canvases unrolled on the floor, a portrait on the wall" width={1440} height={1100} sizes="(max-width: 820px) 100vw, 50vw" />
            <Image className="studio__trio" src="/works/paper-trio.webp" alt="Three watercolours on boards leaning against a large blue painting" width={1440} height={1250} sizes="(max-width: 820px) 100vw, 40vw" />
          </div>
          <div className="shown">
            <div>
              <h3>Out in the world</h3>
              <p><em>Ontology of Self-Return</em> hanging at the National Museum of Unity, Ibadan, December 2025.</p>
            </div>
            <Picture id="ontology" view={1} sizes="(max-width: 820px) 100vw, 40vw" />
            <Image src="/works/ontology-visitors.webp" alt="Two visitors in the gallery beside Ontology of Self-Return" width={1440} height={1572} sizes="(max-width: 820px) 100vw, 26vw" />
          </div>
        </section>

        <section className="index" id="index" data-tone="paper">
          <h2>Hung to scale</h2>
          <p className="index__intro">Four works at their true sizes, side by side. The marks on the left are in centimetres.</p>
          <div className="wall" tabIndex={0} role="group" aria-label="Works shown at relative size">
            <div className="wall__in">
              <div className="wall__rule" aria-hidden="true">
                {[50, 100, 150, 200].map((n) => <span key={n} style={{ "--at": n } as CSSProperties}>{n}</span>)}
              </div>
              {hung.map((id) => {
                const w = getWork(id);
                const [cw, ch] = w.cm!;
                return (
                  <WorkButton key={id} id={id} className="wall__work">
                    <Image src={w.views[0].src} alt={w.title} width={w.views[0].w} height={w.views[0].h} sizes="30vw"
                      style={{ "--w": cw, "--h": ch } as CSSProperties} />
                  </WorkButton>
                );
              })}
            </div>
          </div>
          <ul className="list">
            {order.map((id) => {
              const w = getWork(id);
              return (
                <li key={id}>
                  <WorkButton id={id}>
                    <span className="list__title">{w.title}</span>
                    <span>{w.medium}</span>
                    <span>{w.size}</span>
                    <span>{w.year}</span>
                  </WorkButton>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="enquire" id="enquire" data-tone="night">
          <div>
            <h2>Ask about a painting</h2>
            <p>Write here, then send it straight to the artist on Instagram.</p>
            <p><a className="link" href={site.instagram} target="_blank" rel="noreferrer">{site.handle}</a></p>
          </div>
          <Enquire />
        </section>
      </main>

      <footer className="footer" data-tone="night">
        <Signature className="footer__sig" />
        <div className="footer__row">
          <p>© 2026 {site.name}. All works and images belong to the artist.</p>
          <nav aria-label="Footer">
            {sections.map((s) => <a key={s.id} href={`#${s.id}`}>{s.label}</a>)}
          </nav>
          <p><a href="https://ojdzn.vercel.app" target="_blank" rel="noreferrer">Site by oj.dzn</a></p>
        </div>
      </footer>
    </Viewer>
  );
}
