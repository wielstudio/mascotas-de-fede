'use client';

import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CLINICA, buildWhatsappUrl, telHref } from '@/lib/clinica';
import { CalendarIcon, ChevronDownIcon, PhoneIcon, WhatsAppIcon } from '@/components/Icons';

interface Opcion {
  id: string;
  label: string;
  hint: string;
  href: string;
  externo?: boolean;
  icon: ReactNode;
}

const OPCIONES: Opcion[] = [
  {
    id: 'online',
    label: 'Reservar online',
    hint: 'Elegí día y horario',
    href: '/turnos',
    icon: <CalendarIcon size={20} />,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    hint: CLINICA.whatsappDisplay,
    href: buildWhatsappUrl('Hola Las Mascotas de Fede, quiero sacar un turno para mi mascota.'),
    externo: true,
    icon: <WhatsAppIcon size={20} />,
  },
  {
    id: 'telefono',
    label: 'Llamar',
    hint: CLINICA.telefonosFijos[0],
    href: telHref(CLINICA.telefonosFijos[0]),
    externo: true,
    icon: <PhoneIcon size={20} />,
  },
];

/** Lista de formas de sacar turno (dropdown del header y menú móvil). */
export function TurnoOpciones({ onSelect, oscuro = false }: { onSelect?: () => void; oscuro?: boolean }) {
  return (
    <ul className="flex flex-col gap-1">
      {OPCIONES.map((o) => {
        const clase = `group flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors ${
          oscuro ? 'hover:bg-cream/10' : 'hover:bg-mint'
        }`;
        const contenido = (
          <>
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${
                oscuro ? 'bg-cream/10 text-cream' : 'bg-peach text-navy'
              }`}
            >
              {o.icon}
            </span>
            <span className="flex min-w-0 flex-col">
              <strong className="text-[15px] font-bold leading-tight">{o.label}</strong>
              <small className={`text-xs ${oscuro ? 'text-mint' : 'text-muted'}`}>{o.hint}</small>
            </span>
            <span aria-hidden="true" className="ml-auto transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </>
        );
        return (
          <li key={o.id}>
            {o.externo ? (
              <a href={o.href} target="_blank" rel="noopener noreferrer" className={clase} onClick={onSelect}>
                {contenido}
              </a>
            ) : (
              <Link href={o.href} className={clase} onClick={onSelect}>
                {contenido}
              </Link>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Botón "Sacar turno": con mouse se despliega al pasar por encima y el clic va directo a /turnos.
 * En pantallas táctiles el primer toque abre el menú.
 */
export function TurnoMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const canHover = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const openNow = () => {
    clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 160);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={() => canHover() && openNow()}
      onMouseLeave={() => canHover() && closeSoon()}
      onBlur={(e) => !wrapRef.current?.contains(e.relatedTarget as Node) && closeSoon()}
    >
      <Link
        href="/turnos"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="turno-dropdown"
        onFocus={(e) => e.currentTarget.matches(':focus-visible') && openNow()}
        onClick={(e) => {
          if (!canHover()) {
            e.preventDefault();
            setOpen((o) => !o);
          } else {
            setOpen(false);
          }
        }}
        className="btn-coral inline-flex min-h-[44px] items-center gap-2 px-6 text-sm font-semibold"
      >
        Sacar turno
        <ChevronDownIcon className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </Link>

      {/* pt-2 hace de puente invisible para que el hover no se corte al bajar el mouse */}
      <div
        id="turno-dropdown"
        inert={!open}
        className={`absolute right-0 top-full z-50 w-[290px] pt-2 transition-all duration-200 ease-[var(--ease-reveal)] ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        <div className="rounded-[24px] border border-navy/10 bg-cream p-2 shadow-[0_18px_40px_-18px_rgba(20,33,61,0.35)]">
          <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-muted">
            Sacá tu turno por
          </p>
          <TurnoOpciones onSelect={() => setOpen(false)} />
        </div>
      </div>
    </div>
  );
}
