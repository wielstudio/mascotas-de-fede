import type { Metadata } from 'next';
import { Reveal } from '@/components/motion/Reveal';
import { Agenda } from '@/components/turnos/Agenda';
import { CLINICA, buildWhatsappUrl, telHref } from '@/lib/clinica';

export const metadata: Metadata = {
  title: 'Sacar turno',
  description:
    'Reservá online tu turno de clínica, vacunación, ecografía, electrocardiograma, peluquería o baño en Las Mascotas de Fede, Villa Crespo.',
};

export default async function TurnosPage({ searchParams }: { searchParams: Promise<{ servicio?: string }> }) {
  const { servicio } = await searchParams;

  return (
    <section className="pb-20 pt-10 md:pb-28 md:pt-14">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <span className="inline-block rounded-full bg-mint px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
            Turnos online
          </span>
          <h1 className="font-display mt-5 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold">
            Reservá tu turno <span className="text-coral">en un minuto.</span>
          </h1>
          <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
            Elegí el servicio, el día y el horario que te quedan cómodos. ¿Preferís hablar con alguien? Escribinos por{' '}
            <a
              href={buildWhatsappUrl('Hola, quiero sacar un turno.')}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-navy underline underline-offset-4"
            >
              WhatsApp
            </a>{' '}
            o llamanos al{' '}
            <a href={telHref(CLINICA.telefonosFijos[0])} className="font-semibold text-navy underline underline-offset-4">
              {CLINICA.telefonosFijos[0]}
            </a>
            .
          </p>
        </Reveal>

        <div className="mt-10">
          <Agenda key={servicio ?? ''} servicioInicial={servicio} />
        </div>
      </div>
    </section>
  );
}
