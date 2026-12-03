"""Genera datos para las imágenes OG desde el front matter de los casos.
Uso: python3 scripts/og.py > /tmp/og.json ; node scripts/og.js /tmp/og.json
"""
import glob, json, yaml
caps = {c['id']: c for c in yaml.safe_load(open('_data/capabilities.yml', encoding='utf8'))}
i18n = yaml.safe_load(open('_data/i18n.yml', encoding='utf8'))
items = []
for p in sorted(glob.glob('_cases/*/*.md')):
    s = open(p, encoding='utf8').read()
    fm = yaml.safe_load(s.split('---')[1])
    L = fm['lang']
    items.append({
        'lang': L, 'ref': fm['ref'], 'title': fm['title'],
        'kicker': ' · '.join(caps[k][L] for k in fm['capabilities'][:2]),
        'status': fm.get('status_label') or i18n[L]['status'][fm['status_type']],
        'status_type': fm['status_type'],
    })
for L, t, k in [('es', 'Investigo para que los equipos decidan con evidencia qué construir y qué cambiar.', 'UX Research · Product & Service Design'),
                ('en', 'I do research so teams can decide with evidence what to build and what to change.', 'UX Research · Product & Service Design')]:
    items.append({'lang': L, 'ref': 'home', 'title': t, 'kicker': k, 'status': '', 'status_type': ''})
print(json.dumps(items, ensure_ascii=False))
