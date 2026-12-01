'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { CATEGORIAS, ESPECIES, PRODUCTOS, type CategoriaId, type Especie } from '@/lib/productos';
import { ProductoCard } from './ProductoCard';

type OrdenPrecio = 'destacados' | 'menor' | 'mayor';

export function Catalogo({ categoriaInicial }: { categoriaInicial?: CategoriaId }) {
  const searchParams = useSearchParams();
  const catParam = searchParams.get('categoria');
  const catValida = CATEGORIAS.some((c) => c.id === catParam) ? (catParam as CategoriaId) : undefined;
  const [categoria, setCategoria] = useState<CategoriaId | 'todas'>(categoriaInicial ?? catValida ?? 'todas');
  const [especie, setEspecie] = useState<Especie | 'todas'>('todas');
  const [orden, setOrden] = useState<OrdenPrecio>('destacados');
  const [busqueda, setBusqueda] = useState('');

  useEffect(() => {
    if (catValida) setCategoria(catValida);
  }, [catValida]);

  const productos = useMemo(() => {
    const q = busqueda
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '');
    const filtrados = PRODUCTOS.filter((p) => {
      if (categoria !== 'todas' && p.categoria !== categoria) return false;
      if (especie !== 'todas' && p.especie !== especie && p.especie !== 'ambos') return false;
      if (!q) return true;
      const texto = `${p.nombre} ${p.marca} ${p.presentacion} ${p.descripcion}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '');
      return texto.includes(q);
    });
    if (orden === 'menor') return [...filtrados].sort((a, b) => a.precio - b.precio);
    if (orden === 'mayor') return [...filtrados].sort((a, b) => b.precio - a.precio);
    return filtrados;
  }, [categoria, especie, orden, busqueda]);

  const conteoCategoria = (id: CategoriaId | 'todas') =>
    id === 'todas' ? PRODUCTOS.length : PRODUCTOS.filter((p) => p.categoria === id).length;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Barra lateral izquierda de categorías */}
      <aside aria-label="Categorías de la tienda" className="lg:sticky lg:top-[132px] lg:col-span-3">
        <div className="rounded-[26px] border-2 border-navy/10 bg-peach/45 p-4 sm:p-5">
          <p className="px-2 text-xs font-bold uppercase tracking-wider text-muted">Categorías</p>
          <div
            className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0"
            role="group"
            aria-label="Categoría"
          >
            <button
              type="button"
              aria-pressed={categoria === 'todas'}
              onClick={() => setCategoria('todas')}
              className={`flex min-h-[44px] shrink-0 items-center justify-between gap-3 rounded-2xl px-4 text-sm font-bold transition-colors ${
                categoria === 'todas' ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-mint'
              }`}
            >
              <span>Todos los productos</span>
              <span className={`text-xs ${categoria === 'todas' ? 'text-cream/75' : 'text-muted'}`}>
                {conteoCategoria('todas')}
              </span>
            </button>
            {CATEGORIAS.map((c) => {
              const activo = categoria === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={activo}
                  onClick={() => setCategoria(c.id)}
                  className={`flex min-h-[44px] shrink-0 items-center justify-between gap-3 rounded-2xl px-4 text-sm font-bold transition-colors ${
                    activo ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-mint'
                  }`}
                >
                  <span>{c.nombre}</span>
                  <span className={`text-xs ${activo ? 'text-cream/75' : 'text-muted'}`}>
                    {conteoCategoria(c.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Contenido principal: filtros secundarios y grilla de productos */}
      <div className="lg:col-span-9">
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex rounded-full bg-navy/5 p-1" role="group" aria-label="Especie">
            {ESPECIES.map((e) => (
              <button
                key={e.id}
                type="button"
                aria-pressed={especie === e.id}
                onClick={() => setEspecie(e.id)}
                className={`min-h-[36px] flex-1 rounded-full px-4 text-sm font-bold transition-colors ${
                  especie === e.id ? 'bg-cream text-navy shadow-sm' : 'text-muted hover:text-navy'
                }`}
              >
                {e.nombre}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <select
              value={orden}
              onChange={(e) => setOrden(e.target.value as OrdenPrecio)}
              aria-label="Ordenar por precio"
              className="min-h-[44px] rounded-full border-2 border-navy/15 bg-cream px-4 text-sm font-bold text-navy outline-none transition-colors focus:border-navy"
            >
              <option value="destacados">Orden: Destacados</option>
              <option value="menor">Precio: menor a mayor</option>
              <option value="mayor">Precio: mayor a menor</option>
            </select>
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar producto o marca"
              aria-label="Buscar producto o marca"
              className="min-h-[44px] w-full rounded-full border-2 border-navy/15 bg-cream px-5 text-sm outline-none transition-colors focus:border-navy sm:w-56"
            />
          </div>
        </div>

        <p className="mt-5 text-sm text-muted" aria-live="polite">
          {productos.length} {productos.length === 1 ? 'producto' : 'productos'}
        </p>

        {productos.length === 0 ? (
          <div className="mt-6 rounded-[28px] bg-peach p-10 text-center">
            <p className="font-display text-2xl font-extrabold">No encontramos ese producto</p>
            <p className="mt-2 text-muted">Probá con otra búsqueda o preguntanos por WhatsApp: si no lo tenemos, lo conseguimos.</p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {productos.map((p) => (
                <ProductoCard key={p.id} producto={p} />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
