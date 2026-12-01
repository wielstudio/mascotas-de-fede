'use client';

import { Reveal } from '@/components/motion/Reveal';
import { CLINICA, DIAS, HORARIOS, buildWhatsappUrl, telHref } from '@/lib/clinica';
import { useEstadoApertura } from '@/lib/openStatus';
import { PhoneIcon, WhatsAppIcon } from '@/components/Icons';

// Lunes primero, domingo al final
const ORDEN = [1, 2, 3, 4, 5, 6, 0];

export function Ubicacion() {
  const estado = useEstadoApertura();

  return (
    <section id="ubicacion" className="bg-navy py-20 text-cream md:py-28">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <Reveal>
              <span className="inline-block rounded-full bg-sky px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                Dónde estamos
              </span>
              <h2 className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.5rem)] font-extrabold">
                Vení a vernos a {CLINICA.barrio}
              </h2>
              <p className="mt-3 text-lg font-medium text-mint">
                {CLINICA.direccion}, {CLINICA.barrio} · {CLINICA.ciudad}
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <div id="horarios" className="mt-7 scroll-mt-28 rounded-[24px] bg-cream/[0.06] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold uppercase tracking-wider text-peach">Horarios de atención</p>
                  {estado && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        estado.abierto ? 'bg-[#2BB673]/20 text-[#7BE0AE]' : 'bg-coral/20 text-peach'
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${estado.abierto ? 'bg-[#2BB673]' : 'bg-coral'}`} />
                      {estado.etiqueta} · {estado.detalle}
                    </span>
                  )}
                </div>
                <ul className="mt-4 space-y-1">
                  {ORDEN.map((d) => {
                    const f = HORARIOS[d];
                    const hoy = estado?.diaHoy === d;
                    return (
                      <li
                        key={d}
                        aria-current={hoy ? 'date' : undefined}
                        className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2 text-sm sm:text-base ${
                          hoy ? 'bg-cream/10 font-bold' : ''
                        }`}
                      >
                        <span className={hoy ? '' : 'text-cream/80'}>
                          {DIAS[d]}
                          {hoy && <span className="ml-2 text-xs font-bold text-mint">Hoy</span>}
                        </span>
                        <span className={`tabular-nums ${f ? 'font-semibold' : 'text-cream/50'}`}>
                          {f ? `${f[0]} a ${f[1]} hs` : 'Cerrado'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={CLINICA.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-coral inline-flex min-h-[50px] items-center justify-center px-7 font-bold"
                >
                  Cómo llegar
                </a>
                <a
                  href={buildWhatsappUrl('Hola Las Mascotas de Fede, quiero hacer una consulta.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-cream/30 px-6 font-bold transition-colors hover:border-cream"
                >
                  <WhatsAppIcon size={18} /> WhatsApp
                </a>
                <a
                  href={telHref(CLINICA.telefonosFijos[0])}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border-2 border-cream/30 px-6 font-bold transition-colors hover:border-cream"
                >
                  <PhoneIcon size={18} /> {CLINICA.telefonosFijos[0]}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="h-[340px] w-full overflow-hidden rounded-[28px] bg-sky md:h-[520px]">
                <iframe
                  title={`Mapa de ubicación de ${CLINICA.nombre} en ${CLINICA.direccion}, ${CLINICA.barrio}`}
                  src={CLINICA.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
