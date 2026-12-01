'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/motion/Reveal';
import { ArrowLeftIcon, ArrowRightIcon, StarIcon } from '@/components/Icons';
import { RESENAS, RESUMEN_RESENAS } from '@/lib/resenas';

const FONDOS = { mint: 'bg-mint', peach: 'bg-peach', sky: 'bg-sky' } as const;
/** Cada cuánto avanza solo (ms). 0 = no avanza solo. */
const INTERVALO = 7000;

function Estrellas({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5 text-coral" aria-label={`${n} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} size={size} className={i < Math.round(n) ? '' : 'opacity-20'} />
      ))}
    </span>
  );
}

const iniciales = (nombre: string) =>
  nombre
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

export function Resenas() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausado = useRef(false);
  const drag = useRef({ activo: false, x: 0, scroll: 0, movio: false });
  const [arrastrando, setArrastrando] = useState(false);
  const [indice, setIndice] = useState(0);
  const reduced = useReducedMotion();

  const paso = useCallback(() => {
    const el = trackRef.current;
    const card = el?.querySelector<HTMLElement>('[data-resena]');
    if (!el || !card) return 0;
    return card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0');
  }, []);

  /** Avanza o retrocede una tarjeta; al llegar al final vuelve al principio (y viceversa). */
  const mover = useCallback(
    (dir: 1 | -1) => {
      const el = trackRef.current;
      if (!el) return;
      const max = el.scrollWidth - el.clientWidth;
      const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
      if (dir === 1 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior });
      else if (dir === -1 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior });
      else el.scrollBy({ left: dir * paso(), behavior });
    },
    [paso, reduced]
  );

  useEffect(() => {
    if (!INTERVALO || reduced) return;
    const id = setInterval(() => {
      if (!pausado.current && !document.hidden) mover(1);
    }, INTERVALO);
    return () => clearInterval(id);
  }, [mover, reduced]);

  const onScroll = () => {
    const el = trackRef.current;
    const p = paso();
    if (el && p) setIndice(Math.min(RESENAS.length - 1, Math.round(el.scrollLeft / p)));
  };

  // Arrastre con mouse (en táctil se usa el scroll nativo)
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !trackRef.current) return;
    drag.current = { activo: true, x: e.clientX, scroll: trackRef.current.scrollLeft, movio: false };
    setArrastrando(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current.activo || !trackRef.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 5) drag.current.movio = true;
    trackRef.current.scrollLeft = drag.current.scroll - dx;
  };
  const soltar = () => {
    if (!drag.current.activo) return;
    drag.current.activo = false;
    setArrastrando(false);
    // reacomoda a la tarjeta más cercana
    const el = trackRef.current;
    const p = paso();
    if (el && p) el.scrollTo({ left: Math.round(el.scrollLeft / p) * p, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <section id="resenas" className="overflow-hidden bg-cream py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4.8vw,3.9rem)] font-extrabold">
                Lo que dicen <span className="text-coral">sus humanos</span>
              </h2>
              <a
                href={RESUMEN_RESENAS.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-3 rounded-full border-2 border-navy/10 py-2 pl-2 pr-5 transition-colors hover:border-navy/30"
              >
                <span className="font-display grid h-11 w-11 place-items-center rounded-full bg-navy text-lg font-extrabold text-cream">
                  {RESUMEN_RESENAS.promedio.toLocaleString('es-AR')}
                </span>
                <span className="flex flex-col">
                  <Estrellas n={RESUMEN_RESENAS.promedio} size={15} />
                  <span className="text-xs font-semibold text-muted">
                    {RESUMEN_RESENAS.total}+ opiniones en {RESUMEN_RESENAS.fuente}
                  </span>
                </span>
              </a>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => mover(-1)}
                aria-label="Reseña anterior"
                className="grid h-12 w-12 place-items-center rounded-full bg-navy text-cream transition-all duration-200 hover:bg-coral active:scale-95"
              >
                <ArrowLeftIcon />
              </button>
              <button
                type="button"
                onClick={() => mover(1)}
                aria-label="Reseña siguiente"
                className="grid h-12 w-12 place-items-center rounded-full bg-navy text-cream transition-all duration-200 hover:bg-coral active:scale-95"
              >
                <ArrowRightIcon />
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Reseñas de clientes"
        tabIndex={0}
        onScroll={onScroll}
        onMouseEnter={() => (pausado.current = true)}
        onMouseLeave={() => {
          pausado.current = false;
          soltar();
        }}
        onFocus={() => (pausado.current = true)}
        onBlur={() => (pausado.current = false)}
        onTouchStart={() => (pausado.current = true)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={soltar}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') mover(1);
          if (e.key === 'ArrowLeft') mover(-1);
        }}
        className={`no-scrollbar mt-10 flex gap-5 overflow-x-auto px-5 pb-4 outline-none md:px-10 xl:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] ${
          arrastrando ? 'cursor-grabbing select-none' : 'cursor-grab snap-x snap-mandatory'
        }`}
      >
        {RESENAS.map((r, i) => (
          <figure
            key={r.id}
            data-resena
            aria-roledescription="reseña"
            aria-label={`${i + 1} de ${RESENAS.length}`}
            className={`flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-[32px] p-7 sm:w-[380px] ${FONDOS[r.color]}`}
          >
            <div>
              <Estrellas n={r.estrellas} />
              <blockquote className="font-display mt-4 text-[1.35rem] font-bold leading-snug tracking-[-0.01em]">
                “{r.texto}”
              </blockquote>
            </div>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-cream">
                {iniciales(r.autor)}
              </span>
              <span className="min-w-0">
                <span className="block font-bold">{r.autor}</span>
                <span className="block truncate text-sm text-navy/70">
                  {r.mascota} · {r.cuando}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Indicador de posición */}
      <div className="mx-auto mt-4 flex max-w-[1320px] justify-center gap-2 px-5 md:px-10" aria-hidden="true">
        {RESENAS.map((r, i) => (
          <span
            key={r.id}
            className={`h-2 rounded-full transition-all duration-300 ${i === indice ? 'w-8 bg-coral' : 'w-2 bg-navy/15'}`}
          />
        ))}
      </div>
    </section>
  );
}
