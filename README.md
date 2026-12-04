# Portfolio de Camila Colella

Sitio estático en Jekyll publicado con GitHub Pages: https://camilacolella.github.io

- 12 casos de estudio en español (`/casos/…`) e inglés (`/en/cases/…`), anonimizados.
- Páginas: inicio, índice de casos con filtros por capacidad, Cómo trabajo, Trayectoria (se imprime como CV).
- El contenido funciona sin JavaScript; el JS solo agrega el reproductor de secuencias, filtros, menú móvil y el simulador de derivación.

## Desarrollo local

```bash
gem install github-pages            # misma versión de Jekyll que GitHub Pages (3.10)
export LC_ALL=C.UTF-8 LANG=C.UTF-8  # evita errores de codificación
jekyll build                        # genera _site/
npm install && npm run serve        # sirve _site en http://localhost:4000
```

## QA

```bash
npm run qa      # axe-core (WCAG 2.2 AA), desborde 320–1920 px, consola, teclado, filtros, sin JS, movimiento reducido
npm run links   # enlaces internos rotos
npm run og      # regenera imágenes OG y miniaturas
npm run cv      # regenera los CV en PDF desde /trayectoria/ y /en/experience/
```

Documentación completa en [`docs/`](docs/) y reglas para trabajar con IA en [`CLAUDE.md`](CLAUDE.md).
