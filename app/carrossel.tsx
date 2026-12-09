"use client";

import { useEffect, useRef, useState } from "react";

// The slides are rendered on the server and passed in as children (one role="group" element each).
// Without JavaScript the track still scrolls sideways with snap; this only adds the arrows and dots.
export function Carrossel({ total, rotulo, children }: { total: number; rotulo: string; children: React.ReactNode }) {
  const trilho = useRef<HTMLDivElement>(null);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const el = trilho.current;
    if (!el) return;
    const aoRolar = () => setAtual(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", aoRolar, { passive: true });
    return () => el.removeEventListener("scroll", aoRolar);
  }, []);

  const irPara = (i: number) => {
    const el = trilho.current;
    if (!el) return;
    const alvo = (i + total) % total;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: alvo * el.clientWidth, behavior: suave ? "smooth" : "auto" });
  };

  return (
    <div className="carrossel" role="region" aria-roledescription="carrossel" aria-label={rotulo}>
      <div ref={trilho} className="carrossel__trilho">
        {children}
      </div>
      {total > 1 ? (
        <>
          <button type="button" className="carrossel__seta carrossel__seta--anterior" aria-label="Foto anterior" onClick={() => irPara(atual - 1)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="carrossel__seta carrossel__seta--proxima" aria-label="Próxima foto" onClick={() => irPara(atual + 1)}>
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <div className="carrossel__pontos">
            {Array.from({ length: total }, (_, i) => (
              <button
                key={i}
                type="button"
                className="carrossel__ponto"
                aria-label={`Ir para a foto ${i + 1} de ${total}`}
                aria-current={i === atual ? "true" : undefined}
                onClick={() => irPara(i)}
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
