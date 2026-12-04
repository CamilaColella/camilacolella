---
name: accessible-motion
description: Agregar secuencias, GIFs o animaciones cumpliendo WCAG 2.2.2 y 2.3.3.
---
- Usar el reproductor `[data-seq]`: `ol.seq__steps > li.seq__step[data-title]`. Sin JS se ven todos los pasos.
- Nunca autoplay. Controles: reproducir/pausar, reiniciar, anterior/siguiente, puntos, “Ver todos los pasos”.
- Con `prefers-reduced-motion` no hay transiciones ni avance automático.
- Si se exporta un GIF/MP4 externo: equivalente estático y descripción textual al lado.
- Tablero tipo FigJam `[data-fj]`: `.fj__canvas > section.fj__group[style="--g:var(--d-N)"] > h4.fj__label + ul.fj__notes > li.fj__note(--b|--c|--d)`. El estado inicial es el agrupado (también sin JS). Controles: “Reproducir agrupamiento”, “Notas sueltas” y “Agrupadas”, con estado anunciado en vivo. Con reduced motion no hay vuelo de notas ni cursor. El color de la nota siempre va acompañado de un rótulo de texto (`.fj__src`).
