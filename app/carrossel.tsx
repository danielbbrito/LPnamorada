"use client";

import { useEffect, useRef, useState } from "react";

// Same behaviour as the script in the client's reference page: arrows and dots scroll the track one
// slide at a time (no wrap-around), and the dots follow the scroll position.
// The slides are rendered on the server and passed in as children.
const GAP = 16; // .track gap in globals.css

export function Carrossel({ total, children }: { total: number; children: React.ReactNode }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);

  const passo = () => (trilho.current ? trilho.current.clientWidth + GAP : 1);
  const irPara = (i: number) =>
    trilho.current?.scrollTo({ left: Math.max(0, Math.min(total - 1, i)) * passo(), behavior: "smooth" });

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const aoRolar = () => setAtual(Math.round(el.scrollLeft / (el.clientWidth + GAP)));
    el.addEventListener("scroll", aoRolar, { passive: true });
    return () => el.removeEventListener("scroll", aoRolar);
  }, []);

  return (
    <div className="car">
      <div className="track" ref={trilho}>
        {children}
      </div>
      <button type="button" className="arrow prev" aria-label="Anterior" onClick={() => irPara(atual - 1)}>
        ‹
      </button>
      <button type="button" className="arrow next" aria-label="Próximo" onClick={() => irPara(atual + 1)}>
        ›
      </button>
      <div className="dots">
        {Array.from({ length: total }, (_, i) => (
          <button key={i} type="button" className={i === atual ? "on" : undefined} aria-label={`Slide ${i + 1}`} onClick={() => irPara(i)} />
        ))}
      </div>
    </div>
  );
}
