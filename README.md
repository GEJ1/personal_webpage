# personal_webpage

Sitio personal: [https://www.gustavojuantorena.com](https://www.gustavojuantorena.com). Hecho con [Astro](https://astro.build).

## Actualizar el contenido

Todo el contenido (bio, trabajo actual, novedades, papers, prensa, charlas, cursos, artículos) está en **`src/data/content.ts`**. Para agregar algo, sumá una entrada a la lista correspondiente y hacé push a `main`: el GitHub Action compila y publica solo.

## Desarrollo local

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Imagen para redes sociales

La vista previa al compartir el link (LinkedIn, X, WhatsApp, etc.) usa `public/og-en.png` y `public/og-es.png` (1200×630). Si cambia el puesto o el título, editá los textos en `scripts/og/card.html` y regenerá las imágenes con:

```bash
./scripts/og/make-og.sh   # requiere Google Chrome
```

Después subí `OG_VERSION` en `src/layouts/Base.astro`, para que LinkedIn, X, etc. no sigan mostrando la imagen anterior guardada en caché.
