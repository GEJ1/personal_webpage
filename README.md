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
