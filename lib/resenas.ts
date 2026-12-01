/**
 * [PLACEHOLDER_RESEÑAS]
 * Reemplazar por reseñas reales copiadas de Google Maps de Las Mascotas de Fede
 * (y el resumen por la calificación y cantidad reales). Marcar `esPlaceholder: false` al cambiarlas.
 */

export interface Resena {
  id: string;
  autor: string;
  mascota: string;
  texto: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
  cuando: string;
  color: 'peach' | 'mint' | 'sky';
  esPlaceholder?: boolean;
}

export const RESUMEN_RESENAS = {
  promedio: 4.9,
  total: 180,
  fuente: 'Google',
  url: 'https://www.google.com/maps/search/?api=1&query=Las+Mascotas+de+Fede+Vera+623',
  esPlaceholder: true,
};

export const RESENAS: Resena[] = [
  {
    id: 'rev-1',
    autor: 'Camila',
    mascota: 'humana de Simón (mestizo)',
    texto:
      'Se toman el tiempo de explicar todo con paciencia y tratan a los animales con un cariño real. Simón entra moviendo la cola.',
    estrellas: 5,
    cuando: 'hace 2 semanas',
    color: 'peach',
    esPlaceholder: true,
  },
  {
    id: 'rev-2',
    autor: 'Martín',
    mascota: 'humano de Olivia (gata siamesa)',
    texto:
      'Pudimos hacer la consulta clínica y la ecografía en el mismo lugar sin tener que estresar a Olivia con traslados. Impecables.',
    estrellas: 5,
    cuando: 'hace 1 mes',
    color: 'mint',
    esPlaceholder: true,
  },
  {
    id: 'rev-3',
    autor: 'Lucía',
    mascota: 'humana de Rocco (bulldog francés)',
    texto:
      'Lo llevamos tanto a control médico como a baño sanitario y siempre sale feliz. Se nota que aman lo que hacen.',
    estrellas: 5,
    cuando: 'hace 1 mes',
    color: 'sky',
    esPlaceholder: true,
  },
  {
    id: 'rev-4',
    autor: 'Diego',
    mascota: 'humano de Mora (golden)',
    texto:
      'Claridad total en cada diagnóstico y seguimiento por WhatsApp después de la cirugía. Un alivio tenerlos en el barrio.',
    estrellas: 5,
    cuando: 'hace 2 meses',
    color: 'peach',
    esPlaceholder: true,
  },
  {
    id: 'rev-5',
    autor: 'Valentina',
    mascota: 'humana de Kira y Nala (gatas)',
    texto:
      'Reservé el turno online en un minuto y nos atendieron puntuales. Además compramos el alimento ahí mismo, súper práctico.',
    estrellas: 5,
    cuando: 'hace 3 meses',
    color: 'mint',
    esPlaceholder: true,
  },
  {
    id: 'rev-6',
    autor: 'Tomás',
    mascota: 'humano de Pancho (beagle)',
    texto:
      'Pancho odia ir al veterinario y acá lo tratan con una paciencia increíble. La peluquería le quedó hermosa.',
    estrellas: 4,
    cuando: 'hace 3 meses',
    color: 'sky',
    esPlaceholder: true,
  },
];
