import { type MouseEvent, useRef, useState } from 'react';
import { RESENAS } from '../data/veterinaria';
import { Reveal } from './MotionPrimitives';

export function Resenas() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);

  function handleMouseDown(e: MouseEvent<HTMLDivElement>) {
    if (!trackRef.current) return;
    setDragging(true);
    startXRef.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeftRef.current = trackRef.current.scrollLeft;
  }

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!dragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.3;
    trackRef.current.scrollLeft = scrollLeftRef.current - walk;
  }

  function stopDragging() {
    setDragging(false);
  }

  return (
    <section id="resenas" className="bg-[#FFFDF5] py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.6rem)] font-extrabold text-[#14213D]">
              Lo que cuentan las{' '}
              <span className="inline-block rounded-2xl bg-[#FDEBD6] px-3 py-1">
                familias del barrio
              </span>
            </h2>
            <p className="text-sm font-medium text-[#4A5568]">
              Deslizá para leer más experiencias →
            </p>
          </div>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-10 ${
          dragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        }`}
      >
        {RESENAS.map((resena) => (
          <article
            key={resena.id}
            className="flex min-w-[84vw] snap-start flex-col justify-between rounded-[28px] p-7 sm:min-w-[380px] md:min-w-[410px] md:p-9"
            style={{ backgroundColor: resena.colorFondo }}
          >
            <p className="font-display text-xl font-bold leading-snug text-[#14213D] md:text-2xl">
              “{resena.texto}”
            </p>

            <footer className="mt-8">
              <p className="text-base font-bold text-[#14213D]">
                {resena.autor},{' '}
                <span className="font-normal text-[#4A5568]">
                  {resena.mascota}
                </span>
              </p>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
