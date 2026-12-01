'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CLINICA, NAV_LINKS } from '@/lib/clinica';
import { assetPath } from '@/lib/assets';
import { REVEAL_EASE } from '@/components/motion/Reveal';
import { CloseIcon } from '@/components/Icons';
import { EstadoPill } from './EstadoPill';
import { TurnoMenu, TurnoOpciones } from './TurnoMenu';
import { CartButton } from '@/components/tienda/CartButton';

export function Logo({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`inline-flex items-center ${claro ? 'rounded-xl bg-cream/95 px-2.5 py-1' : ''}`}>
      <Image
        src={assetPath('/scraped/logo/logo-transparent.png')}
        alt="Las Mascotas de Fede"
        width={485}
        height={147}
        priority
        className="h-10 w-auto sm:h-11"
      />
    </span>
  );
}

const PROMOS_BAR = [
  { texto: 'Control clínico + vacunación con turno online', href: '/turnos?servicio=vacunacion', cta: 'Reservar' },
  { texto: 'Baños sanitarios y peluquería para perros y gatos', href: '/turnos?servicio=peluqueria', cta: 'Pedir turno' },
  { texto: 'Retiro sin cargo en Vera 623, Villa Crespo', href: '/tienda', cta: 'Ver tienda' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [promoIdx, setPromoIdx] = useState(0);
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => setPromoIdx((i) => (i + 1) % PROMOS_BAR.length), 4500);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  // Cierra el menú móvil al cambiar de página
  useEffect(() => setMenuOpen(false), [pathname]);

  const activo = (href: string) => !href.includes('#') && pathname.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b bg-cream/95 backdrop-blur-sm transition-[border-color] duration-300 ${
          scrolled ? 'border-navy/12' : 'border-transparent'
        }`}
      >
        <div className="bg-navy px-4 py-1.5 text-center text-xs font-medium text-cream sm:text-[13px]">
          <Link href={PROMOS_BAR[promoIdx].href} className="inline-flex items-center gap-2 hover:underline">
            <span>{PROMOS_BAR[promoIdx].texto}</span>
            <span className="rounded-full bg-coral px-2.5 py-0.5 text-[11px] font-bold text-cream">
              {PROMOS_BAR[promoIdx].cta}
            </span>
          </Link>
        </div>
        <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 py-3.5 md:px-10">
          <Link href="/" aria-label="Las Mascotas de Fede — Inicio">
            <Logo />
          </Link>

          <nav aria-label="Navegación principal" className="hidden items-center gap-7 xl:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={activo(item.href) ? 'page' : undefined}
                className={`text-[15px] font-medium transition-colors duration-200 hover:text-navy ${
                  activo(item.href) ? 'text-navy underline decoration-coral decoration-2 underline-offset-8' : 'text-muted'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden 2xl:block">
              <EstadoPill />
            </div>
            <div className="hidden lg:block">
              <TurnoMenu />
            </div>
            <CartButton />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="menu-movil"
              aria-label="Abrir menú"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-navy px-4 text-sm font-bold text-navy xl:hidden"
            >
              Menú
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-movil"
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: REVEAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col gap-8 overflow-y-auto bg-navy px-6 py-6 text-cream xl:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo claro />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-cream/40 px-4 text-sm font-bold"
              >
                <CloseIcon size={14} /> Cerrar
              </button>
            </div>

            <nav aria-label="Menú móvil" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display py-2 text-4xl font-extrabold transition-colors hover:text-mint"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-auto space-y-4">
              <div className="rounded-[24px] bg-cream/5 p-3">
                <p className="px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-wider text-peach">
                  Sacá tu turno por
                </p>
                <TurnoOpciones oscuro onSelect={() => setMenuOpen(false)} />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-mint">
                <EstadoPill oscuro />
                <span>
                  {CLINICA.direccion}, {CLINICA.barrio}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
