/**
 * Reglas de la agenda de turnos. Se usan en el cliente (para mostrar horarios)
 * y en el servidor (para validar antes de guardar), así nunca se contradicen.
 */
import { ahoraEnClinica, esFechaValida, franjaDelDia, sumarDias, toHHMM, toMin } from './tiempo';

export type EspecieMascota = 'Perro' | 'Gato' | 'Otro';
export const ESPECIES_MASCOTA: EspecieMascota[] = ['Perro', 'Gato', 'Otro'];

export interface ServicioTurno {
  id: string;
  nombre: string;
  descripcion: string;
  duracion: number; // minutos
  /** [PLACEHOLDER_PRECIOS] Precio orientativo de la consulta; `null` = se cotiza en la clínica. */
  precioDesde: number | null;
  color: 'mint' | 'peach' | 'sky';
}

export const SERVICIOS_TURNO: ServicioTurno[] = [
  {
    id: 'clinica-veterinaria',
    nombre: 'Consulta clínica',
    descripcion: 'Chequeo general, diagnóstico y tratamiento.',
    duracion: 30,
    precioDesde: 25000,
    color: 'mint',
  },
  {
    id: 'vacunacion',
    nombre: 'Vacunación y desparasitación',
    descripcion: 'Calendario al día con control clínico incluido.',
    duracion: 30,
    precioDesde: 18000,
    color: 'mint',
  },
  {
    id: 'ecografias',
    nombre: 'Ecografía',
    descripcion: 'Abdominal o gestacional, en la clínica.',
    duracion: 60,
    precioDesde: 42000,
    color: 'sky',
  },
  {
    id: 'electrocardiogramas',
    nombre: 'Electrocardiograma',
    descripcion: 'Evaluación cardiológica y prequirúrgica.',
    duracion: 30,
    precioDesde: 35000,
    color: 'sky',
  },
  {
    id: 'cirugias',
    nombre: 'Consulta prequirúrgica',
    descripcion: 'Evaluación y estudios antes de una cirugía programada.',
    duracion: 30,
    precioDesde: null,
    color: 'peach',
  },
  {
    id: 'peluqueria',
    nombre: 'Peluquería',
    descripcion: 'Corte de raza, higiénico o a tijera.',
    duracion: 90,
    precioDesde: 30000,
    color: 'peach',
  },
  {
    id: 'banos-mascotas',
    nombre: 'Baño sanitario',
    descripcion: 'Baño con productos dermatológicos, uñas y oídos.',
    duracion: 60,
    precioDesde: 22000,
    color: 'peach',
  },
];

export function getServicioTurno(id: string | undefined | null): ServicioTurno | undefined {
  return SERVICIOS_TURNO.find((s) => s.id === id);
}

/** Cuántos días hacia adelante se puede reservar. */
export const DIAS_RESERVABLES = 21;
/** Intervalo entre horarios de inicio. */
export const PASO_MINUTOS = 30;
/** Anticipación mínima para reservar en el día (minutos). */
export const ANTICIPACION_MINIMA = 60;

/** Horarios de inicio posibles para un servicio en una fecha (sin descontar los ocupados). */
export function horariosDelDia(fecha: string, duracion: number, ahora = ahoraEnClinica()): string[] {
  const franja = franjaDelDia(fecha);
  if (!franja) return [];
  const abre = toMin(franja[0]);
  const cierra = toMin(franja[1]);
  const minimo = fecha === ahora.fecha ? ahora.minutos + ANTICIPACION_MINIMA : -1;
  if (fecha < ahora.fecha) return [];

  const lista: string[] = [];
  for (let t = abre; t + duracion <= cierra; t += PASO_MINUTOS) {
    if (t >= minimo) lista.push(toHHMM(t));
  }
  return lista;
}

/** Próximos días reservables (incluye días cerrados para poder mostrarlos deshabilitados). */
export function proximosDias(ahora = ahoraEnClinica()): string[] {
  return Array.from({ length: DIAS_RESERVABLES }, (_, i) => sumarDias(ahora.fecha, i));
}

export interface Ocupado {
  hora: string;
  duracion: number;
}

/** Un horario está libre si no se superpone con ningún turno ya tomado ese día. */
export function estaLibre(hora: string, duracion: number, ocupados: Ocupado[]): boolean {
  const ini = toMin(hora);
  const fin = ini + duracion;
  return ocupados.every((o) => {
    const oIni = toMin(o.hora);
    return fin <= oIni || ini >= oIni + o.duracion;
  });
}

export interface SolicitudTurno {
  servicioId: string;
  fecha: string;
  hora: string;
  nombre: string;
  telefono: string;
  email: string;
  mascota: string;
  especie: EspecieMascota;
  notas: string;
}

/** Validación compartida. Devuelve un mensaje de error o null si está todo bien. */
export function validarTurno(s: Partial<SolicitudTurno>, ahora = ahoraEnClinica()): string | null {
  const servicio = getServicioTurno(s.servicioId);
  if (!servicio) return 'Elegí un servicio.';
  if (!s.fecha || !esFechaValida(s.fecha)) return 'Elegí un día.';
  if (s.fecha > sumarDias(ahora.fecha, DIAS_RESERVABLES - 1)) return 'Ese día todavía no está habilitado.';
  if (!s.hora || !horariosDelDia(s.fecha, servicio.duracion, ahora).includes(s.hora)) return 'Elegí un horario disponible.';
  if (!s.nombre?.trim()) return 'Ingresá tu nombre.';
  if (!s.telefono?.trim() || s.telefono.replace(/\D/g, '').length < 8) return 'Ingresá un teléfono válido.';
  if (s.email?.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim())) return 'El email no parece válido.';
  if (!s.mascota?.trim()) return 'Ingresá el nombre de tu mascota.';
  if (!s.especie || !ESPECIES_MASCOTA.includes(s.especie)) return 'Elegí la especie.';
  return null;
}
