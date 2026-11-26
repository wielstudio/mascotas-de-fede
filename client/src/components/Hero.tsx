import { HERO_DATA, buildWhatsappUrl } from '../data/veterinaria';
import { Reveal } from './MotionPrimitives';

export function Hero() {
  const whatsappUrl = buildWhatsappUrl(
    'Hola Las Mascotas de Fede, quiero sacar un turno para mi mascota.'
  );

  return (
    <section
      id="inicio"
      className="flex min-h-[calc(100dvh-77px)] items-center bg-[#FFFDF5] py-8 md:py-12"
    >
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h1 className="font-display text-[clamp(2.7rem,6vw,5.1rem)] font-extrabold text-[#14213D]">
              {HERO_DATA.tituloParte1}{' '}
              <span className="inline-block rounded-2xl bg-[#D8EFE3] px-3 py-1 text-[#14213D]">
                {HERO_DATA.tituloDestacado}
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-[#4A5568] md:text-lg">
              {HERO_DATA.bajada}
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-coral inline-flex min-h-[52px] w-full items-center justify-center px-7 text-base font-bold sm:w-auto"
              >
                {HERO_DATA.ctaPrimario}
              </a>
              <a
                href="#servicios"
                className="btn-navy-outline inline-flex min-h-[52px] w-full items-center justify-center px-7 text-base font-bold sm:w-auto"
              >
                {HERO_DATA.ctaSecundario}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <div className="relative mx-auto max-w-[460px] pb-6 lg:max-w-none">
              <div className="group overflow-hidden rounded-t-full rounded-b-[32px] bg-[#D8EFE3]">
                <img
                  src={HERO_DATA.imagenPrincipal}
                  alt={HERO_DATA.imagenAlt}
                  className="aspect-[4/5] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div
                className="absolute -bottom-1 left-4 rounded-[20px] bg-[#FDEBD6] px-5 py-3.5 text-[#14213D] sm:left-6"
                style={{ transform: 'rotate(-3deg)' }}
              >
                <p className="font-display text-base font-bold leading-tight">
                  {HERO_DATA.stickerTitulo}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#4A5568]">
                  {HERO_DATA.stickerSubtitulo}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
