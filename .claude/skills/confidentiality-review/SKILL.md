---
name: confidentiality-review
description: Revisar que nada publicado identifique clientes, participantes o datos internos.
---
1. Buscar nombres de la lista local de clientes (fuera del repo) en `_cases`, `_data`, `_includes`, `index.html`, `en/`, `assets/og`.
2. Revisar combinaciones identificatorias: sector + país + producto + fecha + cifra.
3. Herramientas internas, siglas de roles y nombres de áreas → generalizar.
4. Ningún archivo original en git (`git ls-files private-research` solo debe listar el README).
5. Empleadores: solo Trayectoria/CV.
