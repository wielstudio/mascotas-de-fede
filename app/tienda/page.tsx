import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Catalogo } from '@/components/tienda/Catalogo';
import { CATEGORIAS, type CategoriaId } from '@/lib/productos';

export const metadata: Metadata = {
  title: 'Tienda',
  description:
    'Alimentos balanceados, farmacia veterinaria, accesorios e higiene para perros y gatos. Retirá en Vera 623, Villa Crespo, o pedí envío.',
};

export default async function TiendaPage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
  const { categoria } = await searchParams;
  const categoriaInicial = CATEGORIAS.some((c) => c.id === categoria) ? (categoria as CategoriaId) : undefined;

  return (
    <section className="pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <span className="inline-block rounded-full bg-peach px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            Farmacia y Pet Shop
          </span>
          <h1 className="font-display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold">
            Todo para tu mascota, <span className="text-coral">elegido por veterinarios.</span>
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
            Armá tu pedido, retiralo en la clínica o pedí envío a domicilio. Te confirmamos stock por WhatsApp antes de cobrarte.
          </p>
        </Reveal>

        <div className="mt-10">
          <Catalogo key={categoriaInicial ?? 'todas'} categoriaInicial={categoriaInicial} />
        </div>
      </div>
    </section>
  );
}
