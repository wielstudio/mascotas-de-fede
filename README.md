# Las Mascotas de Fede

Sitio web de la clínica veterinaria **Las Mascotas de Fede** (Vera 623, Villa Crespo, CABA), hecho con **Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion**.

## Qué incluye

| Sección | Ruta | Descripción |
|---|---|---|
| Home | `/` | Hero, servicios (carrusel con filtros), nosotros, adelanto de la tienda, reseñas, turnos, preguntas frecuentes y ubicación con mapa y horarios |
| Tienda | `/tienda` | Catálogo con filtros por categoría, especie y búsqueda; carrito lateral con checkout (retiro o envío) |
| Turnos | `/turnos` | Reserva en 4 pasos: servicio → día y horario libre → datos → confirmación |
| Chat y WhatsApp | Botones flotantes | Asistente que responde con los datos del sitio (sin IA) y acceso directo a WhatsApp |

### API (Route Handlers)

| Método | Ruta | Para qué |
|---|---|---|
| `GET` | `/api/health` | Chequeo de estado |
| `GET` | `/api/turnos/disponibilidad?fecha=YYYY-MM-DD` | Horarios ya tomados de un día |
| `POST` | `/api/turnos` | Reserva un turno (valida reglas y superposición) |
| `POST` | `/api/pedidos` | Registra un pedido (recalcula precios con el catálogo del servidor) |

Los turnos y pedidos se guardan en archivos JSON en `data/` (ignorada por git; se puede cambiar con la variable `DATA_DIR`). Sirve para un único servidor Node con `next start`; para hosting serverless hay que reemplazar `lib/server/store.ts` por una base de datos.

## Desarrollo

```bash
npm install
npm run dev -- -p 5175
```

Abrí http://localhost:5175

## Producción

```bash
npm run build
npm start -- -p 5175
```

## Dónde editar el contenido

| Qué | Archivo |
|---|---|
| Dirección, teléfonos, WhatsApp, horarios | `lib/clinica.ts` |
| Servicios del carrusel | `lib/servicios.ts` |
| Servicios con turno, duración y precios | `lib/turnos.ts` |
| Productos de la tienda | `lib/productos.ts` |
| Reseñas | `lib/resenas.ts` |
| Respuestas del asistente | `lib/botReplies.ts` |

Los datos marcados con `[PLACEHOLDER_…]` (precios, reseñas, Instagram) son de ejemplo y hay que reemplazarlos por los reales.
