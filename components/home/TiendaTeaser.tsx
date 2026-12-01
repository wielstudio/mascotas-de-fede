import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { ProductoCard } from '@/components/tienda/ProductoCard';
import { CATEGORIAS, PRODUCTOS } from '@/lib/productos';

const FONDOS = { mint: 'bg-mint', peach: 'bg-peach', sky: 'bg-sky' } as const;

/** Adelanto de la tienda en la home: categorías + productos recomendados. */
export function TiendaTeaser() {
  const destacados = PRODUCTOS.filter((p) => p.destacado).slice(0, 4);

  return (
    <section id="tienda" className="py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.25rem,4.8vw,3.9rem)] font-extrabold">
                La tienda de <span className="text-coral">la clínica</span>
              </h2>
              <p className="mt-3 max-w-[54ch] text-base text-muted md:text-lg">
                Alimentos, farmacia, accesorios e higiene. Armá tu carrito y retiralo en Vera 623 o pedí envío.
              </p>
            </div>
            <Link href="/tienda" className="btn-navy-outline inline-flex min-h-[48px] items-center justify-center px-6 font-bold">
              Ver toda la tienda →
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {CATEGORIAS.map((c) => (
              <Link
                key={c.id}
                href={`/tienda?categoria=${c.id}`}
                className={`group flex min-h-[84px] items-center justify-between rounded-[22px] px-5 font-display text-lg font-extrabold transition-transform duration-300 ease-[var(--ease-tactile)] hover:-translate-y-0.5 ${FONDOS[c.color]}`}
              >
                {c.nombre}
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {destacados.map((p) => (
            <ProductoCard key={p.id} producto={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
