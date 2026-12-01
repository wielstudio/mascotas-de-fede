import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { SERVICIOS_TURNO } from '@/lib/turnos';

/** Bloque de invitación a sacar turno (reemplaza al viejo formulario de la home). */
export function CtaTurnos() {
  return (
    <section id="turnos" className="pb-4 pt-4 md:pb-8">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 rounded-[36px] bg-peach p-7 sm:p-10 md:p-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-cream px-4 py-1.5 text-xs font-bold uppercase tracking-wider">
                Turnos online
              </span>
              <h2 className="font-display mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)] font-extrabold">
                Tu mascota merece <span className="text-coral">la mejor atención.</span>
              </h2>
              <p className="mt-4 max-w-[48ch] leading-relaxed text-muted">
                Ya sea para una consulta médica, un control de rutina, un turno de peluquería o información sobre nuestros productos, estamos listos para ayudarte. Comunicate con nosotros y recibí una atención personalizada para el bienestar de tu compañero de cuatro patas.
              </p>
              <Link href="/turnos" className="btn-coral mt-7 inline-flex min-h-[52px] items-center px-7 font-bold">
                Reservar turno
              </Link>
            </div>
            <div className="lg:col-span-6">
              <ul className="flex flex-wrap gap-2.5">
                {SERVICIOS_TURNO.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/turnos?servicio=${s.id}`}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-cream px-5 text-sm font-bold transition-colors hover:bg-navy hover:text-cream"
                    >
                      {s.nombre}
                      <span className="text-xs font-semibold opacity-60">{s.duracion}′</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
