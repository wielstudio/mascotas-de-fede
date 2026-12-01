import Image from 'next/image';
import Link from 'next/link';
import { CLINICA, NAV_LINKS, buildWhatsappUrl, telHref } from '@/lib/clinica';
import { assetPath } from '@/lib/assets';
import { FacebookIcon, InstagramIcon } from '@/components/Icons';

export function Footer() {
  return (
    <footer className="bg-navy pb-10 pt-16 text-cream md:pt-20">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 border-b border-cream/15 pb-10 sm:flex-row sm:items-center">
          <Link href="/" aria-label="Las Mascotas de Fede — Inicio">
            <Image
              src={assetPath('/scraped/logo/logo-transparent.png')}
              alt="Las Mascotas de Fede"
              width={485}
              height={147}
              className="h-12 w-auto sm:h-14"
            />
          </Link>
          <p className="max-w-md text-sm text-cream/75">
            Atención veterinaria integral, peluquería, farmacia y pet shop en Villa Crespo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-peach">Visitanos</p>
            <p className="mt-3 text-lg font-semibold">
              {CLINICA.direccion}, {CLINICA.barrio}
            </p>
            <p className="text-cream/70">{CLINICA.ciudad}</p>
            <a
              href={CLINICA.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-mint underline-offset-4 hover:underline"
            >
              Cómo llegar →
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-peach">Horarios</p>
            <ul className="mt-3 space-y-1.5">
              {CLINICA.horariosResumen.map((h) => (
                <li key={h.dias} className="flex justify-between gap-4 text-sm">
                  <span className="text-cream/75">{h.dias}</span>
                  <span className="font-semibold">{h.horario}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-peach">Contacto</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              <li>
                <a
                  href={buildWhatsappUrl('Hola Las Mascotas de Fede, quiero hacer una consulta.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-mint"
                >
                  WhatsApp {CLINICA.whatsappDisplay}
                </a>
              </li>
              {CLINICA.telefonosFijos.map((t) => (
                <li key={t}>
                  <a href={telHref(t)} className="hover:text-mint">
                    Tel. {t}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${CLINICA.email}`} className="hover:text-mint">
                  {CLINICA.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-peach">Navegá</p>
            <ul className="mt-3 space-y-1.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-mint">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="hover:text-mint">
                  Panel admin
                </Link>
              </li>
              <li>
                <a
                  href={CLINICA.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-peach"
                >
                  <InstagramIcon size={16} />
                  Instagram {CLINICA.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={CLINICA.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-mint"
                >
                  <FacebookIcon size={16} />
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Cierre de marca ancho completo */}
        <div className="mt-16 border-t border-cream/15 pt-12">
          <p className="font-display w-full text-center text-[clamp(2.4rem,9vw,7.5rem)] font-extrabold leading-[0.95]">
            Las Mascotas de Fede<span className="text-coral">.</span>
          </p>
          <p className="mt-8 text-center text-sm text-cream/60">
            © {new Date().getFullYear()} {CLINICA.nombre} · {CLINICA.direccion}, {CLINICA.barrio}
          </p>
        </div>
      </div>
    </footer>
  );
}
