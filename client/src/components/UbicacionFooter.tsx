import { CLINICA } from '../data/veterinaria';
import { Reveal } from './MotionPrimitives';

export function UbicacionFooter() {
  return (
    <footer
      id="ubicacion"
      className="bg-[#14213D] pt-20 pb-10 text-[#FFFDF5] md:pt-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full bg-[#E3F0FB] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#14213D]">
                Dónde estamos
              </span>

              <h2 className="font-display mt-5 text-[clamp(2.2rem,4.4vw,3.5rem)] font-extrabold text-[#FFFDF5]">
                Vení a vernos a {CLINICA.barrio}
              </h2>

              <p className="mt-3 text-lg font-medium text-[#D8EFE3]">
                {CLINICA.direccion}, {CLINICA.barrio} · {CLINICA.ciudad}
              </p>

              <div className="mt-7 space-y-3 rounded-[24px] bg-[#FFFDF5]/8 p-6">
                <p className="text-sm font-bold uppercase tracking-wider text-[#FDEBD6]">
                  Horarios de atención
                </p>
                {CLINICA.horarios.map((h) => (
                  <div
                    key={h.dias}
                    className="flex items-center justify-between gap-4 text-sm sm:text-base"
                  >
                    <span className="text-[#FFFDF5]/85">{h.dias}</span>
                    <span className="font-bold text-[#FFFDF5]">{h.horario}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={CLINICA.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-coral inline-flex min-h-[50px] items-center justify-center px-7 text-base font-bold"
                >
                  Cómo llegar
                </a>
                <a
                  href={`mailto:${CLINICA.email}`}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-[#FFFDF5]/30 px-6 text-sm font-bold text-[#FFFDF5] transition-colors hover:border-[#FFFDF5]"
                >
                  {CLINICA.email}
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-[320px] w-full overflow-hidden rounded-[28px] bg-[#E3F0FB] md:h-[400px]">
                <iframe
                  title="Mapa de ubicación de Las Mascotas de Fede en Vera 623, Villa Crespo"
                  src={CLINICA.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </Reveal>

        {/* Cierre de marca ancho completo */}
        <div className="mt-20 border-t border-[#FFFDF5]/15 pt-12">
          <p className="font-display w-full text-center text-[clamp(2.4rem,9vw,7.5rem)] font-extrabold leading-[0.95] text-[#FFFDF5]">
            Las Mascotas de Fede<span className="text-[#FF5A36]">.</span>
          </p>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 text-sm text-[#FFFDF5]/70 sm:flex-row">
            <p>
              © {new Date().getFullYear()} {CLINICA.nombre} · {CLINICA.direccion},{' '}
              {CLINICA.barrio}
            </p>
            <div className="flex flex-wrap items-center gap-6 font-medium text-[#FFFDF5]">
              <a href="#servicios" className="hover:text-[#D8EFE3]">
                Servicios
              </a>
              <a href="#nosotros" className="hover:text-[#D8EFE3]">
                Nosotros
              </a>
              <a href="#resenas" className="hover:text-[#D8EFE3]">
                Reseñas
              </a>
              <a
                href={CLINICA.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#FDEBD6]"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
