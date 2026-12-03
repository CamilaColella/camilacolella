---
name: portfolio-qa
description: Verificar build, accesibilidad, responsive, enlaces y performance antes de un PR.
---
```bash
export LC_ALL=C.UTF-8; jekyll build
npm run serve &   # http://localhost:4000
npm run qa        # axe, desborde 320–1920, consola, teclado, sin JS, reduced motion
npm run links
npx lighthouse http://localhost:4000/ --chrome-flags="--headless --no-sandbox"
node scripts/shot.js /ruta/ 390 salida.png
```
Criterio: 0 violaciones axe, 0 desbordes, 0 errores de consola, 0 enlaces internos rotos, Lighthouse ≥ 95. Actualizar `docs/accesibilidad.md` y `docs/performance.md`.
