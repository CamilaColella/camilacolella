# Sistema de diseño

Tokens en `_includes/css/tokens.css`; componentes en `components.css` y `artifacts.css`.

## Color
| Token | Valor | Uso |
|---|---|---|
| `--c-bg` / `--c-bg-2` | #fff / #f4f5f7 | Fondo y secciones alternas |
| `--c-ink` / `--c-ink-2` / `--c-muted` | #12151a / #3a4250 / #555e6e | Texto principal, secundario, metadatos (todos ≥ 4.5:1 sobre ambos fondos) |
| `--c-accent` / `--c-accent-strong` | #b7321c / #8c2312 | Énfasis, enlaces, foco de marca |
| `--c-focus` | #1849c9 | Anillo de foco |
| Estados | measured #17663a, decision #1c4aa0, observed #7a2f5e, recommendation #5a2fa0, hypothesis #874600, expected #0d5f5f | Etiquetas de evidencia: siempre con ícono y texto, nunca solo color |

Contraste verificado con axe-core en las 33 páginas (0 violaciones de `color-contrast`).

## Tipografía
Hanken Grotesk (texto) y Bricolage Grotesque (títulos), variables, woff2 autoalojadas (licencia OFL en `assets/fonts/`). Escala fluida `--fs-*` con `clamp()`.

## Componentes
Hero, featured, case-row, filtros, migas, case-head, lectura rápida, índice lateral, outcomes/status, role-split, nota, pull quote, timeline, principios, contacto.

## Artefactos
`matrix` (+ `matrix--stack` que se apila en tarjetas bajo 48em), `blueprint`, `flow-steps`, `pipeline`, `board/cluster`, wireframes `wf`, `compare`, `quad`, `phases`, `iceberg`, `seq` (reproductor), `router` (simulador). Cada artefacto: `figure.artifact` + `artifact-head.html` (tipo, título, pregunta) + `figcaption` “Qué permitió”.
