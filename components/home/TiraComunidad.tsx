import Image from 'next/image';
import { assetPath } from '@/lib/assets';

interface FotoComunidad {
  id: string;
  imagen: string;
  alt: string;
  forma: 'capsula' | 'circulo' | 'redondeado' | 'arco';
}

const TIRA_COMUNIDAD: FotoComunidad[] = [
  {
    id: 'com-1',
    imagen: '/scraped/instagram/posts/2024-02-05_C2-mTqnPe8Y.webp',
    alt: 'Bulldog francés sonriendo en Las Mascotas de Fede',
    forma: 'arco'
  },
  {
    id: 'com-2',
    imagen: '/scraped/instagram/posts/2024-03-14_C4gEPXes4Pk.webp',
    alt: 'Gato paciente en el consultorio veterinario',
    forma: 'circulo'
  },
  {
    id: 'com-3',
    imagen: '/scraped/instagram/posts/2024-02-05_C2-mX7CvVyc.webp',
    alt: 'Cachorro bulldog inglés en brazos',
    forma: 'redondeado'
  },
  {
    id: 'com-4',
    imagen: '/scraped/instagram/reels/2024-02-05_C2-mLLPPguB.jpg',
    alt: 'Gata descansando junto a los alimentos balanceados',
    forma: 'capsula'
  },
  {
    id: 'com-5',
    imagen: '/scraped/instagram/reels/2022-11-26_ClcF14UA-Lj.jpg',
    alt: 'Gato esperando en la entrada del local',
    forma: 'circulo'
  },
  {
    id: 'com-6',
    imagen: '/scraped/website/banner-local.png',
    alt: 'Frente de la veterinaria Las Mascotas de Fede en Vera 623',
    forma: 'arco'
  }
];



function getShapeClass(forma: FotoComunidad['forma']): string {
  switch (forma) {
    case 'arco':
      return 'rounded-t-full rounded-b-[28px] w-[190px] h-[230px] sm:w-[220px] sm:h-[260px]';
    case 'circulo':
      return 'rounded-full w-[200px] h-[200px] sm:w-[230px] sm:h-[230px]';
    case 'capsula':
      return 'rounded-full w-[170px] h-[230px] sm:w-[195px] sm:h-[260px]';
    case 'redondeado':
    default:
      return 'rounded-[32px] w-[220px] h-[210px] sm:w-[250px] sm:h-[230px]';
  }
}

export function TiraComunidad() {
  const items = [...TIRA_COMUNIDAD, ...TIRA_COMUNIDAD];

  return (
    <section
      aria-label="Pacientes y comunidad de Las Mascotas de Fede"
      className="overflow-hidden bg-cream py-10 md:py-14"
    >
      <div className="mb-8 px-5 text-center md:px-10">
        <p className="font-display text-lg font-bold text-navy sm:text-xl">
          Perros y gatos felices en Villa Crespo{' '}
          <span className="text-coral">·</span> Cuidado real todos los días
        </p>
      </div>

      <div className="animate-marquee items-center gap-5 px-4 sm:gap-7">
        {items.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className={`group relative shrink-0 overflow-hidden bg-peach ${getShapeClass(
              item.forma
            )}`}
          >
            <Image
              src={assetPath(item.imagen)}
              alt={idx < TIRA_COMUNIDAD.length ? item.alt : ''}
              fill
              sizes="250px"
              draggable={false}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
