'use client';

import { useEffect, useState } from 'react';
import { DIAS, HORARIOS } from './clinica';
import { ahoraEnClinica, toMin } from './tiempo';

export interface EstadoApertura {
  abierto: boolean;
  diaHoy: number;
  etiqueta: string;
  detalle: string;
}

export function getEstadoApertura(date = new Date()): EstadoApertura {
  const { dia, minutos } = ahoraEnClinica(date);
  const hoy = HORARIOS[dia];

  if (hoy && minutos >= toMin(hoy[0]) && minutos < toMin(hoy[1])) {
    return { abierto: true, diaHoy: dia, etiqueta: 'Abierto ahora', detalle: `hasta las ${hoy[1]}` };
  }

  let detalle = 'sin horarios';
  if (hoy && minutos < toMin(hoy[0])) {
    detalle = `abre hoy a las ${hoy[0]}`;
  } else {
    for (let i = 1; i <= 7; i++) {
      const d = (dia + i) % 7;
      const f = HORARIOS[d];
      if (f) {
        detalle = i === 1 ? `abre mañana a las ${f[0]}` : `abre el ${DIAS[d].toLowerCase()} a las ${f[0]}`;
        break;
      }
    }
  }
  return { abierto: false, diaHoy: dia, etiqueta: 'Cerrado', detalle };
}

/** Se calcula solo en el cliente (evita desajustes de hidratación) y se refresca cada 30 s. */
export function useEstadoApertura(): EstadoApertura | null {
  const [estado, setEstado] = useState<EstadoApertura | null>(null);
  useEffect(() => {
    const tick = () => setEstado(getEstadoApertura());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return estado;
}
