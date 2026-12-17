# ⚽ Los malos para el fútbol

Aplicación web para armar equipos equilibrados de **fútbol 5 o fútbol 7**. Cada jugador tiene un puntaje del 1 al 7 y la app sortea **2 o 3 equipos** minimizando la diferencia total de puntos entre ellos.

## Características

- Alta, edición de puntaje y baja de jugadores; marcar quién juega hoy.
- Formato fútbol 5 o 7, con 2 o 3 equipos.
- Algoritmo de balance: reparto goloso + mejora por intercambios, con 150 intentos y elección aleatoria entre las mejores soluciones (cada sorteo puede variar).
- Copiar el resultado o compartirlo por WhatsApp.
- Datos guardados en el navegador (localStorage). Modo claro/oscuro automático.

## Stack

React 18 · Vite · Vitest · GitHub Actions (deploy a GitHub Pages)

## Cómo correrlo

```bash
npm install
npm run dev     # desarrollo
npm test        # pruebas del algoritmo
npm run build   # build de producción en /dist
```

## Despliegue

El workflow `.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main`
(en el repo: Settings → Pages → Source: GitHub Actions). Para un dominio propio, agrega el dominio en esa misma pantalla y apunta el DNS.

## Estructura

```
src/
  balance.js        # lógica del sorteo (pura y testeada)
  balance.test.js
  hooks/useLocalStorage.js
  components/       # PlayerForm, PlayerList, Segmented, Results
  App.jsx
```




Link https://los-malos-futbol.cristhiandelacruz321.workers.dev      ***
