---
lang: es
ref: back-office-validacion
order: 12
featured: false
permalink: /casos/back-office-validacion/
short_title: "Procesos internos de validación"
title: "Diseño de procesos y herramientas internas para la validación de usuarios"
description: Caso de diseño de interacción y procesos en una fintech. Contribuí al diseño de un back office para validadores y a los flujos de revisión manual, estados y excepciones, junto a IT y Producto.
dek: "En una etapa temprana de mi carrera en fintech participé, junto a Producto e IT, en el diseño de herramientas internas para la revisión manual de solicitudes de alta. Mi experiencia previa en la operación me permitió aportar conocimiento directo sobre las necesidades de los validadores, los flujos, las excepciones y los puntos de contacto con las personas usuarias."
card: "Participé, junto a IT y Producto, en el diseño de la herramienta interna y los flujos de revisión manual del alta: estados, transiciones y excepciones de cada solicitud."
capabilities: [service-cx]
context: Fintech · operación de onboarding
role: Onboarding Analyst · diseño colaborativo con IT y Producto
methods:
  - { icon: map, label: "Mapeo del proceso operativo" }
  - { icon: flow, label: "User flows, estados y transiciones" }
  - { icon: exception, label: "Casos de excepción" }
status_type: delivered
status_label: Contribución al diseño del back office y los flujos
summary:
  problem: Las solicitudes que requerían revisión manual necesitaban un circuito claro y una herramienta que permitiera a los validadores decidir, pedir información y dejar registro.
  decision: Cómo organizar el recorrido de una solicitud, sus estados y sus excepciones para que el equipo pudiera revisarla sin perder trazabilidad.
  contribution: Participé en el diseño y desarrollo del back office para validadores y en el diseño y planificación de los flujos de validación manual, en colaboración con IT, Producto y Soporte.
  method: Mapeo del proceso operativo, user flows, definición de estados y transiciones, y casos de excepción. Mi experiencia previa como agente de onboarding aportó conocimiento directo de la tarea.
  outcome: Herramienta y flujos diseñados en conjunto con IT y Producto. No hay métricas documentadas de productividad o errores, por lo que no se declaran.
toc:
  - { id: contexto, label: Contexto operativo }
  - { id: rol, label: Mi rol y alcance }
  - { id: flujo, label: Flujo de revisión manual }
  - { id: estados, label: Estados y transiciones }
  - { id: excepciones, label: Casos alternativos }
  - { id: interfaz, label: Arquitectura e interfaz }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [onboarding-fintech, sistema-escucha-b2b, research-ops]
og_image: /assets/og/es/back-office-validacion.png
---
<section id="contexto" markdown="1">
## Contexto operativo

En un alta digital, la mayoría de las validaciones se resuelve de forma automática. Las que no, quedan en manos de un equipo que revisa documentación y datos, decide si la solicitud avanza y, si falta algo, se lo pide a la persona.

Ese trabajo depende de dos cosas que el usuario final nunca ve: un **proceso claro** (qué se revisa, en qué orden, qué hacer ante cada situación) y una **herramienta** que lo soporte sin obligar a recordar reglas o buscar información en varios lugares.

Antes de este rol trabajé como agente de onboarding en otra fintech, validando usuarios y pidiendo información complementaria. Conocer la tarea desde adentro me ayudó a anticipar dónde se trababa la revisión.
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi contribución</h3><ul><li>Participé en el desarrollo y diseño del back office para validadores, junto a IT y Producto.</li><li>Diseñé y planifiqué flujos y procesos de validación manual.</li><li>Colaboré con Soporte en los casos que requerían contacto con la persona usuaria.</li></ul></div>
<div><h3>Alcance y responsabilidades</h3><ul><li>Fue un rol de tres meses, en 2022, en el inicio de mi carrera.</li><li>No hubo un estudio formal de usabilidad. Los flujos y wireframes de esta página son reconstrucciones ilustrativas con datos ficticios.</li></ul></div>
</div>
</section>

<section id="flujo" markdown="1">
## Flujo de revisión manual

<figure class="artifact" aria-labelledby="b1-t">
{% include artifact-head.html id="b1" kind="reconstruction" title="User flow de una solicitud en revisión manual" question="¿Qué recorrido sigue una solicitud desde que entra a la cola hasta que queda resuelta?" %}
<div class="artifact__body">
<ol class="flow-steps">
<li><strong>Entrada</strong>La validación automática no alcanza y la solicitud entra a la cola.</li>
<li><strong>Asignación</strong>Una persona del equipo toma la solicitud.</li>
<li><strong>Revisión</strong>Compara documentación y datos declarados.</li>
<li class="is-decision"><strong>Decisión</strong>Aprobar, observar (pedir información) o rechazar.</li>
<li><strong>Registro</strong>Queda el estado, el motivo y quién decidió.</li>
</ol>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> acordar con IT y Producto un recorrido único y dónde debía registrarse cada decisión. Reconstrucción conceptual: las etapas no reproducen reglas reales del sistema.</figcaption>
</figure>
</section>

<section id="estados" markdown="1">
## Estados y transiciones

Definir estados explícitos evita que una solicitud quede en un limbo. Cada transición tiene un disparador y un responsable.

<figure class="artifact" aria-labelledby="b2-t">
{% include artifact-head.html id="b2" kind="illustrative" title="Diagrama de estados de una solicitud" question="¿En qué estados puede estar una solicitud y qué la hace cambiar?" %}
<div class="artifact__body">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="b2-svg-t b2-svg-d" style="max-width:760px;margin-inline:auto;background:#fff;border-radius:8px">
<title id="b2-svg-t">Diagrama de estados</title>
<desc id="b2-svg-d">Pendiente pasa a En revisión al ser asignada. En revisión puede pasar a Aprobada, Rechazada u Observada. Observada vuelve a En revisión cuando la persona reenvía la información.</desc>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3a4250"/></marker></defs>
<g font-family="Hanken Grotesk, system-ui, sans-serif" font-size="14" fill="#12151a">
<rect x="20" y="100" width="130" height="48" rx="24" fill="#fff0d9" stroke="#874600" stroke-width="2"/><text x="85" y="129" text-anchor="middle" font-weight="700">Pendiente</text>
<rect x="250" y="100" width="150" height="48" rx="24" fill="#ecebf9" stroke="#4a3aa8" stroke-width="2"/><text x="325" y="129" text-anchor="middle" font-weight="700">En revisión</text>
<rect x="560" y="20" width="160" height="48" rx="24" fill="#e1eef7" stroke="#0b4f7a" stroke-width="2"/><text x="640" y="49" text-anchor="middle" font-weight="700">Aprobada</text>
<rect x="560" y="100" width="160" height="48" rx="24" fill="#f8e8f1" stroke="#7a2f5e" stroke-width="2"/><text x="640" y="129" text-anchor="middle" font-weight="700">Observada</text>
<rect x="560" y="180" width="160" height="48" rx="24" fill="#eceef2" stroke="#3a4250" stroke-width="2"/><text x="640" y="209" text-anchor="middle" font-weight="700">Rechazada</text>
<path d="M150 124H246" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="198" y="114" text-anchor="middle" font-size="12">asignar</text>
<path d="M400 112L556 50" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="470" y="66" text-anchor="middle" font-size="12">criterios OK</text>
<path d="M400 124H556" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="478" y="117" text-anchor="middle" font-size="12">falta información</text>
<path d="M400 136L556 198" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="468" y="190" text-anchor="middle" font-size="12">no cumple</text>
<path d="M640 148C640 168 520 168 330 152" stroke="#3a4250" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#ar)"/><text x="520" y="174" text-anchor="middle" font-size="12">reenvío</text>
</g>
</svg>
<div class="table-scroll" role="region" aria-label="Tabla de transiciones" tabindex="0" style="margin-top:1rem">
<table class="matrix matrix--stack">
<caption>Transiciones y responsables</caption>
<thead><tr><th scope="col">Desde</th><th scope="col">Hacia</th><th scope="col">Disparador</th><th scope="col">Qué ve la persona usuaria</th></tr></thead>
<tbody>
<tr><th scope="row">Pendiente</th><td data-label="Hacia">En revisión</td><td data-label="Disparador">Un validador toma el caso</td><td data-label="Ve">Solicitud en revisión</td></tr>
<tr><th scope="row">En revisión</th><td data-label="Hacia">Aprobada</td><td data-label="Disparador">Se cumplen los criterios</td><td data-label="Ve">Cuenta habilitada</td></tr>
<tr><th scope="row">En revisión</th><td data-label="Hacia">Observada</td><td data-label="Disparador">Falta o no coincide información</td><td data-label="Ve">Pedido concreto de qué reenviar</td></tr>
<tr><th scope="row">Observada</th><td data-label="Hacia">En revisión</td><td data-label="Disparador">La persona reenvía</td><td data-label="Ve">Solicitud en revisión</td></tr>
<tr><th scope="row">En revisión</th><td data-label="Hacia">Rechazada</td><td data-label="Disparador">No cumple criterios</td><td data-label="Ve">Motivo y canal de contacto</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que el estado de cada solicitud fuera inequívoco tanto para el equipo como para la comunicación con la persona. Ejemplo ilustrativo de un modelo de estados; los nombres no reproducen los del sistema original.</figcaption>
</figure>
</section>

<section id="excepciones" markdown="1">
## Casos alternativos y excepciones

En revisión manual, las excepciones son lo más común, así que las trabajamos dentro del flujo principal.

<figure class="artifact" aria-labelledby="b3-t">
{% include artifact-head.html id="b3" kind="illustrative" title="Matriz de excepciones" question="¿Qué hace el equipo cuando la solicitud no encaja en el flujo esperado?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Matriz de excepciones" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Situación</th><th scope="col">Acción en el back office</th><th scope="col">Mensaje a la persona</th><th scope="col">Quién interviene</th></tr></thead>
<tbody>
<tr><th scope="row">Documento ilegible</th><td data-label="Acción">Observar con motivo predefinido</td><td data-label="Mensaje">Qué foto reenviar y cómo tomarla</td><td data-label="Quién">Validador</td></tr>
<tr><th scope="row">Datos que no coinciden</th><td data-label="Acción">Observar y registrar el campo en conflicto</td><td data-label="Mensaje">Qué dato revisar</td><td data-label="Quién">Validador</td></tr>
<tr><th scope="row">Consulta de la persona por otro canal</th><td data-label="Acción">Consultar historial y estado</td><td data-label="Mensaje">Estado y próximo paso</td><td data-label="Quién">Soporte con acceso de lectura</td></tr>
<tr><th scope="row">Caso que excede los criterios</th><td data-label="Acción">Escalar con nota</td><td data-label="Mensaje">Solicitud en revisión</td><td data-label="Quién">Referente del equipo</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> reducir la dependencia de criterios individuales y alinear lo que el back office registra con lo que Soporte puede responder. Ejemplo ilustrativo: las situaciones son representativas, no un inventario del proceso real.</figcaption>
</figure>
</section>

<section id="interfaz" markdown="1">
## Arquitectura e interfaz

La herramienta debía responder a la tarea: encontrar el próximo caso, tener a la vista la información necesaria para decidir y registrar la decisión sin pasos extra.

<figure class="artifact" aria-labelledby="b4-t">
{% include artifact-head.html id="b4" kind="illustrative" title="Del listado a la decisión: tres pantallas del back office" question="¿Qué necesita ver un validador en cada momento de la revisión?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Pantallas del back office">
<ol class="seq__steps">
<li class="seq__step" data-title="Cola de solicitudes">
<h4 class="seq__title"><span class="n">1</span> Cola de solicitudes</h4>
<p class="seq__text">Prioriza por antigüedad y estado; el estado se lee por texto, no solo por color.</p>
<div class="wf wf--desktop"><div class="wf__bar"><span>Back office · Cola</span><span>Datos ficticios</span></div>
<table class="wf-table"><thead><tr><th scope="col">Solicitud</th><th scope="col">Ingreso</th><th scope="col">Estado</th><th scope="col">Acción</th></tr></thead><tbody>
<tr><td>Caso A-102</td><td>Hace 3 h</td><td><span class="pill pill--pend">Pendiente</span></td><td>Tomar</td></tr>
<tr><td>Caso A-097</td><td>Hace 5 h</td><td><span class="pill pill--obs">Observada · reenviada</span></td><td>Revisar</td></tr>
<tr><td>Caso A-091</td><td>Hace 1 día</td><td><span class="pill pill--rev">En revisión</span></td><td>Continuar</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Detalle del caso">
<h4 class="seq__title"><span class="n">2</span> Detalle del caso</h4>
<p class="seq__text">Documentación y datos declarados lado a lado, para comparar sin cambiar de pantalla.</p>
<div class="wf wf--desktop"><div class="wf__bar"><span>Caso A-102 · En revisión</span><span>Datos ficticios</span></div>
<div class="compare"><div><h4>Documentación</h4><div class="wf__block">Frente del documento</div><div class="wf__block" style="margin-top:.5rem">Dorso del documento</div></div><div class="after"><h4>Datos declarados</h4><ul><li>Nombre: Persona Ejemplo</li><li>Documento: 00.000.000</li><li>Fecha de nacimiento: 01/01/1990</li></ul></div></div></div>
</li>
<li class="seq__step" data-title="Registrar la decisión">
<h4 class="seq__title"><span class="n">3</span> Registrar la decisión</h4>
<p class="seq__text">Las tres salidas posibles están siempre visibles; observar exige elegir un motivo, que alimenta el mensaje a la persona.</p>
<div class="wf wf--desktop"><div class="wf__bar"><span>Decisión</span><span>Datos ficticios</span></div>
<div class="btn-row"><span class="wf__btn" style="margin:0">Aprobar</span><span class="wf__btn wf__btn--2">Observar</span><span class="wf__btn wf__btn--2">Rechazar</span></div>
<div class="wf__block"><strong>Motivo de la observación:</strong> Documento ilegible ▾</div><p class="wf__note">El motivo queda en el historial y define el texto que recibe la persona</p></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> ilustrar las decisiones de interacción que sostienen el proceso: priorización visible, comparación sin cambio de contexto y registro obligatorio del motivo. Reconstrucción ilustrativa con datos ficticios; no es una captura del sistema original.</figcaption>
</figure>
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Contribución al diseño y desarrollo del back office y a la planificación de los flujos de validación manual, junto a IT, Producto y Soporte.</p></li>
<li>{% include status.html type="pending" %}<p>No hay métricas documentadas de productividad, tiempos de revisión o errores, por lo que no se declaran resultados cuantitativos.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

Es un caso temprano y de alcance acotado. Lo incluyo porque ahí empecé a mirar el proceso interno que hay **detrás de lo que ve el usuario**, algo que después usé en la investigación de onboarding y en Service Design.

Hoy sumaría una validación con validadores sobre prototipos y un registro de tiempos por estado para medir dónde se acumulan las solicitudes.
</section>
