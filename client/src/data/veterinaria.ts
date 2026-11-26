export type PanelColor = '#D8EFE3' | '#FDEBD6' | '#E3F0FB';

export interface Servicio {
  id: string;
  categoria: string;
  titulo: string;
  panelColor: PanelColor;
  descripcion: string;
  incluye: string[];
  imagen: string;
  imagenAlt: string;
  recorteClase: string;
  consultaWhatsapp: string;
}

export interface Resena {
  id: string;
  autor: string;
  mascota: string;
  texto: string;
  colorFondo: '#FDEBD6' | '#D8EFE3' | '#E3F0FB';
  /** Marcar en false cuando se reemplace por una reseña real de Google Maps */
  esPlaceholder?: boolean;
}

export interface FotoComunidad {
  id: string;
  imagen: string;
  alt: string;
  forma: 'capsula' | 'circulo' | 'redondeado' | 'arco';
}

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
  whatsappNumero: '5491150468378',
  whatsappDisplay: '+54 9 11 5046-8378',
  email: 'info@lasmascotasdefede.com',
  instagramHandle: '@lasmascotasdefede', // [PLACEHOLDER_INSTAGRAM]
  instagramUrl: 'https://www.instagram.com/', // [PLACEHOLDER_INSTAGRAM_URL]
  horarios: [
    { dias: 'Lunes a Viernes', horario: '10:00 a 20:00 hs' },
    { dias: 'Sábados', horario: '10:00 a 18:00 hs' },
    { dias: 'Domingos', horario: 'Cerrado' }
  ]
};

export const HERO_DATA = {
  tituloParte1: 'Cuidamos a tu mejor amigo como parte de',
  tituloDestacado: 'nuestra familia.',
  bajada:
    'En Villa Crespo combinamos medicina veterinaria seria con un trato súper cercano para que venir al consultorio sea tranquilo para vos y para tu mascota.',
  ctaPrimario: 'Turnos por WhatsApp',
  ctaSecundario: 'Ver servicios',
  imagenPrincipal:
    'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=85',
  imagenAlt: 'Perro feliz y tranquilo en Las Mascotas de Fede',
  stickerTitulo: 'Vera 623 · Villa Crespo',
  stickerSubtitulo: 'Lun a Vie 10 a 20 hs · Sáb 10 a 18 hs'
};

export const TIRA_COMUNIDAD: FotoComunidad[] = [
  {
    id: 'com-1',
    imagen:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
    alt: 'Golden retriever sonriendo al sol',
    forma: 'arco'
  },
  {
    id: 'com-2',
    imagen:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    alt: 'Gato atigrado mirando atento',
    forma: 'circulo'
  },
  {
    id: 'com-3',
    imagen:
      'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
    alt: 'Bulldog francés curioso',
    forma: 'redondeado'
  },
  {
    id: 'com-4',
    imagen:
      'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?auto=format&fit=crop&w=600&q=80',
    alt: 'Gatito siamés jugando',
    forma: 'capsula'
  },
  {
    id: 'com-5',
    imagen:
      'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=600&q=80',
    alt: 'Perro feliz después de su control',
    forma: 'circulo'
  },
  {
    id: 'com-6',
    imagen:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80',
    alt: 'Gato descansando tranquilo',
    forma: 'arco'
  }
];

export const SERVICIOS: Servicio[] = [
  {
    id: 'clinica-medica',
    categoria: 'Clínica Médica',
    titulo: 'Consultas clínicas y medicina preventiva',
    panelColor: '#D8EFE3',
    descripcion:
      'Nos tomamos el tiempo de escuchar cómo está en casa, revisarlo sin apuros y armar un plan de cuidado claro para cada etapa de su vida.',
    incluye: [
      'Chequeo clínico completo para perros y gatos',
      'Calendario de vacunación y desparasitación al día',
      'Controles pediátricos, adultos y geriátricos'
    ],
    imagen:
      'https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=1000&q=80',
    imagenAlt: 'Veterinaria revisando a un perro con cariño',
    recorteClase: 'rounded-t-full rounded-b-[32px]',
    consultaWhatsapp: 'Hola, quiero sacar un turno de Clínica Médica para mi mascota.'
  },
  {
    id: 'diagnostico',
    categoria: 'Diagnóstico',
    titulo: 'Ecografías y electrocardiogramas en el lugar',
    panelColor: '#E3F0FB',
    descripcion:
      'Hacemos estudios de diagnóstico por imágenes y evaluación cardiológica directo en la clínica, para que no tengas que trasladarlo a otro lado.',
    incluye: [
      'Ecografías abdominales y controles gestacionales',
      'Electrocardiogramas (ECG) y chequeo cardiológico',
      'Evaluación prequirúrgica rápida y precisa'
    ],
    imagen:
      'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=1000&q=80',
    imagenAlt: 'Perro tranquilo durante estudio de diagnóstico',
    recorteClase: 'rounded-[40px]',
    consultaWhatsapp: 'Hola, necesito turno para hacer una ecografía o electrocardiograma.'
  },
  {
    id: 'cirugias',
    categoria: 'Cirugías',
    titulo: 'Cirugías programadas con seguimiento real',
    panelColor: '#FDEBD6',
    descripcion:
      'Cada intervención se planifica con estudios previos, monitoreo constante y acompañamiento cercano durante toda la recuperación en casa.',
    incluye: [
      'Castraciones y cirugías de tejidos blandos',
      'Protocolos anestésicos seguros y personalizados',
      'Controles postoperatorios hasta el alta'
    ],
    imagen:
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=80',
    imagenAlt: 'Consultorio veterinario preparado para cirugía segura',
    recorteClase: 'rounded-full',
    consultaWhatsapp: 'Hola, quiero consultar por una cirugía y los estudios previos.'
  },
  {
    id: 'peluqueria',
    categoria: 'Peluquería',
    titulo: 'Peluquería, estética y baños sanitarios',
    panelColor: '#D8EFE3',
    descripcion:
      'Baños con productos suaves, cortes adaptados a cada raza y mucha paciencia para que disfrute el momento sin estrés.',
    incluye: [
      'Baños sanitarios y dermatológicos',
      'Corte higiénico, de raza o tijera',
      'Corte de uñas y limpieza de oídos'
    ],
    imagen:
      'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1000&q=80',
    imagenAlt: 'Perro recién bañado y peinado en peluquería',
    recorteClase: 'rounded-t-[120px] rounded-b-[32px]',
    consultaWhatsapp: 'Hola, quiero reservar un turno de peluquería o baño sanitario.'
  },
  {
    id: 'farmacia-petshop',
    categoria: 'Farmacia y Pet Shop',
    titulo: 'Farmacia veterinaria, alimentos y accesorios',
    panelColor: '#FDEBD6',
    descripcion:
      'Encontrá en un solo lugar la medicación recetada, alimentos balanceados, dietas medicadas y accesorios elegidos por profesionales.',
    incluye: [
      'Farmacia veterinaria y antiparasitarios',
      'Alimentos balanceados y dietas terapéuticas',
      'Asesoramiento nutricional directo en el local'
    ],
    imagen:
      'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80',
    imagenAlt: 'Perro saludable esperando su alimento balanceado',
    recorteClase: 'rounded-[36px]',
    consultaWhatsapp: 'Hola, quiero consultar por stock en farmacia o alimentos balanceados.'
  }
];

export const NOSOTROS_DATA = {
  titulo: 'La veterinaria de Villa Crespo donde conocen a tu mascota por su nombre.',
  parrafos: [
    'En Las Mascotas de Fede creemos que cuidar la salud animal no tiene por qué ser frío ni distante. Cada vez que entrás a Vera 623 te recibe un equipo que recuerda la historia de tu perro o gato, te explica todo en palabras simples y te acompaña en cada etapa.',
    'Desde los primeros controles de cachorro hasta estudios de ecografía, electrocardiogramas, cirugías, peluquería y farmacia, resolvemos todo en el barrio con calidez y criterio profesional.'
  ],
  imagen1:
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80',
  imagen1Alt: 'Perros felices paseando con salud',
  imagen2:
    'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=900&q=80',
  imagen2Alt: 'Gato saludable descansando cómodo',
  stickerTexto: 'Atención en Villa Crespo'
};

/**
 * [PLACEHOLDER_RESEÑAS]
 * Reemplazar por reseñas reales copiadas de Google Maps de Las Mascotas de Fede.
 */
export const RESENAS: Resena[] = [
  {
    id: 'rev-1',
    autor: 'Camila',
    mascota: 'humana de Simón (mestizo)',
    texto:
      'Se toman el tiempo de explicar todo con paciencia y tratan a los animales con un cariño real. Simón entra moviendo la cola.',
    colorFondo: '#FDEBD6',
    esPlaceholder: true
  },
  {
    id: 'rev-2',
    autor: 'Martín',
    mascota: 'humano de Olivia (gata siamesa)',
    texto:
      'Pudimos hacer la consulta clínica y la ecografía en el mismo lugar sin tener que estresar a Olivia con traslados. Impecables.',
    colorFondo: '#D8EFE3',
    esPlaceholder: true
  },
  {
    id: 'rev-3',
    autor: 'Lucía',
    mascota: 'humana de Rocco (bulldog francés)',
    texto:
      'Lo llevamos tanto a control médico como a baño sanitario y siempre sale feliz. Se nota que aman lo que hacen.',
    colorFondo: '#E3F0FB',
    esPlaceholder: true
  },
  {
    id: 'rev-4',
    autor: 'Diego',
    mascota: 'humano de Mora (golden)',
    texto:
      'Claridad total en cada diagnóstico y seguimiento por WhatsApp después de la cirugía. Un alivio tenerlos en el barrio.',
    colorFondo: '#FDEBD6',
    esPlaceholder: true
  }
];

export const MOTIVOS_CONSULTA = [
  'Clínica Médica',
  'Vacunación / Desparasitación',
  'Ecografía o Electrocardiograma',
  'Consulta por Cirugía',
  'Peluquería / Baño Sanitario',
  'Farmacia / Alimentos'
];

export const FRANJAS_HORARIAS = [
  'Mañana (10:00 a 13:00 hs)',
  'Tarde (13:00 a 17:00 hs)',
  'Última hora (17:00 a 20:00 hs)',
  'Sábado (10:00 a 18:00 hs)'
];

export function buildWhatsappUrl(mensaje: string): string {
  return `https://wa.me/${CLINICA.whatsappNumero}?text=${encodeURIComponent(mensaje)}`;
}
