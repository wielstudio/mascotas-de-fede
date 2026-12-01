import { Hero } from '@/components/home/Hero';
import { TiraComunidad } from '@/components/home/TiraComunidad';
import { Servicios } from '@/components/home/Servicios';
import { Nosotros } from '@/components/home/Nosotros';
import { TiendaTeaser } from '@/components/home/TiendaTeaser';
import { Resenas } from '@/components/home/Resenas';
import { CtaTurnos } from '@/components/home/CtaTurnos';
import { Faq } from '@/components/home/Faq';
import { Ubicacion } from '@/components/home/Ubicacion';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Servicios />
      <Nosotros />
      <TiendaTeaser />
      <Resenas />
      <CtaTurnos />
      <Faq />
      <TiraComunidad />
      <Ubicacion />
    </>
  );
}
