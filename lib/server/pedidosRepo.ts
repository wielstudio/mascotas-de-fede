import 'server-only';
import type { DatosPedido, Entrega, MedioPago } from '@/lib/cart';
import { getProducto } from '@/lib/productos';
import { modificar, nuevoCodigo } from './store';

const ARCHIVO = 'pedidos.json';
const ENTREGAS: Entrega[] = ['retiro', 'envio'];
const PAGOS: MedioPago[] = ['Efectivo', 'Transferencia', 'Mercado Pago'];
const MAX_UNIDADES = 50;

export interface LineaPedido {
  id: string;
  nombre: string;
  precioUnitario: number;
  cantidad: number;
  subtotal: number;
}

export interface Pedido extends DatosPedido {
  codigo: string;
  lineas: LineaPedido[];
  total: number;
  estado: 'nuevo' | 'confirmado' | 'entregado' | 'cancelado';
  creadoEn: string;
}

export interface SolicitudPedido {
  items: { id: string; cantidad: number }[];
  datos: DatosPedido;
}

/**
 * Valida el pedido y recalcula precios con el catálogo del servidor
 * (nunca se confía en los precios que manda el navegador).
 */
export function validarPedido(body: unknown): { error: string } | { lineas: LineaPedido[]; total: number; datos: DatosPedido } {
  const b = body as Partial<SolicitudPedido> | null;
  if (!b || !Array.isArray(b.items) || b.items.length === 0) return { error: 'El carrito está vacío.' };

  const lineas: LineaPedido[] = [];
  for (const it of b.items) {
    const producto = typeof it?.id === 'string' ? getProducto(it.id) : undefined;
    if (!producto) return { error: 'Hay un producto que ya no está disponible. Actualizá la página.' };
    if (!Number.isInteger(it.cantidad) || it.cantidad < 1 || it.cantidad > MAX_UNIDADES) {
      return { error: `La cantidad de ${producto.nombre} no es válida.` };
    }
    lineas.push({
      id: producto.id,
      nombre: `${producto.nombre} ${producto.marca} — ${producto.presentacion}`,
      precioUnitario: producto.precio,
      cantidad: it.cantidad,
      subtotal: producto.precio * it.cantidad,
    });
  }

  const d = (b.datos ?? {}) as Partial<DatosPedido>;
  const texto = (v: unknown, max = 200) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const datos: DatosPedido = {
    nombre: texto(d.nombre, 120),
    telefono: texto(d.telefono, 40),
    entrega: ENTREGAS.includes(d.entrega as Entrega) ? (d.entrega as Entrega) : 'retiro',
    direccion: texto(d.direccion, 300),
    pago: PAGOS.includes(d.pago as MedioPago) ? (d.pago as MedioPago) : 'Efectivo',
    notas: texto(d.notas, 1000),
  };
  if (!datos.nombre) return { error: 'Contanos tu nombre para preparar el pedido.' };
  if (datos.entrega === 'envio' && !datos.direccion) return { error: 'Ingresá la dirección de envío.' };

  return { lineas, total: lineas.reduce((s, l) => s + l.subtotal, 0), datos };
}

export function crearPedido(lineas: LineaPedido[], total: number, datos: DatosPedido): Promise<Pedido> {
  return modificar<Pedido, Pedido>(ARCHIVO, (pedidos) => {
    const pedido: Pedido = {
      codigo: nuevoCodigo('P'),
      ...datos,
      lineas,
      total,
      estado: 'nuevo',
      creadoEn: new Date().toISOString(),
    };
    pedidos.push(pedido);
    return pedido;
  });
}
