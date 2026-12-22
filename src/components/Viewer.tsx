"use client";

import Image from "next/image";
import { createContext, useContext, useRef, useState, type ReactNode } from "react";
import { getWork, order, spec, type WorkId } from "@/content/site";

const Open = createContext<(id: WorkId, view?: number) => void>(() => {});

export function WorkButton({ id, view = 0, className = "", children }: { id: WorkId; view?: number; className?: string; children: ReactNode }) {
  const open = useContext(Open);
  return (
    <button type="button" className={className} onClick={() => open(id, view)} aria-haspopup="dialog">
      {children}
    </button>
  );
}

/** A framed picture that opens in the viewer. */
export function Picture({ id, view = 0, sizes, className = "" }: { id: WorkId; view?: number; sizes: string; className?: string }) {
  const v = getWork(id).views[view];
  return (
    <WorkButton id={id} view={view} className={`picture ${className}`}>
      <Image src={v.src} alt={v.alt} width={v.w} height={v.h} sizes={sizes} />
    </WorkButton>
  );
}

export function Viewer({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [at, setAt] = useState<{ id: WorkId; view: number }>({ id: "refuge", view: 0 });
  const [shown, setShown] = useState(false);
  const [zoom, setZoom] = useState<[number, number] | null>(null);
  const work = getWork(at.id);
  const v = work.views[at.view] ?? work.views[0];

  const go = (id: WorkId, view = 0) => { setZoom(null); setAt({ id, view }); };
  const open = (id: WorkId, view = 0) => {
    go(id, view);
    setShown(true);
    dialog.current?.showModal();
    document.documentElement.classList.add("viewing");
  };
  const step = (n: number) => go(order[(order.indexOf(at.id) + n + order.length) % order.length]);

  return (
    <Open.Provider value={open}>
      {children}
      <dialog ref={dialog} className="viewer" aria-label={work.title}
        onClose={() => { setShown(false); document.documentElement.classList.remove("viewing"); }}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        {shown && (
          <>
            <button type="button" className="viewer__stage" data-zoomed={zoom ? "" : undefined}
              aria-label={zoom ? "Zoom out" : "Zoom in"}
              onPointerMove={(e) => {
                if (!zoom) return;
                const r = e.currentTarget.getBoundingClientRect();
                setZoom([((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100]);
              }}
              onClick={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const key = e.detail === 0;
                setZoom(zoom ? null : key ? [50, 30] : [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100]);
              }}>
              <Image key={v.src} src={v.src} alt={v.alt} width={v.w} height={v.h} sizes={zoom ? "200vw" : "80vw"} quality={85}
                style={zoom ? { transform: "scale(2.5)", transformOrigin: `${zoom[0]}% ${zoom[1]}%` } : undefined} />
            </button>
            <div className="viewer__bar">
              <div>
                <h2>{work.title}</h2>
                <p>{spec(work)}</p>
              </div>
              {work.views.length > 1 && (
                <div className="viewer__views">
                  {work.views.map((x, i) => (
                    <button type="button" key={x.src} aria-label={`View ${i + 1} of ${work.views.length}`} aria-pressed={i === at.view} onClick={() => go(at.id, i)}>
                      <Image src={x.src} alt="" width={x.w} height={x.h} sizes="64px" />
                    </button>
                  ))}
                </div>
              )}
              <div className="viewer__nav">
                <button type="button" onClick={() => step(-1)}>Previous</button>
                <button type="button" onClick={() => step(1)}>Next</button>
                <button type="button" onClick={() => dialog.current?.close()}>Close</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </Open.Provider>
  );
}
