interface FotoComunidad {
  id: string;
  imagen: string;
  alt: string;
  forma: 'capsula' | 'circulo' | 'redondeado' | 'arco';
}

const TIRA_COMUNIDAD: FotoComunidad[] = [
  {
    id: 'com-1',
    imagen:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
    alt: 'Golden retriever sonriendo al sol',
    forma: 'arco'
  },
  {
    id: 'com-2',
    imagen:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    alt: 'Gato atigrado mirando atento',
    forma: 'circulo'
  },
  {
    id: 'com-3',
    imagen:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
    alt: 'Bulldog francés curioso',
    forma: 'redondeado'
  },
  {
    id: 'com-4',
    imagen:
      'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=600&q=80',
    alt: 'Gatito siamés jugando',
    forma: 'capsula'
  },
  {
    id: 'com-5',
    imagen:
      'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80',
    alt: 'Perro feliz después de su control',
    forma: 'circulo'
  },
  {
    id: 'com-6',
    imagen:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80',
    alt: 'Gato descansando tranquilo',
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
            className={`group shrink-0 overflow-hidden bg-peach ${getShapeClass(
              item.forma
            )}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imagen}
              alt={idx < TIRA_COMUNIDAD.length ? item.alt : ''}
              loading="lazy"
              draggable={false}
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
