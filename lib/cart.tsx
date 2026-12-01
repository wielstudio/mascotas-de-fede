'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { CLINICA } from './clinica';
import { formatARS, getProducto, type Producto } from './productos';

const STORAGE_KEY = 'lmf-carrito-v1';

export interface ItemCarrito {
  id: string;
  cantidad: number;
}

/** Ítem con los datos del producto ya resueltos desde el catálogo (precio siempre actualizado). */
export interface LineaCarrito extends ItemCarrito {
  producto: Producto;
  subtotal: number;
}

export type Entrega = 'retiro' | 'envio';
export type MedioPago = 'Efectivo' | 'Transferencia' | 'Mercado Pago';

export interface DatosPedido {
  nombre: string;
  telefono: string;
  entrega: Entrega;
  direccion: string;
  pago: MedioPago;
  notas: string;
}

interface CartValue {
  lineas: LineaCarrito[];
  cantidadTotal: number;
  total: number;
  listo: boolean;
  abierto: boolean;
  abrir: () => void;
  cerrar: () => void;
  agregar: (id: string, cantidad?: number) => void;
  cambiarCantidad: (id: string, delta: number) => void;
  quitar: (id: string) => void;
  vaciar: () => void;
  cantidadDe: (id: string) => number;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [abierto, setAbierto] = useState(false);
  const [listo, setListo] = useState(false);
  const cargado = useRef(false);

  // Se lee localStorage recién en el cliente para no romper la hidratación.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) {
        setItems(
          parsed.filter(
            (x): x is ItemCarrito =>
              typeof x?.id === 'string' && Number.isInteger(x?.cantidad) && x.cantidad > 0 && !!getProducto(x.id)
          )
        );
      }
    } catch {
      // carrito corrupto: se empieza vacío
    }
    cargado.current = true;
    setListo(true);
  }, []);

  useEffect(() => {
    if (!cargado.current) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // sin espacio o modo privado: se ignora
    }
  }, [items]);

  const agregar = useCallback((id: string, cantidad = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((x) => x.id === id);
      if (i === -1) return [...prev, { id, cantidad }];
      const next = [...prev];
      next[i] = { ...next[i], cantidad: next[i].cantidad + cantidad };
      return next;
    });
  }, []);

  const cambiarCantidad = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev.map((x) => (x.id === id ? { ...x, cantidad: x.cantidad + delta } : x)).filter((x) => x.cantidad > 0)
    );
  }, []);

  const quitar = useCallback((id: string) => setItems((prev) => prev.filter((x) => x.id !== id)), []);
  const vaciar = useCallback(() => setItems([]), []);
  const abrir = useCallback(() => setAbierto(true), []);
  const cerrar = useCallback(() => setAbierto(false), []);

  const lineas = useMemo<LineaCarrito[]>(
    () =>
      items.flatMap((it) => {
        const producto = getProducto(it.id);
        return producto ? [{ ...it, producto, subtotal: producto.precio * it.cantidad }] : [];
      }),
    [items]
  );

  const value = useMemo<CartValue>(() => {
    const cantidadTotal = lineas.reduce((s, l) => s + l.cantidad, 0);
    const total = lineas.reduce((s, l) => s + l.subtotal, 0);
    return {
      lineas,
      cantidadTotal,
      total,
      listo,
      abierto,
      abrir,
      cerrar,
      agregar,
      cambiarCantidad,
      quitar,
      vaciar,
      cantidadDe: (id) => items.find((x) => x.id === id)?.cantidad ?? 0,
    };
  }, [lineas, items, listo, abierto, abrir, cerrar, agregar, cambiarCantidad, quitar, vaciar]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart se usa dentro de <CartProvider>');
  return ctx;
}

/** Arma el mensaje de WhatsApp con el detalle del pedido. */
export function buildPedidoWhatsappUrl(lineas: LineaCarrito[], total: number, datos: DatosPedido, codigo?: string) {
  const texto = [
    `¡Hola ${CLINICA.nombre}! Quiero hacer este pedido${codigo ? ` (#${codigo})` : ''}:`,
    '',
    '*Productos:*',
    ...lineas.map(
      (l) =>
        `• ${l.cantidad}x ${l.producto.nombre} ${l.producto.marca} — ${l.producto.presentacion} (${formatARS(l.subtotal)})${
          l.producto.requiereReceta ? ' [requiere receta]' : ''
        }`
    ),
    '',
    `*Total:* ${formatARS(total)}`,
    `*Nombre:* ${datos.nombre.trim()}`,
    datos.telefono.trim() ? `*Teléfono:* ${datos.telefono.trim()}` : '',
    `*Entrega:* ${
      datos.entrega === 'envio' ? `Envío a ${datos.direccion.trim()}` : `Retiro en ${CLINICA.direccion}, ${CLINICA.barrio}`
    }`,
    `*Pago:* ${datos.pago}`,
    datos.notas.trim() ? `*Notas:* ${datos.notas.trim()}` : '',
  ]
    .filter((l, i, arr) => l !== '' || arr[i - 1] !== '')
    .join('\n');

  return `https://wa.me/${CLINICA.whatsappNumero}?text=${encodeURIComponent(texto)}`;
}
