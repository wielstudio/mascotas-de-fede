import { validarTurno, type SolicitudTurno } from '@/lib/turnos';
import { crearTurno, HorarioOcupadoError } from '@/lib/server/turnosRepo';

export const runtime = 'nodejs';

/** Reserva un turno. Valida con las mismas reglas que el formulario y verifica que el horario siga libre. */
export async function POST(request: Request) {
  let body: Partial<SolicitudTurno>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const solicitud: SolicitudTurno = {
    servicioId: String(body.servicioId ?? ''),
    fecha: String(body.fecha ?? ''),
    hora: String(body.hora ?? ''),
    nombre: String(body.nombre ?? '').slice(0, 120),
    telefono: String(body.telefono ?? '').slice(0, 40),
    email: String(body.email ?? '').slice(0, 160),
    mascota: String(body.mascota ?? '').slice(0, 80),
    especie: body.especie as SolicitudTurno['especie'],
    notas: String(body.notas ?? ''),
  };

  const error = validarTurno(solicitud);
  if (error) return Response.json({ error }, { status: 400 });

  try {
    const turno = await crearTurno(solicitud);
    return Response.json({ ok: true, codigo: turno.codigo }, { status: 201 });
  } catch (e) {
    if (e instanceof HorarioOcupadoError) {
      return Response.json({ error: 'Ese horario se acaba de ocupar. Elegí otro, por favor.', ocupado: true }, { status: 409 });
    }
    console.error('[api/turnos]', e);
    return Response.json({ error: 'No pudimos guardar el turno. Probá de nuevo o escribinos por WhatsApp.' }, { status: 500 });
  }
}
