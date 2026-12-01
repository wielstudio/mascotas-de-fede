/**
 * Catálogo de la tienda.
 * [PLACEHOLDER_PRECIOS] Precios y stock de ejemplo: reemplazar por los reales de la clínica.
 * Si un producto tiene `imagen`, se muestra la foto (ruta en /public o URL de Unsplash); si no, un ícono de categoría.
 */

export type CategoriaId = 'alimentos' | 'farmacia' | 'accesorios' | 'higiene';
export type Especie = 'perro' | 'gato' | 'ambos';

export interface Categoria {
  id: CategoriaId;
  nombre: string;
  color: 'mint' | 'peach' | 'sky';
}

export interface Producto {
  id: string;
  nombre: string;
  marca: string;
  categoria: CategoriaId;
  especie: Especie;
  presentacion: string;
  descripcion: string;
  precio: number;
  imagen?: string;
  destacado?: boolean;
  /** Medicamentos que requieren receta: se avisa en la tarjeta y en el carrito. */
  requiereReceta?: boolean;
}

export const CATEGORIAS: Categoria[] = [
  { id: 'alimentos', nombre: 'Alimentos', color: 'mint' },
  { id: 'farmacia', nombre: 'Farmacia', color: 'sky' },
  { id: 'accesorios', nombre: 'Accesorios', color: 'peach' },
  { id: 'higiene', nombre: 'Higiene', color: 'mint' },
];

export const ESPECIES: { id: Especie | 'todas'; nombre: string }[] = [
  { id: 'todas', nombre: 'Todas' },
  { id: 'perro', nombre: 'Perros' },
  { id: 'gato', nombre: 'Gatos' },
];

export const PRODUCTOS: Producto[] = [
  {
    id: 'alimento-perro-adulto-15',
    nombre: 'Alimento perro adulto',
    marca: 'Royal Canin',
    categoria: 'alimentos',
    especie: 'perro',
    presentacion: 'Bolsa 15 kg',
    descripcion: 'Balanceado completo para perros adultos de razas medianas.',
    precio: 98500,
    imagen: '/productos/alimento-perro-adulto-15.jpg',
    destacado: true,
  },
  {
    id: 'alimento-cachorro-3',
    nombre: 'Alimento cachorro',
    marca: 'Purina Pro Plan',
    categoria: 'alimentos',
    especie: 'perro',
    presentacion: 'Bolsa 3 kg',
    descripcion: 'Para cachorros en crecimiento, con DHA y calcio.',
    precio: 32900,
    imagen: '/productos/alimento-cachorro-3.jpg',
  },
  {
    id: 'alimento-gato-castrado-7',
    nombre: 'Alimento gato castrado',
    marca: 'Royal Canin',
    categoria: 'alimentos',
    especie: 'gato',
    presentacion: 'Bolsa 7,5 kg',
    descripcion: 'Controla el peso y cuida las vías urinarias de gatos castrados.',
    precio: 84200,
    imagen: '/productos/alimento-gato-castrado-7.webp',
    destacado: true,
  },
  {
    id: 'dieta-renal-gato',
    nombre: 'Dieta renal',
    marca: 'Hill’s Prescription Diet',
    categoria: 'alimentos',
    especie: 'gato',
    presentacion: 'Bolsa 1,8 kg',
    descripcion: 'Dieta terapéutica para el cuidado renal. Usar con indicación veterinaria.',
    precio: 41300,
    imagen: '/productos/dieta-renal-gato.jpg',
    requiereReceta: true,
  },
  {
    id: 'pipeta-perro-10-20',
    nombre: 'Pipeta antipulgas',
    marca: 'Frontline Plus',
    categoria: 'farmacia',
    especie: 'perro',
    presentacion: 'Perros de 10 a 20 kg',
    descripcion: 'Protección contra pulgas y garrapatas durante un mes.',
    precio: 14800,
    imagen: '/productos/pipeta-perro-10-20.jpg',
    destacado: true,
  },
  {
    id: 'comprimido-antiparasitario',
    nombre: 'Antiparasitario masticable',
    marca: 'NexGard Spectra',
    categoria: 'farmacia',
    especie: 'perro',
    presentacion: '1 comprimido · 7,5 a 15 kg',
    descripcion: 'Parásitos internos y externos en un solo masticable sabor carne.',
    precio: 23600,
    imagen: '/productos/comprimido-antiparasitario.webp',
  },
  {
    id: 'pipeta-gato',
    nombre: 'Pipeta para gatos',
    marca: 'Revolution',
    categoria: 'farmacia',
    especie: 'gato',
    presentacion: 'Gatos de 2,6 a 7,5 kg',
    descripcion: 'Pulgas, ácaros de oído y parásitos internos.',
    precio: 16900,
    imagen: '/productos/pipeta-gato.png',
  },
  {
    id: 'antibiotico-receta',
    nombre: 'Antibiótico de amplio espectro',
    marca: 'Synulox',
    categoria: 'farmacia',
    especie: 'ambos',
    presentacion: 'Caja 10 comprimidos',
    descripcion: 'Venta bajo receta veterinaria. Te lo preparamos para retirar.',
    precio: 19400,
    imagen: '/productos/antibiotico-receta.jpg',
    requiereReceta: true,
  },
  {
    id: 'collar-regulable',
    nombre: 'Collar regulable',
    marca: 'Fede’s Pick',
    categoria: 'accesorios',
    especie: 'perro',
    presentacion: 'Talle M · nylon acolchado',
    descripcion: 'Cómodo, resistente y con hebilla de liberación rápida.',
    precio: 8900,
    imagen: '/productos/collar-regulable.webp',
  },
  {
    id: 'rascador-gato',
    nombre: 'Rascador con plataforma',
    marca: 'CatHouse',
    categoria: 'accesorios',
    especie: 'gato',
    presentacion: '60 cm de alto',
    descripcion: 'Sisal natural y cucha superior para descansar.',
    precio: 36500,
    imagen: '/productos/rascador-gato.webp',
    destacado: true,
  },
  {
    id: 'cama-ortopedica',
    nombre: 'Cama ortopédica',
    marca: 'Dormilón',
    categoria: 'accesorios',
    especie: 'ambos',
    presentacion: 'Mediana · 70 × 55 cm',
    descripcion: 'Espuma viscoelástica ideal para mascotas senior.',
    precio: 45900,
    imagen: '/productos/cama-ortopedica.webp',
  },
  {
    id: 'shampoo-dermatologico',
    nombre: 'Shampoo dermatológico',
    marca: 'Dermovet',
    categoria: 'higiene',
    especie: 'ambos',
    presentacion: 'Frasco 250 ml',
    descripcion: 'Para pieles sensibles, con avena coloidal. El mismo que usamos en peluquería.',
    precio: 11200,
    imagen: '/productos/shampoo-dermatologico.webp',
  },
  {
    id: 'piedras-sanitarias',
    nombre: 'Piedras sanitarias aglomerantes',
    marca: 'Cat’s Best',
    categoria: 'higiene',
    especie: 'gato',
    presentacion: 'Bolsa 10 kg',
    descripcion: 'Aglomerantes, sin polvo y con control de olores.',
    precio: 21700,
    imagen: '/productos/piedras-sanitarias.png',
  },
  {
    id: 'cepillo-dental',
    nombre: 'Kit dental',
    marca: 'Virbac',
    categoria: 'higiene',
    especie: 'ambos',
    presentacion: 'Pasta enzimática + cepillo',
    descripcion: 'Para mantener la boca sana entre limpiezas profesionales.',
    precio: 13800,
    imagen: '/productos/cepillo-dental.png',
  },
];

export function getCategoria(id: CategoriaId): Categoria {
  return CATEGORIAS.find((c) => c.id === id)!;
}

export function getProducto(id: string): Producto | undefined {
  return PRODUCTOS.find((p) => p.id === id);
}

export function formatARS(monto: number): string {
  return `$${Math.round(monto).toLocaleString('es-AR')}`;
}
