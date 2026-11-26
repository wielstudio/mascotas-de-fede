import { TIRA_COMUNIDAD, type FotoComunidad } from '../data/veterinaria';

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
      className="overflow-hidden bg-[#FFFDF5] py-10 md:py-14"
    >
      <div className="mb-8 px-5 text-center md:px-10">
        <p className="font-display text-lg font-bold text-[#14213D] sm:text-xl">
          Perros y gatos felices en Villa Crespo{' '}
          <span className="text-[#FF5A36]">·</span> Cuidado real todos los días
        </p>
      </div>

      <div className="animate-marquee items-center gap-5 px-4 sm:gap-7">
        {items.map((item, idx) => (
          <div
            key={`${item.id}-${idx}`}
            className={`group shrink-0 overflow-hidden bg-[#FDEBD6] ${getShapeClass(
              item.forma
            )}`}
          >
            <img
              src={item.imagen}
              alt={item.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
