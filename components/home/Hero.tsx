'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/motion/Reveal';
import { CLINICA, buildWhatsappUrl } from '@/lib/clinica';
import { assetPath } from '@/lib/assets';
import { ArrowLeftIcon, ArrowRightIcon, WhatsAppIcon } from '@/components/Icons';

const HERO = {
  tituloParte1: 'Cuidado veterinario integral para el bienestar de',
  tituloDestacado: 'tu mascota.',
  bajada:
    'En Las Mascotas de Fede llevamos más de 15 años brindando atención veterinaria integral en Villa Crespo, con profesionalismo, dedicación y un trato cercano.',
  stickerTitulo: `${CLINICA.direccion} · ${CLINICA.barrio}`,
  stickerSubtitulo: 'Lun a Vie 10 a 20 hs · Sáb 10 a 18 hs',
};

const SLIDES = [
  {
    src: '/hero/promo-clinica.jpg',
    alt: 'Veterinaria atendiendo a un golden retriever y un gato en consultorio luminoso',
    badge: 'Promoción Clínica',
    titulo: 'Control clínico + vacunación',
    detalle: 'Chequeo completo y libreta al día en un solo turno.',
    href: '/turnos?servicio=vacunacion',
  },
  {
    src: '/hero/promo-peluqueria.jpg',
    alt: 'Perro recién bañado y peinado junto a cama y productos de higiene',
    badge: 'Promoción Estética',
    titulo: 'Baños sanitarios y peluquería',
    detalle: 'Productos dermatológicos para pieles sensibles.',
    href: '/turnos?servicio=peluqueria',
  },
  {
    src: '/scraped/instagram/posts/2024-02-05_C2-mX7CvVyc.webp',
    alt: 'Cachorro atendido en Las Mascotas de Fede',
    badge: 'Tienda & Farmacia',
    titulo: 'Alimentos y farmacia veterinaria',
    detalle: 'Retiro sin cargo en Vera 623 o envío en el barrio.',
    href: '/tienda',
  },
];

export function Hero() {
  const [activo, setActivo] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setActivo((i) => (i + 1) % SLIDES.length), 5000);
    return () => window.clearInterval(id);
  }, [reduced]);

  const slide = SLIDES[activo];
  const prev = () => setActivo((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setActivo((i) => (i + 1) % SLIDES.length);

  return (
    <section id="inicio" className="flex min-h-[calc(100dvh-105px)] items-center py-8 md:py-12">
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
                  key={slide.src}
                  src={assetPath(slide.src)}
                  alt={slide.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/85 via-navy/40 to-transparent p-5 pt-16 text-cream">
                  <span className="inline-block rounded-full bg-coral px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-cream">
                    {slide.badge}
                  </span>
                  <Link href={slide.href} className="mt-1.5 block hover:underline">
                    <p className="font-display text-xl font-extrabold leading-tight">{slide.titulo}</p>
                    <p className="mt-0.5 text-xs text-cream/85">{slide.detalle}</p>
                  </Link>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex gap-1.5" role="tablist" aria-label="Diapositivas de promoción">
                      {SLIDES.map((s, idx) => (
                        <button
                          key={s.src}
                          type="button"
                          onClick={() => setActivo(idx)}
                          aria-label={`Ver ${s.titulo}`}
                          aria-selected={idx === activo}
                          className={`h-2 rounded-full transition-all ${
                            idx === activo ? 'w-6 bg-cream' : 'w-2 bg-cream/45 hover:bg-cream/75'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={prev}
                        aria-label="Promoción anterior"
                        className="grid h-8 w-8 place-items-center rounded-full bg-cream/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-navy"
                      >
                        <ArrowLeftIcon size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={next}
                        aria-label="Siguiente promoción"
                        className="grid h-8 w-8 place-items-center rounded-full bg-cream/20 text-cream backdrop-blur-sm transition-colors hover:bg-cream hover:text-navy"
                      >
                        <ArrowRightIcon size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-1 left-4 -rotate-3 rounded-[20px] bg-peach px-5 py-3 sm:left-6">
                <p className="font-display text-sm font-bold leading-tight text-navy sm:text-base">{HERO.stickerTitulo}</p>
                <p className="mt-0.5 text-xs font-medium text-muted">{HERO.stickerSubtitulo}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
