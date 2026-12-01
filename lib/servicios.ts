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
    imagen:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Veterinaria realizando control clínico a un perro en consultorio',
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
    imagen:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Consultorio veterinario preparado con protocolos de seguridad quirúrgica',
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
    imagen:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Perro tranquilo durante evaluación de diagnóstico por imágenes',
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
    imagen:
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Perros activos y saludables con control cardiológico al día',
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
    imagen:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Perro limpio y prolijo después de su sesión de peluquería',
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
    imagen:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Perro recién higienizado y saludable',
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
    imagen:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Gato saludable acompañado con cuidado veterinario y farmacia',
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
    imagen:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80',
    imagenAlt: 'Perro saludable disfrutando su alimento y accesorios',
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
