import type { NextRequest } from 'next/server';
import { esFechaValida } from '@/lib/tiempo';
import { ocupadosDelDia } from '@/lib/server/turnosRepo';

export const runtime = 'nodejs';

/** GET /api/turnos/disponibilidad?fecha=YYYY-MM-DD → horarios ya tomados ese día (sin datos personales). */
export async function GET(request: NextRequest) {
  const fecha = request.nextUrl.searchParams.get('fecha') ?? '';
  if (!esFechaValida(fecha)) return Response.json({ error: 'Fecha inválida.' }, { status: 400 });

  const ocupados = await ocupadosDelDia(fecha);
  return Response.json({ fecha, ocupados }, { headers: { 'Cache-Control': 'no-store' } });
}
