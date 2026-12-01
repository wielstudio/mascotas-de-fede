import { Hero } from '@/components/home/Hero';
import { TiraComunidad } from '@/components/home/TiraComunidad';
import { Servicios } from '@/components/home/Servicios';
import { Nosotros } from '@/components/home/Nosotros';
import { TiendaTeaser } from '@/components/home/TiendaTeaser';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TiraComunidad />
      <Servicios />
      <Nosotros />
      <TiendaTeaser />
    </>
  );
}
