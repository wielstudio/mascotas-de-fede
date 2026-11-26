import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CLINICA } from '../data/veterinaria';
import { REVEAL_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' }
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-[#FFFDF5] transition-[border-color] duration-300"
        style={{
          borderBottom: scrolled
            ? '1px solid rgba(20, 33, 61, 0.12)'
            : '1px solid transparent'
        }}
      >
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-4 md:px-10">
          <a
            href="#inicio"
            className="font-display text-xl font-extrabold text-[#14213D] sm:text-2xl"
          >
            Las Mascotas de Fede
            <span className="text-[#FF5A36]" aria-hidden="true">
              .
            </span>
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] font-medium text-[#4A5568] transition-colors duration-200 hover:text-[#14213D]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#turnos"
              className="btn-coral inline-flex min-h-[44px] items-center px-6 text-sm font-semibold"
            >
              Sacar Turno
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#14213D] px-4 text-sm font-bold text-[#14213D] lg:hidden"
          >
            {menuOpen ? 'Cerrar' : 'Menú'}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: REVEAL_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#14213D] px-6 py-6 text-[#FFFDF5] lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-xl font-extrabold text-[#FFFDF5]">
                Las Mascotas de Fede<span className="text-[#FF5A36]">.</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border-2 border-[#FFFDF5]/40 px-4 text-sm font-bold text-[#FFFDF5]"
              >
                Cerrar
              </button>
            </div>

            <nav aria-label="Menú móvil" className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display py-2 text-4xl font-extrabold text-[#FFFDF5] transition-colors hover:text-[#D8EFE3]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="space-y-4">
              <a
                href="#turnos"
                onClick={() => setMenuOpen(false)}
                className="btn-coral flex min-h-[52px] w-full items-center justify-center text-base font-bold"
              >
                Sacar Turno por WhatsApp
              </a>
              <p className="text-center text-sm text-[#D8EFE3]">
                {CLINICA.direccion}, {CLINICA.barrio} · Lun a Vie 10–20 hs
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
