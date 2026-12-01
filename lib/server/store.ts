import 'server-only';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';

/**
 * Almacenamiento simple en archivos JSON dentro de `data/` (ignorado por git).
 * Alcanza para un solo servidor Node (`next start`). Para varios servidores o hosting serverless
 * hay que reemplazarlo por una base de datos; la interfaz (leer / modificar) queda igual.
 */
const DIR = process.env.DATA_DIR ?? path.join(/*turbopackIgnore: true*/ process.cwd(), 'data');

// Cola por archivo: las escrituras se hacen de a una para no pisarse.
const colas = new Map<string, Promise<unknown>>();

async function leer<T>(archivo: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(path.join(/*turbopackIgnore: true*/ DIR, archivo), 'utf8');
    const data: unknown = JSON.parse(raw);
    return Array.isArray(data) ? (data as T[]) : [];
  } catch (e) {
    if ((e as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw e;
  }
}

async function escribir<T>(archivo: string, data: T[]) {
  await fs.mkdir(DIR, { recursive: true });
  const destino = path.join(/*turbopackIgnore: true*/ DIR, archivo);
  const tmp = `${destino}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), 'utf8');
  await fs.rename(tmp, destino);
}

export function listar<T>(archivo: string): Promise<T[]> {
  // Espera la escritura en curso para no leer datos a medio guardar.
  return (colas.get(archivo) ?? Promise.resolve()).then(() => leer<T>(archivo));
}

/** Lee, deja que `fn` modifique la lista y guarda. `fn` corre en exclusiva para ese archivo. */
export function modificar<T, R>(archivo: string, fn: (lista: T[]) => R | Promise<R>): Promise<R> {
  const previa = colas.get(archivo) ?? Promise.resolve();
  const tarea = previa.then(async () => {
    const lista = await leer<T>(archivo);
    const resultado = await fn(lista);
    await escribir(archivo, lista);
    return resultado;
  });
  colas.set(
    archivo,
    tarea.catch(() => undefined)
  );
  return tarea;
}

/** Código corto y legible para turnos y pedidos (sin caracteres ambiguos). */
export function nuevoCodigo(prefijo: string): string {
  const alfabeto = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = randomBytes(5);
  return `${prefijo}-${Array.from(bytes, (b) => alfabeto[b % alfabeto.length]).join('')}`;
}
