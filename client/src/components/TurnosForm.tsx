import { type FormEvent, useState } from 'react';
import {
  CLINICA,
  FRANJAS_HORARIAS,
  MOTIVOS_CONSULTA,
  buildWhatsappUrl
} from '../data/veterinaria';
import { Reveal } from './MotionPrimitives';

type TipoMascota = 'Perro' | 'Gato' | 'Otro';

export function TurnosForm() {
  const [nombreDueno, setNombreDueno] = useState('');
  const [nombreMascota, setNombreMascota] = useState('');
  const [tipoMascota, setTipoMascota] = useState<TipoMascota>('Perro');
  const [motivo, setMotivo] = useState(MOTIVOS_CONSULTA[0]);
  const [franja, setFranja] = useState(FRANJAS_HORARIAS[0]);
  const [enviadoUrl, setEnviadoUrl] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const mensaje = [
      `Hola Las Mascotas de Fede! Quiero pedir un turno:`,
      `• Mi nombre: ${nombreDueno.trim()}`,
      `• Mascota: ${nombreMascota.trim()} (${tipoMascota})`,
      `• Motivo: ${motivo}`,
      `• Franja horaria: ${franja}`
    ].join('\n');

    const url = buildWhatsappUrl(mensaje);
    setEnviadoUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="turnos" className="bg-[#FFFDF5] py-16 md:py-24">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <div className="rounded-[36px] bg-[#FDEBD6] p-6 sm:p-10 md:p-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full bg-[#FFFDF5] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#14213D]">
                  Turnero rápido
                </span>
                <h2 className="font-display mt-5 text-[clamp(2.2rem,4.2vw,3.4rem)] font-extrabold text-[#14213D]">
                  Reservá tu turno por{' '}
                  <span className="text-[#FF5A36]">WhatsApp</span>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#4A5568]">
                  Completá estos datos en segundos y se abre WhatsApp con el
                  mensaje listo para coordinar día y horario con recepción.
                </p>

                <div className="mt-8 space-y-2 rounded-[24px] bg-[#FFFDF5] p-5 text-sm text-[#14213D]">
                  <p className="font-bold">¿Preferís llamar?</p>
                  <p className="text-[#4A5568]">
                    {CLINICA.telefonosFijos.join(' · ')}
                  </p>
                  <p className="text-[#4A5568]">
                    WhatsApp: {CLINICA.whatsappDisplay}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nombre-dueno"
                        className="mb-2 block text-sm font-bold text-[#14213D]"
                      >
                        Tu nombre *
                      </label>
                      <input
                        id="nombre-dueno"
                        type="text"
                        required
                        value={nombreDueno}
                        onChange={(e) => setNombreDueno(e.target.value)}
                        placeholder="Ej. Laura Fernández"
                        className="min-h-[48px] w-full rounded-2xl border border-[#14213D]/15 bg-[#FFFDF5] px-4 text-base text-[#14213D] placeholder:text-[#4A5568]/60 focus:border-[#14213D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="nombre-mascota"
                        className="mb-2 block text-sm font-bold text-[#14213D]"
                      >
                        Nombre de tu mascota *
                      </label>
                      <input
                        id="nombre-mascota"
                        type="text"
                        required
                        value={nombreMascota}
                        onChange={(e) => setNombreMascota(e.target.value)}
                        placeholder="Ej. Simón"
                        className="min-h-[48px] w-full rounded-2xl border border-[#14213D]/15 bg-[#FFFDF5] px-4 text-base text-[#14213D] placeholder:text-[#4A5568]/60 focus:border-[#14213D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="mb-2 block text-sm font-bold text-[#14213D]">
                      ¿Qué mascota es?
                    </span>
                    <div className="grid grid-cols-3 gap-2.5">
                      {(['Perro', 'Gato', 'Otro'] as const).map((tipo) => {
                        const selected = tipoMascota === tipo;
                        return (
                          <button
                            key={tipo}
                            type="button"
                            onClick={() => setTipoMascota(tipo)}
                            aria-pressed={selected}
                            className="min-h-[46px] rounded-full border-2 text-sm font-bold transition-all duration-200 active:scale-95"
                            style={{
                              backgroundColor: selected ? '#14213D' : '#FFFDF5',
                              borderColor: selected
                                ? '#14213D'
                                : 'rgba(20, 33, 61, 0.15)',
                              color: selected ? '#FFFDF5' : '#14213D'
                            }}
                          >
                            {tipo}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="motivo-consulta"
                        className="mb-2 block text-sm font-bold text-[#14213D]"
                      >
                        Motivo de consulta
                      </label>
                      <select
                        id="motivo-consulta"
                        value={motivo}
                        onChange={(e) => setMotivo(e.target.value)}
                        className="min-h-[48px] w-full rounded-2xl border border-[#14213D]/15 bg-[#FFFDF5] px-4 text-base text-[#14213D] focus:border-[#14213D] focus:outline-none"
                      >
                        {MOTIVOS_CONSULTA.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="franja-horaria"
                        className="mb-2 block text-sm font-bold text-[#14213D]"
                      >
                        Franja horaria
                      </label>
                      <select
                        id="franja-horaria"
                        value={franja}
                        onChange={(e) => setFranja(e.target.value)}
                        className="min-h-[48px] w-full rounded-2xl border border-[#14213D]/15 bg-[#FFFDF5] px-4 text-base text-[#14213D] focus:border-[#14213D] focus:outline-none"
                      >
                        {FRANJAS_HORARIAS.map((f) => (
                          <option key={f} value={f}>
                            {f}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="btn-coral inline-flex min-h-[52px] w-full items-center justify-center px-8 text-base font-bold sm:w-auto"
                    >
                      Enviar solicitud por WhatsApp
                    </button>
                  </div>

                  {enviadoUrl && (
                    <div
                      role="status"
                      className="rounded-2xl bg-[#D8EFE3] p-4 text-sm text-[#14213D]"
                    >
                      <p className="font-bold">¡Listo! Ya armamos tu mensaje.</p>
                      <p className="mt-1">
                        Si no se abrió WhatsApp automáticamente,{' '}
                        <a
                          href={enviadoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-bold underline underline-offset-4"
                        >
                          abrilo desde acá
                        </a>
                        .
                      </p>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
