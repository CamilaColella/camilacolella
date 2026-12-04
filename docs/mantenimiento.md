# Mantenimiento

## Agregar o editar un caso
1. Crear `_cases/es/<archivo>.md` y `_cases/en/<archivo>.md` con el mismo `ref` y `order`, y `permalink` explícito (`/casos/<slug>/`, `/en/cases/<slug>/`).
2. Front matter obligatorio: `lang, ref, order, featured, permalink, short_title, title, description, dek, card, capabilities, context, role, status_type, status_label, summary{problem,decision,contribution,method,outcome}, toc, related, og_image`. Si un valor tiene “: ”, va entre comillas.
3. Secciones `<section id="…" markdown="1">` que coincidan con `toc`.
4. Artefactos: `<figure class="artifact" aria-labelledby="X-t">` + `{% include artifact-head.html id="X" kind="…" title="…" question="…" %}` + `<div class="artifact__body">` + `<figcaption class="artifact__cap">`.
5. Resultados: `<ul class="outcomes">` con `{% include status.html type="…" %}`.
6. `npm run og`, `jekyll build`, `npm run qa`, `npm run links`.

## Editar trayectoria
`_data/career.yml` (ES/EN en el mismo archivo) → `npm run cv`.

## Textos de interfaz
`_data/i18n.yml`. Los placeholders usan `__N__`, no llaves (rompen Liquid).

## Problemas conocidos
- Ejecutar Jekyll con `LC_ALL=C.UTF-8`.
- No escribir `{% include … %}` dentro de `{% comment %}`: Liquid lo interpreta igual.
