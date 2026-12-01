import Image from 'next/image';
import { getCategoria, type CategoriaId, type Producto } from '@/lib/productos';
import { assetPath } from '@/lib/assets';

const FONDOS = { mint: 'bg-mint', peach: 'bg-peach', sky: 'bg-sky' } as const;

/** Íconos de línea por categoría (se usan mientras no haya foto real del producto). */
function IconoCategoria({ categoria, className }: { categoria: CategoriaId; className?: string }) {
  const comun = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2.6,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };
  switch (categoria) {
    case 'alimentos':
      return (
        <svg {...comun}>
          <path d="M8 34h48l-4 14a6 6 0 0 1-5.8 4.5H17.8A6 6 0 0 1 12 48z" />
          <path d="M14 34c0-8 8-14 18-14s18 6 18 14" />
          <circle cx="24" cy="27" r="2" fill="currentColor" />
          <circle cx="33" cy="24" r="2" fill="currentColor" />
          <circle cx="41" cy="28" r="2" fill="currentColor" />
        </svg>
      );
    case 'farmacia':
      return (
        <svg {...comun}>
          <rect x="9" y="22" width="46" height="20" rx="10" transform="rotate(-35 32 32)" />
          <path d="M26.3 23.8l11.4 16.4" />
        </svg>
      );
    case 'accesorios':
      return (
        <svg {...comun}>
          <path d="M20 22a7 7 0 1 1-7 7l7-7zM44 22a7 7 0 1 0 7 7l-7-7zM20 42a7 7 0 1 0-7-7M44 42a7 7 0 1 1 7-7" />
          <path d="M20 22h24M20 42h24" />
        </svg>
      );
    case 'higiene':
      return (
        <svg {...comun}>
          <path d="M24 18h16v6l4 6v20a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V30l4-6z" />
          <path d="M28 18v-6h8v6M20 36h24" />
          <circle cx="48" cy="14" r="3" />
          <circle cx="54" cy="22" r="2" />
        </svg>
      );
  }
}

function HuellaDecor({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="currentColor" className={className} aria-hidden="true">
      <ellipse cx="20" cy="27" rx="8" ry="7" />
      <ellipse cx="9" cy="17" rx="3.6" ry="4.6" />
      <ellipse cx="16" cy="10" rx="3.6" ry="4.6" />
      <ellipse cx="24" cy="10" rx="3.6" ry="4.6" />
      <ellipse cx="31" cy="17" rx="3.6" ry="4.6" />
    </svg>
  );
}

export function ProductoVisual({ producto, className = '' }: { producto: Producto; className?: string }) {
  const cat = getCategoria(producto.categoria);

  if (producto.imagen) {
    return (
      <div className={`relative overflow-hidden bg-white ${className}`}>
        <Image src={assetPath(producto.imagen)} alt={producto.nombre} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-contain p-1.5" />
      </div>
    );
  }

  return (
    <div className={`relative grid place-items-center overflow-hidden text-navy ${FONDOS[cat.color]} ${className}`}>
      <HuellaDecor className="absolute -right-3 -top-3 h-16 w-16 rotate-12 opacity-[0.07]" />
      <HuellaDecor className="absolute -bottom-4 -left-2 h-12 w-12 -rotate-12 opacity-[0.07]" />
      <IconoCategoria categoria={producto.categoria} className="h-[42%] w-[42%] max-h-24 max-w-24" />
    </div>
  );
}
