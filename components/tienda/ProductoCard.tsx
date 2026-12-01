'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useCart } from '@/lib/cart';
import { formatARS, getCategoria, type Producto } from '@/lib/productos';
import { REVEAL_EASE } from '@/components/motion/Reveal';
import { PlusIcon } from '@/components/Icons';
import { ProductoVisual } from './ProductoVisual';
import { QtyStepper } from './QtyStepper';

const ESPECIE_LABEL = { perro: 'Perros', gato: 'Gatos', ambos: 'Perros y gatos' } as const;

export function ProductoCard({ producto }: { producto: Producto }) {
  const { agregar, cambiarCantidad, cantidadDe, listo } = useCart();
  const reduced = useReducedMotion();
  const cantidad = cantidadDe(producto.id);

  return (
    <motion.article
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: REVEAL_EASE }}
      className="group flex flex-col overflow-hidden rounded-[28px] border-2 border-navy/10 bg-cream transition-colors hover:border-navy/25"
    >
      <div className="relative">
        <ProductoVisual producto={producto} className="aspect-square w-full" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-cream px-3 py-1 text-[11px] font-bold">{getCategoria(producto.categoria).nombre}</span>
          {producto.destacado && (
            <span className="rounded-full bg-coral px-3 py-1 text-[11px] font-bold text-cream">Recomendado</span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted">{producto.marca}</p>
        <h3 className="font-display mt-1 text-xl font-extrabold">{producto.nombre}</h3>
        <p className="mt-1 text-sm font-medium">{producto.presentacion}</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">{producto.descripcion}</p>
        <p className="mt-2 text-xs font-semibold text-muted">Para {ESPECIE_LABEL[producto.especie].toLowerCase()}</p>
        {producto.requiereReceta && (
          <p className="mt-2 inline-flex self-start rounded-full bg-sky px-3 py-1 text-[11px] font-bold">
            Requiere receta veterinaria
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="font-display text-2xl font-extrabold">{formatARS(producto.precio)}</p>
          {listo && cantidad > 0 ? (
            <QtyStepper
              chico
              nombre={producto.nombre}
              cantidad={cantidad}
              onRestar={() => cambiarCantidad(producto.id, -1)}
              onSumar={() => cambiarCantidad(producto.id, 1)}
            />
          ) : (
            <button
              type="button"
              onClick={() => agregar(producto.id)}
              className="btn-coral inline-flex min-h-[44px] items-center gap-1.5 px-5 text-sm font-bold"
            >
              <PlusIcon size={14} /> Agregar
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
