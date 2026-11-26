# Las Mascotas de Fede

Proyecto web full-stack construido con **HTML5, CSS3, JavaScript, React (Vite) y Node.js (Express)**.

## Estructura

- `client/`: Frontend en React + Vite (HTML, CSS y JS).
- `server/`: Backend en Node.js + Express (API REST y servidor de archivos estáticos en producción).

## Instalación

```bash
npm run install:all
```

## Desarrollo

Ejecutá el backend y el frontend en dos terminales:

```bash
npm run dev:server
```

```bash
npm run dev:client
```

- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001/api/health`

## Producción

Compilá el frontend y levantá el servidor Node.js:

```bash
npm run build
npm start
```
