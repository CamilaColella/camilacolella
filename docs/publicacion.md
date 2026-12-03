# Publicación

GitHub Pages publica `main` desde la raíz con Jekyll (gema `github-pages`). No hace falta Actions.

1. Revisar el PR de la rama de trabajo y la vista previa local (`jekyll build && npm run serve`).
2. Confirmar la checklist de aceptación y el informe de QA.
3. Merge a `main` (solo con autorización de Camila).
4. Esperar 1–2 minutos y verificar https://camilacolella.github.io, `/en/`, `/sitemap.xml`, `/robots.txt` y un caso por idioma.
5. Compartir un caso en LinkedIn para refrescar la vista previa OG (Post Inspector de LinkedIn).

Rollback: revertir el commit de merge en `main`; la versión anterior también está en `docs/legacy/v4-index.html`.
