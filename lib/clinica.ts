/** Datos de la clínica: una sola fuente para todo el sitio. */

/** Horario por día de la semana (0 = domingo). `null` = cerrado. */
export type Franja = [abre: string, cierra: string] | null;

export const HORARIO_ZONA = 'America/Argentina/Buenos_Aires';

export const HORARIOS: Franja[] = [
  null, // domingo
  ['10:00', '20:00'],
  ['10:00', '20:00'],
  ['10:00', '20:00'],
  ['10:00', '20:00'],
  ['10:00', '20:00'],
  ['10:00', '18:00'], // sábado
];

export const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

export const CLINICA = {
  nombre: 'Las Mascotas de Fede',
  barrio: 'Villa Crespo',
  direccion: 'Vera 623',
  ciudad: 'CABA, Buenos Aires',
  codigoPostal: 'C1414',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Vera+623+Villa+Crespo+CABA+Argentina',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Vera+623,+Villa+Crespo,+CABA,+Argentina&output=embed',
  telefonosFijos: ['(011) 4854-5606', '(011) 4857-9151'],
  whatsappNumero: '541150468378',
  whatsappDisplay: '+54 11 5046-8378',
  email: 'info@lasmascotasdefede.com',
  instagramHandle: '@lasmascotasdefede',
  instagramUrl: 'https://www.instagram.com/lasmascotasdefede/',
  facebookUrl: 'https://www.facebook.com/Las-mascotas-de-Fede-121258861269367/',
  horariosResumen: [
    { dias: 'Lunes a Viernes', horario: '10:00 a 20:00 hs' },
    { dias: 'Sábados', horario: '10:00 a 18:00 hs' },
    { dias: 'Domingos', horario: 'Cerrado' },
  ],
};

export function buildWhatsappUrl(mensaje: string): string {
  return `https://api.whatsapp.com/send/?phone=${CLINICA.whatsappNumero}&text=${encodeURIComponent(mensaje)}&type=phone_number&app_absent=0`;
}

export function telHref(telefono: string): string {
  return `tel:+54${telefono.replace(/\D/g, '').replace(/^0/, '')}`;
}

export const NAV_LINKS = [
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Tienda', href: '/tienda' },
  { label: 'Turnos', href: '/turnos' },
  { label: 'Reseñas', href: '/#resenas' },
  { label: 'Ubicación', href: '/#ubicacion' },
];
