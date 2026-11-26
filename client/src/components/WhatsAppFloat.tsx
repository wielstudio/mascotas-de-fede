import { buildWhatsappUrl } from '../data/veterinaria';

export function WhatsAppFloat() {
  const url = buildWhatsappUrl(
    'Hola Las Mascotas de Fede, quiero hacer una consulta.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label="Escribir por WhatsApp a Las Mascotas de Fede"
      className="btn-coral fixed right-4 bottom-4 z-30 inline-flex min-h-[48px] items-center gap-2 px-5 py-2.5 text-sm font-bold md:right-6 md:bottom-6"
    >
      <span>WhatsApp</span>
    </a>
  );
}
