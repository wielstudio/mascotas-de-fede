/** Utilidades de fecha/hora en la zona de la clínica (sirven en cliente y servidor). */
import { HORARIOS, HORARIO_ZONA } from './clinica';

export const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

export const toHHMM = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Fecha (YYYY-MM-DD), día de la semana y minutos del día en Buenos Aires. */
export function ahoraEnClinica(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: HORARIO_ZONA,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return {
    fecha: `${get('year')}-${get('month')}-${get('day')}`,
    dia: WEEKDAYS.indexOf(get('weekday')),
    minutos: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

/** Día de la semana (0 = domingo) de una fecha YYYY-MM-DD, sin depender de la zona horaria. */
export function diaDeSemana(fecha: string): number {
  const [y, m, d] = fecha.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}

/** Suma días a una fecha YYYY-MM-DD. */
export function sumarDias(fecha: string, dias: number): string {
  const [y, m, d] = fecha.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + dias)).toISOString().slice(0, 10);
}

export function esFechaValida(fecha: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const [y, m, d] = fecha.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m - 1 && dt.getUTCDate() === d;
}

/** "martes 3 de diciembre" */
export function formatearFecha(fecha: string, opciones: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) {
  const [y, m, d] = fecha.split('-').map(Number);
  return new Intl.DateTimeFormat('es-AR', { ...opciones, timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, d)));
}

export function franjaDelDia(fecha: string) {
  return HORARIOS[diaDeSemana(fecha)];
}
