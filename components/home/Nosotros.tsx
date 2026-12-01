import Image from 'next/image';
import { Reveal } from '@/components/motion/Reveal';

const NOSOTROS_DATA = {
  titulo: 'La veterinaria de Villa Crespo donde conocen a tu mascota por su nombre.',
  parrafos: [
    'En Las Mascotas de Fede creemos que cuidar la salud animal no tiene por qué ser frío ni distante. Cada vez que entrás a Vera 623 te recibe un equipo que recuerda la historia de tu perro o gato, te explica todo en palabras simples y te acompaña en cada etapa.',
    'Desde los primeros controles de cachorro hasta estudios de ecografía, electrocardiogramas, cirugías, peluquería y farmacia, resolvemos todo en el barrio con calidez y criterio profesional.',
  ],
  imagen1: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80',
  imagen1Alt: 'Perros felices paseando con salud',
  imagen2: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=900&q=80',
  imagen2Alt: 'Gato saludable descansando cómodo',
  stickerTexto: 'Atención en Villa Crespo',
};

export function Nosotros() {
  return (
    <section
      id="nosotros"
      className="bg-navy py-20 text-cream md:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-block rounded-full bg-mint px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy">
              Sobre nosotros
            </span>
            <h2 className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.5rem)] font-extrabold text-cream">
              {NOSOTROS_DATA.titulo}
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-cream/85 md:text-lg">
              {NOSOTROS_DATA.parrafos.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold text-mint">
                Vera 623 · Villa Crespo
              </span>
              <span className="rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold text-peach">
                Clínica, Diagnóstico y Peluquería
              </span>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6">
          <Reveal delay={0.1}>
            <div className="relative grid grid-cols-12 items-end gap-4 sm:gap-6">
              <div className="group relative col-span-7 aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[32px] bg-mint">
                <Image
                  src={NOSOTROS_DATA.imagen1}
                  alt={NOSOTROS_DATA.imagen1Alt}
                  fill
                  sizes="(min-width: 1024px) 30vw, 55vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="col-span-5 flex flex-col gap-4 pb-4">
                <div
                  className="rotate-3 self-start rounded-[18px] bg-coral px-4 py-2.5 text-xs font-bold text-cream sm:text-sm"
                                  >
                  {NOSOTROS_DATA.stickerTexto}
                </div>
                <div className="group relative aspect-square overflow-hidden rounded-[32px] bg-peach">
                  <Image
                    src={NOSOTROS_DATA.imagen2}
                    alt={NOSOTROS_DATA.imagen2Alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 40vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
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
