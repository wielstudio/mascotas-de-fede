import { buildWhatsappUrl } from './clinica';

export type CategoriaServicio =
  | 'Todos'
  | 'Salud y Diagnóstico'
  | 'Estética e Higiene'
  | 'Farmacia y Pet Shop';

export type SlideTheme = 'mint' | 'peach' | 'cream' | 'navy';

export interface ServicioReal {
  id: string;
  numero: string;
  nombre: string;
  categoria: Exclude<CategoriaServicio, 'Todos'>;
  descripcion: string;
  theme: SlideTheme;
  formaImagen: 'arco' | 'capsula' | 'redondeado';
  imagen: string;
  imagenAlt: string;
  whatsappMensaje: string;
}

export const CATEGORIAS_SERVICIOS: CategoriaServicio[] = [
  'Todos',
  'Salud y Diagnóstico',
  'Estética e Higiene',
  'Farmacia y Pet Shop'
];

export const SERVICIOS_REALES: ServicioReal[] = [
  {
    id: 'clinica-veterinaria',
    numero: '01',
    nombre: 'Clínica veterinaria',
    categoria: 'Salud y Diagnóstico',
    descripcion:
      'Atención médica general para el control, diagnóstico y tratamiento de diversas patologías en mascotas, con el tiempo y la cercanía que cada consulta necesita.',
    theme: 'mint',
    formaImagen: 'arco',
    imagen: '/scraped/instagram/posts/2024-03-14_C4gEPXes4Pk.webp',
    imagenAlt: 'Gato atendido en el consultorio de Las Mascotas de Fede',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero consultar por Clínica veterinaria.'
  },
  {
    id: 'cirugias',
    numero: '02',
    nombre: 'Cirugías',
    categoria: 'Salud y Diagnóstico',
    descripcion:
      'Procedimientos quirúrgicos realizados bajo estrictos protocolos de seguridad, estudios previos y seguimiento cercano hasta su recuperación completa.',
    theme: 'peach',
    formaImagen: 'redondeado',
    imagen: '/scraped/website/banner-local.png',
    imagenAlt: 'Clínica veterinaria Las Mascotas de Fede en Villa Crespo',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero consultar por Cirugías.'
  },
  {
    id: 'ecografias',
    numero: '03',
    nombre: 'Ecografías',
    categoria: 'Salud y Diagnóstico',
    descripcion:
      'Estudios de diagnóstico por imágenes que permiten evaluar el estado de salud de tu perro o gato de forma rápida, precisa y sin traslados innecesarios.',
    theme: 'cream',
    formaImagen: 'capsula',
    imagen: '/scraped/instagram/posts/2024-02-05_C2-mX7CvVyc.webp',
    imagenAlt: 'Cachorro tranquilo en control veterinario',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero sacar turno para Ecografías.'
  },
  {
    id: 'electrocardiogramas',
    numero: '04',
    nombre: 'Electrocardiogramas',
    categoria: 'Salud y Diagnóstico',
    descripcion:
      'Control y evaluación cardíaca para detectar y prevenir afecciones cardiovasculares, ideal tanto para chequeos de rutina como prequirúrgicos.',
    theme: 'navy',
    formaImagen: 'arco',
    imagen: '/scraped/instagram/posts/2024-02-05_C2-mTqnPe8Y.webp',
    imagenAlt: 'Bulldog francés saludable en control veterinario',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero consultar por Electrocardiogramas.'
  },
  {
    id: 'peluqueria',
    numero: '05',
    nombre: 'Peluquería',
    categoria: 'Estética e Higiene',
    descripcion:
      'Servicios de higiene y estética adaptados a las necesidades de cada mascota, trabajando con paciencia para que pase un momento tranquilo.',
    theme: 'mint',
    formaImagen: 'redondeado',
    imagen: '/scraped/instagram/posts/2024-02-05_C2-mTqnPe8Y.webp',
    imagenAlt: 'Perro limpio y prolijo en Las Mascotas de Fede',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero pedir turno de Peluquería.'
  },
  {
    id: 'banos-mascotas',
    numero: '06',
    nombre: 'Baños para mascotas',
    categoria: 'Estética e Higiene',
    descripcion:
      'Baños sanitarios y tratamientos de higiene con productos específicos para cuidar la piel y mantener a tu compañero limpio y saludable.',
    theme: 'peach',
    formaImagen: 'capsula',
    imagen: '/scraped/instagram/posts/2024-02-05_C2-mX7CvVyc.webp',
    imagenAlt: 'Cachorro limpio y cuidado en la veterinaria',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero consultar por Baños para mascotas.'
  },
  {
    id: 'farmacia-veterinaria',
    numero: '07',
    nombre: 'Farmacia veterinaria',
    categoria: 'Farmacia y Pet Shop',
    descripcion:
      'Medicamentos, antiparasitarios y productos veterinarios con asesoramiento profesional directo para acompañar cada tratamiento sin vueltas.',
    theme: 'cream',
    formaImagen: 'arco',
    imagen: '/scraped/instagram/reels/2022-11-26_ClcF14UA-Lj.jpg',
    imagenAlt: 'Gato esperando en la puerta de Las Mascotas de Fede',
    whatsappMensaje: 'Hola Las Mascotas de Fede, quiero consultar stock en Farmacia veterinaria.'
  },
  {
    id: 'alimentos-accesorios',
    numero: '08',
    nombre: 'Alimentos balanceados y accesorios',
    categoria: 'Farmacia y Pet Shop',
    descripcion:
      'Amplia variedad de alimentos de calidad, dietas medicadas, juguetes, correas, camas y artículos esenciales para el bienestar diario de tu mascota.',
    theme: 'navy',
    formaImagen: 'redondeado',
    imagen: '/scraped/instagram/reels/2024-02-05_C2-mLLPPguB.jpg',
    imagenAlt: 'Gata junto a la góndola de alimentos balanceados en el local',
    whatsappMensaje:
      'Hola Las Mascotas de Fede, quiero consultar por Alimentos balanceados y accesorios.'
  }
];

export function getServicioWhatsappUrl(servicio: ServicioReal): string {
  return buildWhatsappUrl(servicio.whatsappMensaje);
}

/** Destino del botón principal: los servicios de farmacia/pet shop van a la tienda, el resto a turnos. */
export function getServicioCta(servicio: ServicioReal): { href: string; label: string } {
  return servicio.categoria === 'Farmacia y Pet Shop'
    ? { href: '/tienda', label: 'Ver en la tienda' }
    : { href: `/turnos?servicio=${servicio.id}`, label: 'Sacar turno' };
}
