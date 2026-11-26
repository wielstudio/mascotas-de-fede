import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  CATEGORIAS_SERVICIOS,
  type CategoriaServicio,
  SERVICIOS_REALES,
  type ServicioReal,
  type SlideTheme,
  getServicioWhatsappUrl
} from '../data/servicios';
import { REVEAL_EASE } from './MotionPrimitives';

function getThemeStyles(theme: SlideTheme): {
  card: string;
  badge: string;
  text: string;
  muted: string;
  cta: string;
} {
  switch (theme) {
    case 'mint':
      return {
        card: 'bg-[#D8EFE3] text-[#14213D]',
        badge: 'bg-[#FFFDF5] text-[#14213D]',
        text: 'text-[#14213D]',
        muted: 'text-[#14213D]/80',
        cta: 'bg-[#14213D] text-[#FFFDF5] hover:bg-[#FF5A36]'
      };
    case 'peach':
      return {
        card: 'bg-[#FDEBD6] text-[#14213D]',
        badge: 'bg-[#FFFDF5] text-[#14213D]',
        text: 'text-[#14213D]',
        muted: 'text-[#14213D]/80',
        cta: 'bg-[#14213D] text-[#FFFDF5] hover:bg-[#FF5A36]'
      };
    case 'navy':
      return {
        card: 'bg-[#14213D] text-[#FFFDF5]',
        badge: 'bg-[#FF5A36] text-[#FFFDF5]',
        text: 'text-[#FFFDF5]',
        muted: 'text-[#FFFDF5]/80',
        cta: 'bg-[#FF5A36] text-[#FFFDF5] hover:bg-[#E54826]'
      };
    case 'cream':
    default:
      return {
        card: 'bg-[#FFFDF5] text-[#14213D] border-2 border-[#14213D]/15',
        badge: 'bg-[#D8EFE3] text-[#14213D]',
        text: 'text-[#14213D]',
        muted: 'text-[#4A5568]',
        cta: 'bg-[#14213D] text-[#FFFDF5] hover:bg-[#FF5A36]'
      };
  }
}

function getImageShapeClass(forma: ServicioReal['formaImagen']): string {
  switch (forma) {
    case 'arco':
      return 'rounded-t-full rounded-b-[28px]';
    case 'capsula':
      return 'rounded-[999px]';
    case 'redondeado':
    default:
      return 'rounded-[32px]';
  }
}

export function Servicios() {
  const [categoriaActiva, setCategoriaActiva] =
    useState<CategoriaServicio>('Todos');
  const [progreso, setProgreso] = useState(0);
  const [dragging, setDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const didDragRef = useRef(false);
  const prefersReduced = useReducedMotion();

  const serviciosFiltrados =
    categoriaActiva === 'Todos'
      ? SERVICIOS_REALES
      : SERVICIOS_REALES.filter((s) => s.categoria === categoriaActiva);

  const marqueeItems = [...SERVICIOS_REALES, ...SERVICIOS_REALES];

  // Precargar imágenes de los 8 servicios para evitar flashes al filtrar o deslizar
  useEffect(() => {
    SERVICIOS_REALES.forEach((servicio) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = servicio.imagen;
    });
  }, []);

  function updateProgress() {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setProgreso(100);
      return;
    }
    const pct = Math.min(100, Math.max(0, (el.scrollLeft / maxScroll) * 100));
    setProgreso(pct);
  }

  useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: 0, behavior: 'auto' });
      requestAnimationFrame(updateProgress);
    }
  }, [categoriaActiva]);

  useEffect(() => {
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => window.removeEventListener('resize', updateProgress);
  }, []);

  function scrollByDirection(direction: 'prev' | 'next') {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(420, el.clientWidth * 0.82);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReduced ? 'auto' : 'smooth'
    });
  }

  function handleMouseDown(e: MouseEvent<HTMLDivElement>) {
    const el = trackRef.current;
    if (!el) return;
    setDragging(true);
    didDragRef.current = false;
    startXRef.current = e.pageX - el.offsetLeft;
    scrollLeftRef.current = el.scrollLeft;
  }

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!dragging || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const delta = x - startXRef.current;
    if (Math.abs(delta) > 6) {
      didDragRef.current = true;
    }
    trackRef.current.scrollLeft = scrollLeftRef.current - delta * 1.15;
  }

  function stopDragging() {
    setDragging(false);
  }

  return (
    <section id="servicios" className="bg-[#FFFDF5] pt-16 pb-6 md:pt-24 md:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* Encabezado con Masked Text Reveal */}
        <div className="mb-8 flex flex-col justify-between gap-6 md:mb-10 lg:flex-row lg:items-end">
          <div>
            <div className="overflow-hidden">
              <motion.h2
                initial={prefersReduced ? { y: 0 } : { y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, ease: REVEAL_EASE }}
                className="font-display text-[clamp(2.25rem,4.8vw,3.9rem)] font-extrabold text-[#14213D]"
              >
                Nuestros servicios{' '}
                <span className="text-[#FF5A36]">veterinarios</span>
              </motion.h2>
            </div>

            <div className="mt-3 overflow-hidden">
              <motion.p
                initial={prefersReduced ? { y: 0 } : { y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.08, ease: REVEAL_EASE }}
                className="max-w-[54ch] text-base text-[#4A5568] md:text-lg"
              >
                Desde clínica médica, ecografías y cirugías hasta peluquería,
                farmacia y alimentos balanceados en Villa Crespo.
              </motion.p>
            </div>
          </div>

          {/* Botones circulares anterior / siguiente en desktop */}
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollByDirection('prev')}
              aria-label="Servicio anterior"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#14213D] text-lg font-bold text-[#FFFDF5] transition-all duration-200 hover:bg-[#FF5A36] active:scale-95"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByDirection('next')}
              aria-label="Siguiente servicio"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-[#14213D] text-lg font-bold text-[#FFFDF5] transition-all duration-200 hover:bg-[#FF5A36] active:scale-95"
            >
              →
            </button>
          </div>
        </div>

        {/* Filtros rápidos por categoría */}
        <div
          role="tablist"
          aria-label="Filtrar servicios por categoría"
          className="no-scrollbar -mx-5 mb-8 flex gap-2.5 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {CATEGORIAS_SERVICIOS.map((categoria) => {
            const active = categoria === categoriaActiva;
            return (
              <button
                key={categoria}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategoriaActiva(categoria)}
                className="min-h-[44px] shrink-0 rounded-full px-5 py-2.5 text-sm font-bold transition-all duration-200 active:scale-95 sm:text-[15px]"
                style={{
                  backgroundColor: active ? '#14213D' : '#FFFDF5',
                  color: active ? '#FFFDF5' : '#14213D',
                  border: '2px solid #14213D'
                }}
              >
                {categoria}
              </button>
            );
          })}
        </div>
      </div>

      {/* Carrusel principal horizontal con drag-to-scroll + scroll-snap */}
      <div
        ref={trackRef}
        onScroll={updateProgress}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`no-scrollbar relative flex gap-4 overflow-x-auto px-5 pb-6 sm:gap-6 md:px-10 ${
          dragging
            ? 'snap-none cursor-grabbing select-none'
            : 'snap-x snap-mandatory cursor-grab'
        }`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {serviciosFiltrados.map((servicio) => {
            const styles = getThemeStyles(servicio.theme);
            const shapeClass = getImageShapeClass(servicio.formaImagen);
            return (
              <motion.article
                key={servicio.id}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97, y: 12 }
                }
                animate={
                  prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, scale: 1, y: 0 }
                }
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97 }
                }
                transition={{
                  duration: prefersReduced ? 0.2 : 0.52,
                  ease: REVEAL_EASE
                }}
                className={`group flex w-[84vw] shrink-0 snap-start flex-col justify-between rounded-[34px] p-6 sm:w-[370px] sm:p-7 lg:w-[400px] ${styles.card}`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span
                      className={`inline-block rounded-full px-3.5 py-1 text-xs font-bold ${styles.badge}`}
                    >
                      {servicio.categoria}
                    </span>
                    <span
                      className={`font-display text-sm font-extrabold opacity-70 ${styles.text}`}
                    >
                      {servicio.numero}
                    </span>
                  </div>

                  {/* Contenedor de imagen con aspect-ratio fijo y recorte orgánico quieto */}
                  <div
                    className={`relative mb-6 aspect-[4/3] w-full overflow-hidden bg-[#14213D]/5 ${shapeClass}`}
                  >
                    <motion.img
                      src={servicio.imagen}
                      alt={servicio.imagenAlt}
                      decoding="async"
                      draggable={false}
                      initial={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 1.06 }
                      }
                      animate={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 1, scale: 1 }
                      }
                      transition={{
                        duration: prefersReduced ? 0.2 : 0.6,
                        ease: REVEAL_EASE
                      }}
                      className="h-full w-full object-cover will-change-transform transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>

                  <h3
                    className={`font-display text-2xl font-extrabold sm:text-[1.75rem] ${styles.text}`}
                  >
                    {servicio.nombre}
                  </h3>

                  <motion.p
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, ease: REVEAL_EASE }}
                    className={`mt-3 text-sm leading-relaxed sm:text-[15px] ${styles.muted}`}
                  >
                    {servicio.descripcion}
                  </motion.p>
                </div>

                <div className="mt-6 pt-2">
                  <a
                    href={getServicioWhatsappUrl(servicio)}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => {
                      if (didDragRef.current) e.preventDefault();
                    }}
                    className={`inline-flex min-h-[46px] w-full items-center justify-center rounded-full px-5 text-sm font-bold transition-all duration-200 active:scale-95 ${styles.cta}`}
                  >
                    Consultar por WhatsApp →
                  </a>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Barra de progreso tipo cápsula + botones en mobile */}
      <div className="mx-auto mt-2 flex max-w-[1320px] items-center justify-between gap-5 px-5 md:px-10">
        <div
          aria-hidden="true"
          className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#14213D]/12"
        >
          <div
            className="h-full rounded-full bg-[#FF5A36] transition-[width] duration-200 ease-out"
            style={{ width: `${Math.max(14, progreso)}%` }}
          />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => scrollByDirection('prev')}
            aria-label="Servicio anterior"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14213D] text-base font-bold text-[#FFFDF5] active:scale-95"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollByDirection('next')}
            aria-label="Siguiente servicio"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14213D] text-base font-bold text-[#FFFDF5] active:scale-95"
          >
            →
          </button>
        </div>
      </div>

      {/* Cinta / Marquee secundario de refuerzo */}
      <div className="mt-14 overflow-hidden bg-[#14213D] py-4 text-[#FFFDF5]">
        <div className="animate-marquee items-center gap-6">
          {marqueeItems.map((item, index) => (
            <div
              key={`${item.id}-marquee-${index}`}
              className="flex shrink-0 items-center gap-6"
            >
              <span className="font-display text-lg font-bold tracking-tight sm:text-xl">
                {item.nombre}
              </span>
              <span
                className="inline-block h-2.5 w-2.5 rounded-full bg-[#FF5A36]"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
