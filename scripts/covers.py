"""Genera las ilustraciones de portada de cada caso: assets/img/cases/<ref>.svg (800x420).

Son ilustraciones abstractas del artefacto o método central del caso. No contienen texto
ni datos reales: son decorativas (alt="") y valen igual para ES y EN.
Uso: python3 scripts/covers.py
"""
import math, os

BG, INK, MID, LINE, ACC, SOFT, W = '#f4f5f7', '#12151a', '#737c8c', '#d5dae1', '#2b43b0', '#e8ecfa', '#ffffff'
OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'img', 'cases')


def svg(body):
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 420" width="800" height="420">'
            f'<rect width="800" height="420" fill="{BG}"/>'
            '<defs><marker id="a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            f'<path d="M0 0L10 5L0 10z" fill="{MID}"/></marker>'
            '<marker id="b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
            f'<path d="M0 0L10 5L0 10z" fill="{ACC}"/></marker></defs>'
            + body + '</svg>')


def r(x, y, w, h, rx=8, fill=W, stroke=LINE, sw=2, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'


def bar(x, y, w, h=8, fill=LINE, rx=4):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"/>'


def ln(x1, y1, x2, y2, c=MID, sw=2, extra=''):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-width="{sw}" stroke-linecap="round" {extra}/>'


def c(cx, cy, rr, fill=W, stroke=LINE, sw=2):
    return f'<circle cx="{cx}" cy="{cy}" r="{rr}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'


def p(d, fill='none', stroke=MID, sw=2, extra=''):
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'


covers = {}

# 1. App para productores: lo que dicen (burbuja) vs. lo que hacen (web en uso); la app queda en segundo plano
b = r(90, 80, 150, 260, 22, W, LINE, 2, 'stroke-dasharray="8 6"') + r(140, 100, 50, 8, 4, LINE, LINE, 0)
b += ''.join(bar(115, 140 + i * 34, 100 - (i % 2) * 30, 14, BG) for i in range(5))
b += r(300, 70, 420, 280, 12, W, INK, 2) + r(300, 70, 420, 36, 12, INK, INK, 0) + r(300, 94, 420, 12, 0, INK, INK, 0)
b += ''.join(c(322 + i * 18, 88, 5, W, W, 0) for i in range(3))
b += r(325, 130, 120, 190, 6, BG, BG, 0) + ''.join(bar(340, 150 + i * 26, 90) for i in range(6))
b += r(465, 130, 230, 80, 6, SOFT, ACC, 2) + bar(485, 155, 150, 10, ACC) + bar(485, 180, 110, 8, '#9aa8e0')
b += r(465, 230, 230, 90, 6, W, LINE, 2) + bar(485, 255, 170) + bar(485, 280, 130)
b += p('M600 300 l18 18 l-8 2 l6 12 l-6 3 l-6 -12 l-6 6 z', INK, INK, 1)
covers['app-productores'] = svg(b)

# 2. Back office: diagrama de estados con una excepción que vuelve
b = ''
nodes = [(70, 185, 130, SOFT, MID), (285, 185, 150, SOFT, ACC), (560, 80, 170, W, INK), (560, 185, 170, W, INK), (560, 290, 170, W, INK)]
for x, y, w, f, s in nodes:
    b += r(x, y, w, 50, 25, f, s, 2.5) + bar(x + 30, y + 21, w - 60, 8, s if s != INK else LINE)
b += ln(200, 210, 279, 210, MID, 2.5, 'marker-end="url(#a)"')
b += p('M435 200 C480 190 500 110 554 105', 'none', MID, 2.5, 'marker-end="url(#a)"')
b += ln(435, 210, 554, 210, MID, 2.5, 'marker-end="url(#a)"')
b += p('M435 220 C480 230 500 310 554 315', 'none', MID, 2.5, 'marker-end="url(#a)"')
b += p('M645 236 C645 262 520 268 400 238', 'none', ACC, 2.5, 'stroke-dasharray="7 6" marker-end="url(#b)"')
covers['back-office-validacion'] = svg(b)

# 3. Demanda de roles: avisos → códigos → agrupamientos
b = ''
for i in range(4):
    y = 60 + i * 80
    b += r(60, y, 170, 62, 8, W, LINE) + bar(78, y + 16, 110, 9, INK) + bar(78, y + 36, 130)
    b += ln(232, y + 31, 318, 120 + (i % 2) * 140 + (i // 2) * 20, LINE, 2)
tags = [(330, 100, ACC), (330, 150, MID), (330, 250, ACC), (330, 300, MID)]
for x, y, col in tags:
    b += r(x, y, 120, 34, 17, SOFT if col == ACC else W, col, 2) + bar(x + 22, y + 13, 76, 8, col)
for i, (cx, cy, rr) in enumerate([(610, 140, 78), (640, 290, 62)]):
    b += c(cx, cy, rr, SOFT if i == 0 else W, ACC if i == 0 else MID, 2.5)
    for k in range(5 if i == 0 else 4):
        ang = k * 2 * math.pi / (5 if i == 0 else 4)
        b += c(cx + math.cos(ang) * rr * 0.5, cy + math.sin(ang) * rr * 0.5, 9, W, ACC if i == 0 else MID, 2)
    b += ln(452, 117 + i * 150, cx - rr - 6, cy, MID, 2, 'marker-end="url(#a)"')
covers['demanda-roles'] = svg(b)

# 4. Discovery en banca: cada fricción se clasifica en diseño, norma o dependencia
b = ''
cols = [(70, ACC, SOFT), (310, INK, W), (550, MID, W)]
for x, s, f in cols:
    b += r(x, 60, 180, 300, 12, BG, s, 2) + bar(x + 20, 82, 80, 10, s)
for k, (x, s, f) in enumerate(cols):
    for j in range(3 - (k == 2)):
        y = 115 + j * 72
        b += r(x + 18, y, 144, 56, 8, f, s if k == 0 else LINE, 2) + bar(x + 34, y + 16, 100, 8, LINE) + bar(x + 34, y + 32, 70, 8, LINE)
b += p('M232 140 C270 140 280 186 304 186', 'none', MID, 2, 'stroke-dasharray="6 5" marker-end="url(#a)"')
covers['discovery-banca'] = svg(b)

# 5. Gobernanza de IA: escalera de madurez con controles por nivel
b = ''
for i in range(5):
    x, h = 90 + i * 125, 60 + i * 52
    on = i <= 2
    b += r(x, 360 - h, 110, h, 8, SOFT if on else W, ACC if on else LINE, 2)
    b += c(x + 55, 360 - h + 28, 11, W, ACC if on else MID, 2)
b += ln(60, 362, 740, 362, INK, 2.5)
b += p('M140 220 C260 120 420 110 650 50', 'none', ACC, 2.5, 'stroke-dasharray="8 7" marker-end="url(#b)"')
b += p('M640 120 l26 -10 l26 10 v24 c0 22 -14 34 -26 40 c-12 -6 -26 -18 -26 -40 z', W, INK, 2.5)
b += p('M655 140 l9 9 l17 -18', 'none', ACC, 3)
covers['gobernanza-ia'] = svg(b)

# 6. Laboratorio de cocreación: divergir y converger (doble diamante) con técnicas en cada fase
b = p('M70 210 L250 80 L430 210 L250 340 Z', SOFT, ACC, 2.5) + p('M430 210 L590 100 L750 210 L590 320 Z', W, INK, 2.5)
for (x, y) in [(170, 170), (220, 130), (250, 210), (300, 160), (210, 260), (300, 270), (340, 215)]:
    b += r(x - 16, y - 12, 32, 24, 4, '#fffbe6', '#e8dfa6', 1.5)
for (x, y) in [(540, 190), (590, 160), (640, 210), (590, 250)]:
    b += c(x, y, 10, W, INK, 2)
b += c(750, 210, 13, ACC, ACC, 0) + ln(40, 210, 64, 210, MID, 2.5, 'marker-end="url(#a)"')
covers['laboratorio-cocreacion'] = svg(b)

# 7. Onboarding: funnel por pasos con el punto de abandono marcado
b = ''
ws = [600, 520, 440, 300, 270, 250]
for i, w in enumerate(ws):
    y = 60 + i * 52
    hl = i == 3
    b += r(100, y, w, 36, 6, SOFT if hl else W, ACC if hl else LINE, 2.5 if hl else 2)
    b += bar(118, y + 14, 60, 8, ACC if hl else LINE)
b += p('M560 152 C620 160 640 200 600 236', 'none', ACC, 2.5, 'marker-end="url(#b)"')
b += c(690, 300, 40, W, INK, 2.5) + c(690, 292, 10, INK, INK, 0) + p('M670 322 c6 -14 34 -14 40 0', 'none', INK, 2.5)
b += r(620, 220, 120, 44, 10, W, LINE, 2) + bar(640, 238, 80, 8, MID)
covers['onboarding-fintech'] = svg(b)

# 8. Estrategia de oferta: matriz problema × capacidad con celdas priorizadas
b = ''
for i in range(4):
    for j in range(5):
        x, y = 200 + j * 106, 60 + i * 78
        on = (i, j) in [(0, 1), (1, 3), (2, 0), (3, 2)]
        mid = (i, j) in [(0, 3), (2, 4)]
        b += r(x, y, 92, 64, 8, SOFT if on else W, ACC if on else (MID if mid else LINE), 2.5 if on else 2)
        if on:
            b += c(x + 46, y + 32, 10, ACC, ACC, 0)
    b += bar(70, 88 + i * 78, 100, 10, INK)
covers['portfolio-comercial'] = svg(b)

# 9. Rediseño de workshop técnico: mapa de dependencias entre sistemas y equipos
b = ''
pts = {'a': (140, 120), 'b': (140, 300), 'c': (330, 210), 'd': (500, 100), 'e': (520, 320), 'f': (680, 200)}
edges = [('a', 'c'), ('b', 'c'), ('c', 'd'), ('c', 'e'), ('d', 'f'), ('e', 'f'), ('a', 'd')]
for u, v in edges:
    (x1, y1), (x2, y2) = pts[u], pts[v]
    risky = (u, v) in [('c', 'e'), ('e', 'f')]
    b += ln(x1, y1, x2, y2, ACC if risky else MID, 3 if risky else 2, '' if not risky else 'stroke-dasharray="8 6"')
for k, (x, y) in pts.items():
    sq = k in 'ace'
    if sq:
        b += r(x - 48, y - 28, 96, 56, 8, SOFT if k == 'e' else W, ACC if k == 'e' else INK, 2.5) + bar(x - 28, y - 4, 56, 8, ACC if k == 'e' else LINE)
    else:
        b += c(x, y, 30, W, INK, 2.5) + c(x, y, 9, LINE, LINE, 0)
covers['rediseno-workshop-tecnico'] = svg(b)

# 10. Research Ops: repositorio de estudios con etiquetas y plantillas
b = ''
for i in range(3):
    y = 70 + i * 100
    b += ln(80, y + 76, 420, y + 76, INK, 3)
    for j in range(5):
        x = 95 + j * 64
        h = 60 - (j % 3) * 8
        on = (i, j) in [(0, 2), (1, 4), (2, 1)]
        b += r(x, y + 76 - h, 48, h, 4, SOFT if on else W, ACC if on else LINE, 2)
b += r(480, 70, 240, 290, 12, W, INK, 2.5)
for k in range(5):
    y = 110 + k * 48
    b += r(505, y, 22, 22, 5, ACC if k < 3 else W, ACC if k < 3 else LINE, 2)
    if k < 3:
        b += p(f'M510 {y + 11} l4 5 l9 -10', 'none', W, 2.5)
    b += bar(542, y + 7, 150 - (k % 2) * 40, 9, LINE)
covers['research-ops'] = svg(b)

# 11. Sistema de escucha: blueprint por carriles con línea de visibilidad y ciclo cerrado
b = ''
for i in range(4):
    y = 70 + i * 72
    b += r(60, y, 680, 56, 8, W if i != 1 else SOFT, LINE if i != 1 else ACC, 2)
b += ln(60, 198, 740, 198, INK, 2, 'stroke-dasharray="10 7"')
xs = [140, 300, 460, 620]
for k, x in enumerate(xs):
    b += c(x, 98, 11, W, INK, 2.5) + c(x, 170, 11, ACC, ACC, 0)
    if k in (1, 3):
        b += c(x, 242, 11, W, INK, 2.5) + ln(x, 181, x, 229, MID, 2, 'marker-end="url(#a)"')
    b += ln(x, 109, x, 157, MID, 2, 'marker-end="url(#a)"')
b += c(460, 314, 11, W, INK, 2.5) + ln(460, 181, 460, 301, MID, 2, 'marker-end="url(#a)"')
b += p('M630 330 C720 380 760 120 652 100', 'none', ACC, 2.5, 'marker-end="url(#b)"')
covers['sistema-escucha-b2b'] = svg(b)

# 12. Workshop de IA: iceberg (lo visible y lo que está debajo) con mesas de trabajo
b = r(0, 175, 800, 245, 0, SOFT, SOFT, 0) + ln(0, 175, 800, 175, ACC, 2.5)
b += p('M330 175 L380 95 L420 120 L455 80 L500 175 Z', W, INK, 2.5)
b += p('M300 175 L260 260 L310 340 L420 380 L540 330 L560 250 L520 175 Z', W, ACC, 2.5)
for (x, y, w) in [(330, 220, 160), (320, 265, 190), (350, 310, 130)]:
    b += bar(x, y, w, 10, '#9aa8e0')
for cx in (110, 680):
    b += c(cx, 95, 34, W, INK, 2.5)
    for k in range(5):
        ang = -math.pi / 2 + k * 2 * math.pi / 5
        b += c(cx + math.cos(ang) * 52, 95 + math.sin(ang) * 52, 9, W, MID, 2)
covers['workshop-ejecutivo-ia'] = svg(b)

os.makedirs(OUT, exist_ok=True)
for ref, s in covers.items():
    with open(os.path.join(OUT, ref + '.svg'), 'w') as f:
        f.write(s)
print(len(covers), 'portadas')
