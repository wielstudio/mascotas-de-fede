const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefija rutas absolutas de `/public` con `basePath` en despliegues bajo subruta (ej. GitHub Pages). */
export function assetPath(src: string): string {
  if (!src.startsWith('/')) return src;
  return `${BASE_PATH}${src}`;
}
