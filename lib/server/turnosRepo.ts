import 'server-only';
import { getServicioTurno, estaLibre, type Ocupado, type SolicitudTurno } from '@/lib/turnos';
import { listar, modificar, nuevoCodigo } from './store';

const ARCHIVO = 'turnos.json';

export interface Turno extends SolicitudTurno {
  codigo: string;
  duracion: number;
  estado: 'pendiente' | 'confirmado' | 'cancelado';
  creadoEn: string;
}

export async function ocupadosDelDia(fecha: string): Promise<Ocupado[]> {
  const turnos = await listar<Turno>(ARCHIVO);
  return turnos.filter((t) => t.fecha === fecha && t.estado !== 'cancelado').map((t) => ({ hora: t.hora, duracion: t.duracion }));
}

export class HorarioOcupadoError extends Error {}

/** Guarda el turno verificando en exclusiva que el horario siga libre. */
export function crearTurno(s: SolicitudTurno): Promise<Turno> {
  const duracion = getServicioTurno(s.servicioId)!.duracion;
  return modificar<Turno, Turno>(ARCHIVO, (turnos) => {
    const ocupados = turnos
      .filter((t) => t.fecha === s.fecha && t.estado !== 'cancelado')
      .map((t) => ({ hora: t.hora, duracion: t.duracion }));
    if (!estaLibre(s.hora, duracion, ocupados)) throw new HorarioOcupadoError();

    const turno: Turno = {
      codigo: nuevoCodigo('T'),
      servicioId: s.servicioId,
      fecha: s.fecha,
      hora: s.hora,
      duracion,
      nombre: s.nombre.trim(),
      telefono: s.telefono.trim(),
      email: s.email.trim(),
      mascota: s.mascota.trim(),
      especie: s.especie,
      notas: s.notas.trim().slice(0, 1000),
      estado: 'pendiente',
      creadoEn: new Date().toISOString(),
    };
    turnos.push(turno);
    return turno;
  });
}
