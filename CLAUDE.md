# CLAUDE.md · Portfolio de Camila Colella

## Qué es
Portfolio profesional de una UX Researcher. Jekyll 3.10 (gema `github-pages`), sin plugins salvo `jekyll-sitemap`. HTML semántico; el contenido debe funcionar sin JS.

## Reglas que no se negocian
1. **No inventar** entrevistas, cantidades de participantes, métricas, resultados, procesos, decisiones ni impacto. Si un dato no está en una fuente verificada, se marca como pendiente.
2. **Confidencialidad:** los clientes se anonimizan (“consultora tecnológica B2B”, “entidad financiera”, etc.). Los empleadores pueden nombrarse solo en Trayectoria (página, bloque de la home y CV), sin vincularlos nunca con casos. Nunca combinar datos que identifiquen a una organización. La lista de clientes a anonimizar vive fuera del repo.
3. **Cifras internas:** no se publican sin autorización explícita. El +59% de retención post-onboarding se publica con autorización de Camila (4/12/2026), como resultado del producto tras las mejoras, sin atribuirlo solo a la investigación. Estados de evidencia: `measured`, `decision`, `delivered`, `research`.
4. **Documentos originales:** nunca se versionan. Van en `private-research/` (ignorado por git).
5. **Artefactos:** cada uno declara su tipo (`reconstruction`, `illustrative`, `concept`, `synthetic`, `anonymized`) como metadato y aclara su procedencia en el pie, que cierra con “Qué permitió”. No se muestra la etiqueta de tipo ni la “Pregunta que responde” en el encabezado.
8. **Redacción de hallazgos:** los hallazgos y logros son resultado de la investigación y del trabajo en equipo (“la investigación mostró”), no de Camila en primera persona.
6. **Producción:** no se modifica ni publica `main` sin autorización de Camila. Se trabaja en ramas y PR.
7. **Idioma:** español rioplatense con voseo; la versión en inglés es una traducción fiel, no un resumen.

## Estructura
- `_cases/es/*.md`, `_cases/en/*.md`: un archivo por caso; `ref` común entre idiomas, `permalink` explícito.
- `_data/`: `i18n.yml` (textos de UI), `capabilities.yml` (filtros), `career.yml` (trayectoria y CV).
- `_includes/`: componentes (`status.html`, `artifact-head.html`, `case-row.html`, `cases-index.html`, `career-page.html`, `contact.html`) y CSS en `_includes/css/`.
- `_layouts/case.html`: plantilla de caso (portada ilustrada, “Cómo lo abordé” con `methods` del front matter, índice lateral, anterior/siguiente).
- `assets/img/cases/*.svg`: portadas ilustradas, generadas con `python3 scripts/covers.py` (sin texto ni datos reales).
- `assets/js/main.js`: mejoras progresivas (secuencias `[data-seq]`, tableros tipo FigJam `[data-fj]`, filtros). `scripts/`: OG, CV y capturas. `tests/qa.js`: QA automatizado.

## Antes de cerrar cualquier cambio
`jekyll build` sin errores → `npm run qa` (0 violaciones, 0 desbordes) → `npm run links` → revisar capturas a 390 y 1440 px. Si cambió un título o estado de caso: `npm run og`. Si cambió `career.yml`: `npm run cv`.

## Skills del proyecto
Ver `.claude/skills/`: portfolio-case-study, research-artifacts, portfolio-ui, accessible-motion, evidence-audit, confidentiality-review, portfolio-qa, portfolio-localization, portfolio-maintenance.
