# AGENTS.md — Las Mascotas de Fede

Reglas para cualquier agente (Claude, Codex, etc.) que trabaje en este repo.

## 1. Stack obligatorio: Next.js

- El sitio se construye con **Next.js** (App Router) + TypeScript + Tailwind CSS.
- Nada de Vite ni Express nuevos. La lógica de backend va en **Route Handlers** (`app/api/**/route.ts`) o Server Actions de Next.js.
- El sitio mantiene la **estética de Las Mascotas de Fede** (paleta crema/navy/coral/mint/peach/sky, tipografías Bricolage Grotesque + DM Sans, tono editorial, animaciones suaves). Los tokens están en `app/globals.css`.
- La versión anterior (Vite + Express en `client/` y `server/`) ya fue migrada y eliminada. No reintroducirla.

## 2. Git: un commit por tarea terminada

- Cada tarea terminada (y verificada: compila, levanta y funciona) se cierra con **un commit**.
- Mensajes de commit claros, en español, que describan la tarea (ej.: `Agrega carrito de compras con drawer lateral`).
- No mezclar varias tareas en un mismo commit.
- **Nunca hacer `git push` sin preguntar antes** al usuario y esperar su confirmación.

## 3. Proyecto de referencia: Haus of Cookies

Referencia: `C:\projects\web-studio\haus-of-cookies`

- De ahí se toman **funcionalidades y estructura**, **NO la estética**. El diseño visual sigue siendo el de Las Mascotas de Fede.
- Qué reutilizar / adaptar:
  - **Menú** (`OrderMenu`, `CookieMenu`, `MenuPage`) y su **mini e-commerce** → adaptado para:
    - **Agendar turnos** veterinarios.
    - **Comprar productos** (alimento, accesorios, farmacia, etc.).
  - **Carrito** (`CartDrawer`, `CartStepper`, `context/`).
  - **Chat** (`FloatingActions`, `CookieMascot`, `admin/panels/ChatPanel`).
  - **Botón de WhatsApp** flotante (`FloatingActions`, `WhatsAppLabel`).
  - **Estructura de secciones**, por ejemplo:
    - Carrusel de calificaciones/reseñas (`ReviewsCarousel`, `RatingsStrip`).
    - Mapa / ubicación (`LocationSection`).
    - Horarios (`HoursSection`), FAQ (`FaqSection`), Footer, Header.
- Los nombres, textos, imágenes y colores de Haus of Cookies **no se copian**; solo la lógica y la organización.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
