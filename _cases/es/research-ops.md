---
lang: es
ref: research-ops
order: 6
featured: false
permalink: /casos/research-ops/
short_title: Research Ops y escalabilidad de la investigación
title: "Research Ops en tres equipos: manual, repositorio y planificación"
description: Caso de Research Ops. Manual de UX Research, plantillas, repositorio con taxonomía y criterios de calidad en una fintech; integración de research al roadmap Scrum en seguros; frameworks y workflows con IA en un laboratorio de cocreación.
dek: "En tres contextos distintos me encontré con el mismo problema: estudios que no se reutilizaban, pedidos que llegaban tarde y criterios que dependían de cada persona. Este caso reúne lo que diseñé para que los estudios se pudieran encontrar, siguieran criterios comunes y llegaran a tiempo a las decisiones."
card: Manual de UX Research, plantillas, repositorio con taxonomía, criterios de calidad e integración de research a la planificación Scrum. Distingo lo implementado de lo propuesto.
capabilities: [research-ops]
context: Fintech, seguros y consultoría · tres intervenciones
role: UX Researcher · diseño de procesos y acompañamiento metodológico
methods:
  - { icon: audit, label: "Auditoría de estudios y entregables" }
  - { icon: ladder, label: "Diagnóstico de madurez" }
  - { icon: flow, label: "Sistema de trabajo por etapas" }
status_type: delivered
status_label: Manual y prácticas desarrolladas · adopción no cuantificada
summary:
  problem: La investigación dependía de pedidos ad hoc, formatos heterogéneos y memoria individual. Los aprendizajes eran difíciles de encontrar y reutilizar.
  decision: Qué estandarizar, qué dejar flexible y cómo integrar la investigación al ritmo de los equipos de producto sin volverla burocrática.
  contribution: Relevé cómo se investigaba, desarrollé y documenté el manual de UX Research, plantillas, repositorio y criterios, integré research a la planificación Scrum y diseño frameworks y workflows con IA en el Lab.
  method: Auditoría interna de estudios y entregables, diagnóstico de madurez por dimensión y diseño de un sistema de trabajo por etapas. Empecé por el diagnóstico para no estandarizar a ciegas.
  outcome: "Manual, plantillas, repositorio y prácticas de planificación desarrolladas. La reducción de retrabajo y la autonomía son observaciones cualitativas: no hay indicadores comparables de adopción."
toc:
  - { id: contexto, label: Contexto y problema }
  - { id: rol, label: Mi rol y alcance }
  - { id: diagnostico, label: Diagnóstico de madurez }
  - { id: sistema, label: Sistema de trabajo }
  - { id: repositorio, label: Repositorio y taxonomía }
  - { id: agil, label: Integración con Scrum }
  - { id: ia, label: Workflows asistidos por IA }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [sistema-escucha-b2b, laboratorio-cocreacion, onboarding-fintech]
og_image: /assets/og/es/research-ops.png
---
<section id="contexto" markdown="1">
## Contexto y problema

Research Ops es la parte menos visible del trabajo de investigación: cómo se piden los estudios, cómo se planifican, dónde quedan los hallazgos y cómo se conectan con decisiones. Cuando eso no está resuelto, cada estudio empieza de cero.

Este caso reúne **tres intervenciones distintas**, que presento juntas porque responden al mismo problema y no las fragmento en casos separados:

- **Fintech:** manual de UX Research, plantillas, repositorio y tableros de seguimiento para el equipo de Experiencia.
- **Seguros:** integración de la investigación a la planificación de equipos Scrum.
- **Consultoría:** frameworks, procesos y workflows con IA para el laboratorio de cocreación.
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi parte</h3><ul><li>Hice la auditoría interna de estudios, entregables y flujos de trabajo.</li><li>Desarrollé y documenté el manual de UX Research con procesos, métodos por tipo de pregunta y criterios de calidad.</li><li>Diseñé plantillas, la taxonomía del repositorio y tableros que vinculan estudios con métricas.</li><li>Integré la planificación de research al roadmap de equipos Scrum.</li><li>Diseño frameworks y workflows asistidos por IA para el Lab.</li></ul></div>
<div><h3>Qué distingo</h3><ul><li><strong>Implementado:</strong> manual, plantillas y repositorio en la fintech; research en la planificación Scrum en seguros.</li><li><strong>Diseñado o en uso parcial:</strong> frameworks y workflows con IA en el Lab.</li><li><strong>No documentado:</strong> un circuito formal de intake y priorización. Aparece como necesidad del diagnóstico, no como componente implementado.</li></ul></div>
</div>
</section>

<section id="diagnostico" markdown="1">
## Diagnóstico de madurez

<figure class="artifact" aria-labelledby="r1-t">
{% include artifact-head.html id="r1" kind="reconstruction" title="Diagnóstico por dimensión: situación observada y objetivo" question="¿Dónde se perdía valor en el ciclo de investigación?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Diagnóstico de madurez" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Dimensión</th><th scope="col">Situación observada</th><th scope="col">Objetivo</th><th scope="col">Componente</th></tr></thead>
<tbody>
<tr><th scope="row">Pedido e intake</th><td data-label="Observado">Pedidos ad hoc, sin criterio común de priorización</td><td data-label="Objetivo">Pedidos formulados como decisiones</td><td data-label="Componente">Brief de investigación (propuesto)</td></tr>
<tr><th scope="row">Planificación</th><td data-label="Observado">Planes en formatos distintos o inexistentes</td><td data-label="Objetivo">Plan con decisión, pregunta, método y límites</td><td data-label="Componente">Plantilla de research plan</td></tr>
<tr><th scope="row">Método</th><td data-label="Observado">Elección según costumbre de cada persona</td><td data-label="Objetivo">Método según tipo de pregunta</td><td data-label="Componente">Guía de selección metodológica</td></tr>
<tr><th scope="row">Síntesis y entregables</th><td data-label="Observado">Reportes heterogéneos</td><td data-label="Objetivo">Hallazgos con nivel de evidencia y límites</td><td data-label="Componente">Plantillas de reporte y síntesis</td></tr>
<tr><th scope="row">Conocimiento</th><td data-label="Observado">Aprendizajes difíciles de encontrar</td><td data-label="Objetivo">Hallazgos buscables y reutilizables</td><td data-label="Componente">Repositorio con taxonomía</td></tr>
<tr><th scope="row">Trazabilidad</th><td data-label="Observado">Sin vínculo entre estudio y decisión</td><td data-label="Objetivo">Cada estudio conectado a una métrica o decisión</td><td data-label="Componente">Tableros de seguimiento</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> priorizar componentes por el problema que resolvían y no por moda. Reconstrucción sintetizada de la auditoría interna en la fintech.</figcaption>
</figure>
</section>

<section id="sistema" markdown="1">
## Sistema de trabajo

<figure class="artifact" aria-labelledby="r2-t">
{% include artifact-head.html id="r2" kind="reconstruction" title="Ciclo de investigación y artefactos de cada etapa" question="¿Qué tiene que existir en cada etapa para que un estudio sea consistente y reutilizable?" %}
<div class="artifact__body">
<ol class="flow-steps">
<li><strong>Encuadre</strong>Decisión a informar y alcance<span class="tag">Brief</span></li>
<li><strong>Plan</strong>Pregunta, método, muestra y límites<span class="tag">Research plan</span></li>
<li><strong>Ejecución</strong>Guías y registro de evidencia<span class="tag">Guía de entrevista</span></li>
<li><strong>Síntesis</strong>Hallazgos con nivel de confianza<span class="tag">Plantilla de síntesis</span></li>
<li><strong>Transferencia</strong>Recomendación y decisión<span class="tag">Reporte ejecutivo</span></li>
<li><strong>Seguimiento</strong>Métrica y aprendizaje<span class="tag">Tablero + repositorio</span></li>
</ol>
<div class="table-scroll" role="region" aria-label="Criterios de calidad" tabindex="0" style="margin-top:1rem">
<table class="matrix matrix--stack">
<caption>Criterios de calidad del manual (extracto)</caption>
<thead><tr><th scope="col">Criterio</th><th scope="col">Pregunta de control</th></tr></thead>
<tbody>
<tr><th scope="row">Decisión explícita</th><td data-label="Control">¿Qué decisión cambia según el resultado?</td></tr>
<tr><th scope="row">Método proporcional</th><td data-label="Control">¿El método responde a la pregunta y al riesgo de equivocarse?</td></tr>
<tr><th scope="row">Evidencia trazable</th><td data-label="Control">¿Cada hallazgo remite a observaciones concretas?</td></tr>
<tr><th scope="row">Límites declarados</th><td data-label="Control">¿Se dice qué no puede inferirse de la muestra?</td></tr>
<tr><th scope="row">Transferencia</th><td data-label="Control">¿Queda una recomendación con responsable o próximo paso?</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que cualquier persona del equipo pudiera planificar y ejecutar un estudio con el mismo estándar. Reconstrucción: resume el propósito del manual; no reproduce sus páginas.</figcaption>
</figure>
</section>

<section id="repositorio" markdown="1">
## Repositorio y taxonomía

<figure class="artifact" aria-labelledby="r3-t">
{% include artifact-head.html id="r3" kind="synthetic" title="Ficha de hallazgo en el repositorio" question="¿Cómo se registra un hallazgo para que alguien lo encuentre y confíe en él meses después?" %}
<div class="artifact__body">
<div class="wf wf--desktop" style="max-width:40rem">
<div class="wf__bar"><span>Repositorio · hallazgo</span><span>Datos sintéticos</span></div>
<p class="wf__h">Las personas no continúan cuando no entienden para qué se pide un dato</p>
<div class="table-scroll"><table class="wf-table">
<tbody>
<tr><th scope="row">Área</th><td>Onboarding</td></tr>
<tr><th scope="row">Funcionalidad</th><td>Validación de identidad</td></tr>
<tr><th scope="row">Perfil</th><td>Nuevos usuarios</td></tr>
<tr><th scope="row">Método</th><td>Entrevistas + test moderado</td></tr>
<tr><th scope="row">Nivel de evidencia</th><td><span class="pill pill--ok">Convergente en dos fuentes</span></td></tr>
<tr><th scope="row">Estudio fuente</th><td>Estudio de onboarding · fecha</td></tr>
<tr><th scope="row">Decisión vinculada</th><td>Rediseño del copy de validación</td></tr>
</tbody></table></div>
<p class="wf__note">Taxonomía por área, funcionalidad y perfil, más nivel de evidencia y decisión vinculada</p>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> buscar hallazgos por área, funcionalidad y perfil, y saber cuánto confiar en cada uno. Datos sintéticos: la ficha es un ejemplo construido para el portfolio.</figcaption>
</figure>
</section>

<section id="agil" markdown="1">
## Integración con Scrum

En seguros, el problema estaba en el **momento** de los estudios más que en su calidad: los pedidos llegaban cuando la solución ya estaba decidida. Integrar la investigación a la planificación permitió anticipar preguntas.

<figure class="artifact" aria-labelledby="r4-t">
{% include artifact-head.html id="r4" kind="illustrative" title="Research dentro del ciclo de planificación" question="¿En qué momento del ciclo tiene que entrar una pregunta de investigación para llegar a tiempo?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Research en la planificación" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Rol</th><th scope="col">Planificación de roadmap</th><th scope="col">Discovery</th><th scope="col">Desarrollo</th><th scope="col">Seguimiento</th></tr></thead>
<tbody>
<tr><th scope="row">Producto</th><td data-label="Roadmap">Prioridades y apuestas</td><td data-label="Discovery">Alternativas</td><td data-label="Desarrollo">Decisión de alcance</td><td data-label="Seguimiento">Revisión de métricas</td></tr>
<tr><th scope="row">Research</th><td data-label="Roadmap" class="hl">Detecta preguntas y estima esfuerzo</td><td data-label="Discovery" class="hl">Estudio con plan acordado</td><td data-label="Desarrollo">Tests evaluativos</td><td data-label="Seguimiento">Aprendizajes al repositorio</td></tr>
<tr><th scope="row">Diseño</th><td data-label="Roadmap">Necesidades de validación</td><td data-label="Discovery">Prototipos</td><td data-label="Desarrollo">Iteración</td><td data-label="Seguimiento">Ajustes</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> reducir pedidos de último momento y dar continuidad al trabajo de investigación. Ejemplo ilustrativo de la articulación; no es un calendario real.</figcaption>
</figure>
</section>

<section id="ia" markdown="1">
## Workflows asistidos por IA

En el laboratorio de cocreación integro skills, agentes y automatizaciones a la investigación, el análisis y la gestión del conocimiento. El criterio: **la IA se ocupa de tareas repetibles y las decisiones metodológicas las toma una persona**.

<figure class="artifact" aria-labelledby="r5-t">
{% include artifact-head.html id="r5" kind="illustrative" title="Dónde asiste la IA y dónde revisa una persona" question="¿Cómo usar IA en síntesis sin perder rigor ni trazabilidad?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Workflow con IA" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Etapa</th><th scope="col">Asistencia de IA</th><th scope="col">Control humano</th><th scope="col">Riesgo que se controla</th></tr></thead>
<tbody>
<tr><th scope="row">Preparación</th><td data-label="IA">Borrador de guía a partir del plan</td><td data-label="Control">Revisión de sesgos y orden de preguntas</td><td data-label="Riesgo">Preguntas inductivas</td></tr>
<tr><th scope="row">Codificación inicial</th><td data-label="IA">Propuesta de códigos sobre transcripciones</td><td data-label="Control">Validación y ajuste del libro de códigos</td><td data-label="Riesgo">Categorías superficiales</td></tr>
<tr><th scope="row">Síntesis</th><td data-label="IA">Borrador de patrones con citas de respaldo</td><td data-label="Control">Verificación de cada cita contra la fuente</td><td data-label="Riesgo">Hallazgos sin evidencia</td></tr>
<tr><th scope="row">Documentación</th><td data-label="IA">Formato y registro en el repositorio</td><td data-label="Control">Nivel de evidencia y límites</td><td data-label="Riesgo">Sobreinterpretación</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> definir reglas de uso de IA que preservan la trazabilidad de la evidencia. Ejemplo ilustrativo del criterio; no describe herramientas ni datos de clientes.</figcaption>
</figure>
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Manual de UX Research, plantillas de plan, entrevista, reporte y síntesis, repositorio con taxonomía y tableros que vinculan estudios con métricas.</p></li>
<li>{% include status.html type="delivered" %}<p>Planificación de research integrada al roadmap de los equipos Scrum en seguros.</p></li>
<li>{% include status.html type="expected" %}<p>Menos retrabajo en guías y reportes, y más autonomía para ejecutar estudios con el mismo estándar. Son beneficios esperados; solo hubo observaciones cualitativas, sin medición.</p></li>
<li>{% include status.html type="pending" %}<p>No hay indicadores comparables de adopción, ahorro de tiempo o reutilización de hallazgos.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

La principal limitación es la medición: diseñé el sistema, pero no medí su adopción con indicadores. Hoy incluiría desde el inicio dos métricas simples: porcentaje de estudios con plan completo y cantidad de hallazgos reutilizados por trimestre.

Para que alguien use un sistema de Research Ops, **tiene que ahorrarle trabajo**. Por eso cada componente parte de un problema del diagnóstico y no de un modelo ideal de madurez.
</section>
