import { crearPedido, validarPedido } from '@/lib/server/pedidosRepo';

export const runtime = 'nodejs';

/** Registra un pedido de la tienda. Los precios se recalculan con el catálogo del servidor. */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Solicitud inválida.' }, { status: 400 });
  }

  const r = validarPedido(body);
  if ('error' in r) return Response.json({ error: r.error }, { status: 400 });

  try {
    const pedido = await crearPedido(r.lineas, r.total, r.datos);
    return Response.json({ ok: true, codigo: pedido.codigo, total: pedido.total }, { status: 201 });
  } catch (e) {
    console.error('[api/pedidos]', e);
    return Response.json({ error: 'No pudimos registrar el pedido. Probá de nuevo o escribinos por WhatsApp.' }, { status: 500 });
  }
}
