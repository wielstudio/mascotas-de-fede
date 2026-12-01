import Image from 'next/image';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { CLINICA, buildWhatsappUrl } from '@/lib/clinica';
import { assetPath } from '@/lib/assets';
import { WhatsAppIcon } from '@/components/Icons';

const HERO = {
  tituloParte1: 'Cuidado veterinario integral para el bienestar de',
  tituloDestacado: 'tu mascota.',
  bajada:
    'En Las Mascotas de Fede llevamos más de 15 años brindando atención veterinaria integral en Villa Crespo, con profesionalismo, dedicación y un trato cercano.',
  imagen: '/scraped/instagram/posts/2024-02-05_C2-mX7CvVyc.webp',
  imagenAlt: 'Cachorro atendido en Las Mascotas de Fede',
  stickerTitulo: `${CLINICA.direccion} · ${CLINICA.barrio}`,
  stickerSubtitulo: 'Lun a Vie 10 a 20 hs · Sáb 10 a 18 hs',
};

export function Hero() {
  return (
    <section id="inicio" className="flex min-h-[calc(100dvh-77px)] items-center py-8 md:py-12">
      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Reveal>
            <h1 className="font-display text-[clamp(2.7rem,6vw,5.1rem)] font-extrabold">
              {HERO.tituloParte1}{' '}
              <span className="inline-block rounded-2xl bg-mint px-3 py-1">{HERO.tituloDestacado}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-muted md:text-lg">{HERO.bajada}</p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/turnos"
                className="btn-coral inline-flex min-h-[52px] w-full items-center justify-center px-7 text-base font-bold sm:w-auto"
              >
                Reservar turno online
              </Link>
              <Link
                href="/tienda"
                className="btn-navy-outline inline-flex min-h-[52px] w-full items-center justify-center px-7 text-base font-bold sm:w-auto"
              >
                Comprar en la tienda
              </Link>
            </div>
            <a
              href={buildWhatsappUrl('Hola Las Mascotas de Fede, quiero hacer una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-muted underline-offset-4 hover:text-navy hover:underline"
            >
              <WhatsAppIcon size={18} className="text-[#25D366]" />
              ¿Preferís escribirnos? WhatsApp {CLINICA.whatsappDisplay}
            </a>
          </Reveal>
        </div>

        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <div className="relative mx-auto max-w-[460px] pb-6 lg:max-w-none">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[32px] bg-mint">
                <Image
                  src={assetPath(HERO.imagen)}
                  alt={HERO.imagenAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="absolute -bottom-1 left-4 -rotate-3 rounded-[20px] bg-peach px-5 py-3.5 sm:left-6">
                <p className="font-display text-base font-bold leading-tight">{HERO.stickerTitulo}</p>
                <p className="mt-0.5 text-xs font-medium text-muted">{HERO.stickerSubtitulo}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
