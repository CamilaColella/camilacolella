# Informe de accesibilidad (WCAG 2.2 AA)

Fecha: 2026-12-03 · Herramientas: axe-core 4.10.2 (reglas wcag2a/aa, wcag21a/aa, wcag22aa, best-practice), Lighthouse 12.2.1, Playwright.

| Verificación | Resultado |
|---|---|
| axe-core en 33 páginas (ES/EN), con todas las secuencias expandidas | 0 violaciones |
| Desborde horizontal a 320, 375, 390, 768, 1024, 1280, 1440 y 1920 px | 0 casos |
| Errores de consola | 0 |
| Lighthouse Accesibilidad (móvil): inicio, caso, índice EN | 100 / 100 / 100 |
| Reproductor operable por teclado (Enter en “Siguiente”) | OK |
| Sin JS: todos los pasos visibles, filtros ocultos, contenido completo | OK |
| `prefers-reduced-motion`: sin avance automático ni transiciones | OK |

## Decisiones relevantes
- Movimiento: ninguna secuencia arranca sola; controles de reproducir/pausar/reiniciar, anterior/siguiente y puntos; se pausa al cambiar de pestaña; “Ver todos los pasos” como equivalente estático (2.2.2, 2.3.3).
- Foco visible propio (`--c-focus`) y objetivos táctiles ≥ 44 px (2.5.8).
- Tablas con encabezados de fila y columna; en móvil se apilan con `data-label`. Regiones desplazables con `tabindex="0"` y nombre accesible.
- Estado de evidencia con ícono + texto, nunca solo color (1.4.1).
- Idioma declarado por página; enlaces externos anuncian “se abre en una pestaña nueva”.

## Pendiente manual
Prueba con lector de pantalla real (NVDA/VoiceOver) y zoom al 400 % en un dispositivo físico.
