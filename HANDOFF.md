# Traspaso: landing de PRANA

Rama de trabajo: `mejoras-landing-horarios` (sin unir a `main`).

## Cómo correrlo
Node 22.12 o superior.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # debe terminar en verde
```

`npx astro check` muestra 3 errores `ts(2769)` conocidos (ver CLAUDE.md).

## Estado
- Contenido real en `src/data/contenido.json` (fuente única). Instagram y dirección en `src/data/site.ts`.
- Paleta negro, blanco y gris. Fuentes: Anton (títulos) y Barlow (texto).
- Contacto solo por Instagram (@pranaxl). Sin WhatsApp, sin teléfono y sin formulario.
- Horarios por bloques y rotación semanal. Los horarios exactos por clase saldrán de la app cuando esté lista.
- Sin sección de coaches (no hay información todavía).
- Revisado en escritorio (1280 px) y celular (375 px).

## Pendiente
- Fotos reales del estudio (el hero y "Qué es PRANA" usan Unsplash).
- Poner el dominio real en `site.ts` y quitar `noindex` en `Layout.astro` al lanzar.
- Confirmar si hay clase en domingo.
- Probar el menú móvil en un teléfono real.
- Actualizar `DESIGN.md` y `PRODUCT.md`: todavía describen la marca anterior (lima, serif, Hyrox primero).
