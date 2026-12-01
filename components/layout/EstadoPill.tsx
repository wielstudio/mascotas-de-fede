'use client';

import Link from 'next/link';
import { useEstadoApertura } from '@/lib/openStatus';

/** Píldora "Abierto ahora / Cerrado" que lleva a los horarios. */
export function EstadoPill({ oscuro = false }: { oscuro?: boolean }) {
  const estado = useEstadoApertura();

  // Reserva el espacio mientras se calcula en el cliente para que el header no salte.
  if (!estado) return <span className="inline-block h-[34px] w-[150px]" aria-hidden="true" />;

  return (
    <Link
      href="/#horarios"
      title="Ver horarios"
      aria-label={`${estado.etiqueta}, ${estado.detalle}. Ver horarios`}
      className={`inline-flex min-h-[34px] items-center gap-2 rounded-full px-3.5 text-xs font-semibold transition-colors ${
        oscuro
          ? 'bg-cream/10 text-cream hover:bg-cream/15'
          : 'border border-navy/12 text-navy hover:border-navy/30'
      }`}
    >
      <span className="relative flex h-2 w-2">
        {estado.abierto && (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2BB673] opacity-60" />
        )}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${estado.abierto ? 'bg-[#2BB673]' : 'bg-coral'}`} />
      </span>
      <strong className="font-bold">{estado.etiqueta}</strong>
      <span className={oscuro ? 'text-mint' : 'text-muted'}>{estado.detalle}</span>
    </Link>
  );
}
