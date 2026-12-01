/**
 * Asistente del chat (MOCK, sin IA ni backend): responde por palabras clave
 * armando el texto con los datos reales del sitio (horarios, servicios, precios, tienda).
 */
import { CLINICA, DIAS, HORARIOS, buildWhatsappUrl, telHref } from './clinica';
import { getEstadoApertura } from './openStatus';
import { PRODUCTOS, formatARS } from './productos';
import { SERVICIOS_TURNO } from './turnos';

export interface BotLink {
  label: string;
  href: string;
  externo?: boolean;
}

export interface BotReply {
  text: string;
  links?: BotLink[];
}

export const SALUDO =
  '¡Hola! Soy el asistente de Las Mascotas de Fede 🐾 Puedo ayudarte con turnos, horarios, precios, la tienda o cómo llegar. ¿Qué necesitás?';

export const PREGUNTAS_RAPIDAS = ['Sacar un turno', '¿Están abiertos?', 'Precios de consultas', '¿Hacen envíos?', 'Es una urgencia'];

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');

const tiene = (q: string, ...palabras: string[]) => palabras.some((p) => q.includes(p));

const L = {
  turnos: { label: 'Reservar turno online', href: '/turnos' },
  tienda: { label: 'Ir a la tienda', href: '/tienda' },
  horarios: { label: 'Ver horarios', href: '/#horarios' },
  ubicacion: { label: 'Ver mapa', href: '/#ubicacion' },
  faq: { label: 'Preguntas frecuentes', href: '/#preguntas' },
  maps: { label: 'Abrir en Google Maps', href: CLINICA.googleMapsUrl, externo: true },
  whatsapp: {
    label: 'Escribir por WhatsApp',
    href: buildWhatsappUrl('Hola Las Mascotas de Fede, tengo una consulta.'),
    externo: true,
  },
  llamar: { label: `Llamar al ${CLINICA.telefonosFijos[0]}`, href: telHref(CLINICA.telefonosFijos[0]), externo: true },
} satisfies Record<string, BotLink>;

function textoHorarios() {
  const lineas = [1, 2, 3, 4, 5, 6, 0].reduce<string[]>((acc, d) => {
    const f = HORARIOS[d];
    acc.push(`• ${DIAS[d]}: ${f ? `${f[0]} a ${f[1]} hs` : 'cerrado'}`);
    return acc;
  }, []);
  const e = getEstadoApertura();
  const ahora = e.abierto ? `Ahora estamos abiertos (${e.detalle}).` : `Ahora estamos cerrados (${e.detalle}).`;
  return `${ahora}\n\n${lineas.join('\n')}`;
}

const VACIAS = new Set(['para', 'tienen', 'tenes', 'hay', 'quiero', 'busco', 'necesito', 'precio', 'cuanto', 'algun', 'alguna', 'como', 'esta', 'estan', 'venden']);
const ESPECIE_PALABRA: Record<string, 'perro' | 'gato'> = { perro: 'perro', perros: 'perro', gato: 'gato', gatos: 'gato' };

/** Productos que mejor coinciden por nombre/marca, priorizando la especie mencionada. */
function buscarProductos(q: string) {
  const palabras = q.replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/);
  const especie = palabras.map((w) => ESPECIE_PALABRA[w]).find(Boolean);
  const claves = palabras.filter((w) => w.length > 3 && !VACIAS.has(w) && !ESPECIE_PALABRA[w]);
  if (claves.length === 0) return [];

  return PRODUCTOS.map((p) => {
    const texto = norm(`${p.nombre} ${p.marca}`);
    const puntos = claves.filter((w) => texto.split(/\s+/).some((t) => t.startsWith(w))).length;
    const especieOk = !especie || p.especie === especie || p.especie === 'ambos';
    return { p, puntos: especieOk ? puntos : 0 };
  })
    .filter((x) => x.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .slice(0, 3)
    .map((x) => x.p);
}

export function getReply(mensaje: string): BotReply {
  const q = norm(mensaje);

  if (tiene(q, 'urgenc', 'emergenc', 'sangr', 'convuls', 'envenen', 'atropell', 'no respira', 'grave')) {
    return {
      text: `Si es una urgencia, vení directo a ${CLINICA.direccion} y avisanos en el camino por WhatsApp o teléfono para que te estemos esperando. Dentro del horario de atención priorizamos las urgencias.`,
      links: [L.whatsapp, L.llamar, L.maps],
    };
  }

  if (tiene(q, 'abiert', 'abren', 'cierran', 'horario', 'que hora', 'domingo', 'sabado', 'feriado')) {
    return { text: textoHorarios(), links: [L.turnos, L.ubicacion] };
  }

  if (tiene(q, 'precio', 'cuanto', 'sale', 'cuesta', 'valor', 'arancel', 'cobran')) {
    const lista = SERVICIOS_TURNO.map(
      (s) => `• ${s.nombre}: ${s.precioDesde ? `desde ${formatARS(s.precioDesde)}` : 'se cotiza en la consulta'}`
    ).join('\n');
    return {
      text: `Estos son los valores orientativos de nuestros servicios:\n${lista}\n\nEl valor final puede variar según el caso. Para productos, fijate los precios en la tienda.`,
      links: [L.turnos, L.tienda],
    };
  }

  if (tiene(q, 'turno', 'reserv', 'agend', 'cita', 'consulta')) {
    return {
      text: `Podés reservar online: elegís servicio, día y horario libre en un minuto. Servicios con turno: ${SERVICIOS_TURNO.map((s) => s.nombre.toLowerCase()).join(', ')}.`,
      links: [L.turnos, L.whatsapp],
    };
  }

  if (tiene(q, 'vacun', 'desparasit', 'antirrabic', 'rabia')) {
    return {
      text: 'Hacemos vacunación y desparasitación con control clínico incluido. Traé la libreta sanitaria si la tenés. Sacá turno de "Vacunación y desparasitación".',
      links: [{ label: 'Turno de vacunación', href: '/turnos?servicio=vacunacion' }],
    };
  }

  if (tiene(q, 'pelu', 'bano', 'corte', 'estetica', 'uñas', 'unas')) {
    return {
      text: 'Tenemos peluquería (corte de raza, higiénico o a tijera) y baños sanitarios con productos dermatológicos, uñas y oídos incluidos.',
      links: [
        { label: 'Turno de peluquería', href: '/turnos?servicio=peluqueria' },
        { label: 'Turno de baño', href: '/turnos?servicio=banos-mascotas' },
      ],
    };
  }

  if (tiene(q, 'ecograf', 'electro', 'cardio', 'estudio', 'radiograf', 'analisis')) {
    return {
      text: 'Hacemos ecografías y electrocardiogramas en la clínica, sin traslados. Si necesitás otro estudio, consultanos y te orientamos.',
      links: [
        { label: 'Turno de ecografía', href: '/turnos?servicio=ecografias' },
        { label: 'Turno de electrocardiograma', href: '/turnos?servicio=electrocardiogramas' },
      ],
    };
  }

  if (tiene(q, 'cirug', 'castra', 'operac', 'opera')) {
    return {
      text: 'Las cirugías (castraciones y tejidos blandos) se programan después de una consulta prequirúrgica con estudios previos. Te acompañamos en toda la recuperación.',
      links: [{ label: 'Consulta prequirúrgica', href: '/turnos?servicio=cirugias' }, L.whatsapp],
    };
  }

  if (tiene(q, 'envio', 'delivery', 'domicilio', 'mandan', 'llevan')) {
    return {
      text: 'Sí, hacemos envíos de la tienda. Elegí "Envío a domicilio" al confirmar el carrito y coordinamos costo y horario por WhatsApp. También podés retirar gratis en la clínica.',
      links: [L.tienda],
    };
  }

  if (tiene(q, 'pago', 'pagar', 'tarjeta', 'efectivo', 'transfer', 'mercado pago', 'mercadopago')) {
    return { text: 'Aceptamos efectivo, transferencia y Mercado Pago, tanto en consultas como en la tienda.' };
  }

  if (tiene(q, 'receta', 'medicament', 'remedio', 'farmacia', 'antibiot', 'pipeta', 'pulga', 'garrapata')) {
    return {
      text: 'En la farmacia tenemos antiparasitarios, pipetas y medicación veterinaria. Los productos con receta te los preparamos y se entregan al presentarla.',
      links: [{ label: 'Ver farmacia', href: '/tienda?categoria=farmacia' }],
    };
  }

  const productos = buscarProductos(q);
  if (productos.length > 0 || tiene(q, 'alimento', 'comida', 'balanceado', 'tienda', 'producto', 'comprar', 'stock')) {
    const lista = productos.length
      ? `\n${productos.map((p) => `• ${p.nombre} ${p.marca} (${p.presentacion}): ${formatARS(p.precio)}`).join('\n')}`
      : '';
    return {
      text: `En la tienda tenemos alimentos, farmacia, accesorios e higiene. Armás el carrito y lo retirás o te lo enviamos.${lista}`,
      links: [L.tienda],
    };
  }

  if (tiene(q, 'donde', 'direccion', 'ubica', 'llegar', 'queda', 'estacion', 'colectivo', 'subte')) {
    return {
      text: `Estamos en ${CLINICA.direccion}, ${CLINICA.barrio} (${CLINICA.ciudad}).`,
      links: [L.maps, L.ubicacion],
    };
  }

  if (tiene(q, 'telefono', 'llamar', 'whatsapp', 'contacto', 'mail', 'email')) {
    return {
      text: `WhatsApp: ${CLINICA.whatsappDisplay}\nTeléfonos: ${CLINICA.telefonosFijos.join(' / ')}\nEmail: ${CLINICA.email}`,
      links: [L.whatsapp, L.llamar],
    };
  }

  if (tiene(q, 'gato', 'perro', 'exotic', 'conejo', 'hurón', 'huron', 'ave', 'tortuga')) {
    return {
      text: 'Nuestra especialidad son perros y gatos. Si tenés otra especie, escribinos por WhatsApp y te orientamos.',
      links: [L.whatsapp],
    };
  }

  if (tiene(q, 'gracias', 'genial', 'perfecto', 'buenisimo')) {
    return { text: '¡De nada! Cualquier otra cosa, acá estoy 🐶🐱' };
  }

  if (tiene(q, 'hola', 'buenas', 'buen dia', 'buenos dias', 'buenas tardes')) {
    return { text: '¡Hola! ¿En qué te puedo ayudar? Turnos, horarios, precios, tienda o ubicación.' };
  }

  return {
    text: 'Mmm, no estoy seguro de haber entendido. Probá con otra pregunta o escribile a recepción por WhatsApp, que te responde una persona.',
    links: [L.whatsapp, L.faq],
  };
}
