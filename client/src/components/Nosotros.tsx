import { NOSOTROS_DATA } from '../data/veterinaria';
import { Reveal } from './MotionPrimitives';

export function Nosotros() {
  return (
    <section
      id="nosotros"
      className="bg-[#14213D] py-20 text-[#FFFDF5] md:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-block rounded-full bg-[#D8EFE3] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#14213D]">
              Sobre nosotros
            </span>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.5rem)] font-extrabold text-[#FFFDF5]">
              {NOSOTROS_DATA.titulo}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#FFFDF5]/85 md:text-lg">
              {NOSOTROS_DATA.parrafos.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-[#FFFDF5]/10 px-4 py-2 text-sm font-semibold text-[#D8EFE3]">
                Vera 623 · Villa Crespo
              </span>
              <span className="rounded-full bg-[#FFFDF5]/10 px-4 py-2 text-sm font-semibold text-[#FDEBD6]">
                Clínica, Diagnóstico y Peluquería
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <div className="relative grid grid-cols-12 items-end gap-4 sm:gap-6">
              <div className="group col-span-7 overflow-hidden rounded-t-full rounded-b-[32px] bg-[#D8EFE3]">
                <img
                  src={NOSOTROS_DATA.imagen1}
                  alt={NOSOTROS_DATA.imagen1Alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="col-span-5 flex flex-col gap-4 pb-4">
                <div
                  className="self-start rounded-[18px] bg-[#FF5A36] px-4 py-2.5 text-xs font-bold text-[#FFFDF5] sm:text-sm"
                  style={{ transform: 'rotate(3deg)' }}
                >
                  {NOSOTROS_DATA.stickerTexto}
                </div>
                <div className="group overflow-hidden rounded-[32px] bg-[#FDEBD6]">
                  <img
                    src={NOSOTROS_DATA.imagen2}
                    alt={NOSOTROS_DATA.imagen2Alt}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
