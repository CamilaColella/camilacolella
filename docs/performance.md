# Performance

Lighthouse 12.2.1, perfil móvil por defecto, servidor local (2026-12-03):

| Página | Performance | Accesibilidad | Buenas prácticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 99 | 100 | 100 | 100 | 2,2 s | 0 | 0 ms |
| `/casos/sistema-escucha-b2b/` | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms |
| `/en/cases/` | 100 | 100 | 100 | 100 | 1,8 s | 0 | 20 ms |

Claves: sin frameworks ni dependencias externas, CSS único concatenado, JS diferido de ~10 KB, fuentes autoalojadas con `preload`, miniaturas WebP con `width/height` y `loading="lazy"`. GitHub Pages agrega gzip y CDN.
