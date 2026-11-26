import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TiraComunidad } from './components/TiraComunidad';
import { Servicios } from './components/Servicios';
import { Nosotros } from './components/Nosotros';
import { Resenas } from './components/Resenas';
import { TurnosForm } from './components/TurnosForm';
import { UbicacionFooter } from './components/UbicacionFooter';
import { WhatsAppFloat } from './components/WhatsAppFloat';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFFDF5] text-[#14213D]">
      <Header />
      <main>
        <Hero />
        <TiraComunidad />
        <Servicios />
        <Nosotros />
        <Resenas />
        <TurnosForm />
      </main>
      <UbicacionFooter />
      <WhatsAppFloat />
    </div>
  );
}
