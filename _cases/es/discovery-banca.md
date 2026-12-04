---
lang: es
ref: discovery-banca
order: 11
featured: false
permalink: /casos/discovery-banca-regulada/
short_title: "Discovery en banca regulada"
title: "Discovery de producto en un ecosistema bancario regulado"
description: Caso de Product Discovery en banca. Acompañé células de producto para separar fricciones de experiencia, restricciones regulatorias y dependencias técnicas, y traducir evidencia en criterios de alcance y priorización.
dek: "En un banco, las decisiones de diseño pueden estar condicionadas por requisitos regulatorios, mecanismos de seguridad, infraestructura tecnológica, procesos internos y circuitos de aprobación. Acompañé a células de producto a comprender las relaciones entre esas dimensiones para evaluar alternativas dentro de las condiciones reales del producto."
card: "Acompañamiento a equipos de producto en procesos de discovery dentro de un ecosistema financiero regulado, integrando necesidades de usuarios, objetivos de negocio y restricciones técnicas y organizacionales."
capabilities: [discovery, research]
context: "Banca y servicios financieros · células de Producto, Diseño, Tecnología y referentes de negocio"
tags: [Product Discovery, UX Research, Regulated Products, Systems Thinking, Stakeholder Management]
period: "2025–2026"
role: "Senior UX Researcher · investigación, discovery y acompañamiento metodológico"
methods:
  - { icon: interview, label: "Entrevistas con stakeholders y usuarios" }
  - { icon: flow, label: "Análisis de flujos" }
  - { icon: coding, label: "Clasificación por tipo de restricción" }
status_type: research
status_label: "Acompañamiento a células de producto"
summary:
  problem: Las células de producto tenían preguntas abiertas sobre flujos e iniciativas en un entorno donde cada cambio debía ser viable para Negocio, Tecnología y Cumplimiento.
  decision: Qué iniciativas priorizar, qué flujos ajustar y qué alcance definir sin ignorar restricciones regulatorias ni dependencias.
  contribution: Relevé contexto, restricciones y perspectivas de stakeholders y usuarios, y ayudé a traducir hallazgos en criterios de priorización, ajustes de flujos y redefinición de iniciativas.
  method: Entrevistas con stakeholders y usuarios, análisis de flujos y clasificación de problemas por tipo de restricción.
  outcome: "Criterios para distinguir problemas de experiencia, dependencias y supuestos, usados para definir el alcance de las iniciativas."
arc:
  start: "Preguntas abiertas de las células de producto sobre flujos e iniciativas, en un entorno regulado."
  question: "¿Qué parte de cada fricción es de experiencia, cuál es regulatoria y cuál depende de otros sistemas o áreas?"
  deliverable: "Mapa de actores, clasificación de fricciones por tipo de restricción y criterios de priorización y alcance."
  recommendation: "Orientar cada hallazgo hacia quien puede resolverlo y comparar solo alternativas que respeten las restricciones."
contribution:
  mine:
    - "Colaboré con las células en la definición de preguntas de investigación y necesidades de información."
    - "Hice entrevistas con stakeholders y usuarios y análisis de flujos."
    - "Clasifiqué las fricciones por tipo de restricción: experiencia, regulación, dependencia técnica o política interna."
    - "Diseñé instancias colaborativas para construir criterios compartidos de priorización."
  team:
    - "Trabajé desde una consultora, asignada al banco, con células de Producto, Diseño y Tecnología y con referentes de negocio."
  decided: "Las células de producto."
deliverables:
  - "Mapa de actores y de lo que cada área necesita para avanzar"
  - "Clasificación de fricciones por tipo de restricción"
  - "Criterios de priorización, ajustes de flujos y redefinición de iniciativas"
recommendations:
  - "Clasificar cada fricción antes de proponer una solución: experiencia, regulación, dependencia técnica o política interna."
  - "Mantener los controles obligatorios y explicarlos mejor cuando generan fricción."
  - "Anticipar qué evidencia necesita cada área antes de presentar una propuesta."
  - "Definir el alcance de cada iniciativa: qué entra, qué queda afuera y qué requiere validación de otra área."
toc:
  - { id: contexto, label: "Contexto y desafío" }
  - { id: rol, label: "Mi contribución" }
  - { id: actores, label: "Las capas del problema" }
  - { id: clasificar, label: "Abordaje" }
  - { id: decidir, label: "Contribución a las decisiones" }
  - { id: entrega, label: "Entregables y recomendaciones" }
  - { id: resultados, label: "Resultados y estado" }
  - { id: reflexion, label: "Reflexión profesional" }
related: [app-productores, rediseno-workshop-tecnico, gobernanza-ia]
og_image: /assets/og/es/discovery-banca.png
---
<section id="contexto" markdown="1">
## Contexto y desafío

El desarrollo de productos bancarios requiere considerar factores que exceden la interacción directa entre las personas y las interfaces digitales.

Las decisiones de diseño pueden estar condicionadas por requisitos regulatorios, mecanismos de seguridad, infraestructura tecnológica, procesos internos y circuitos de aprobación. En este contexto, una oportunidad de mejora identificada desde la experiencia de usuario no siempre puede resolverse con una modificación aislada de la interfaz.

El desafío de la investigación consiste en comprender las relaciones entre estas dimensiones y proporcionar información que permita evaluar alternativas dentro de las condiciones reales del producto.

</section>

<section id="rol" markdown="1">
## Mi contribución

Acompañé a células de producto en iniciativas de investigación y discovery, colaborando en la definición de preguntas, el análisis de flujos y la identificación de necesidades de información.

{% include contribution.html %}

</section>

<section id="actores" markdown="1">
## Comprender las distintas capas de un problema

Un problema de experiencia en un producto regulado involucra a actores con perspectivas y responsabilidades distintas.

<figure class="artifact" aria-labelledby="d1-t">
{% include artifact-head.html id="d1" kind="illustrative" title="Mapa de actores de una iniciativa digital" question="¿Quiénes condicionan una decisión de producto en banca y qué necesita cada uno para aprobarla?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Mapa de actores" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Actor</th><th scope="col">Qué le importa</th><th scope="col">Qué necesita ver para avanzar</th><th scope="col">Cómo intervino en el discovery</th></tr></thead>
<tbody>
<tr><th scope="row">Personas usuarias (clientes y perfiles internos)</th><td data-label="Le importa">Completar su tarea con claridad y seguridad</td><td data-label="Necesita">Un flujo comprensible</td><td data-label="Intervención">Entrevistas y análisis de flujos</td></tr>
<tr><th scope="row">Negocio</th><td data-label="Le importa">Objetivo y prioridad de la iniciativa</td><td data-label="Necesita">Impacto esperado y alcance</td><td data-label="Intervención">Entrevistas y priorización</td></tr>
<tr><th scope="row">Tecnología</th><td data-label="Le importa">Viabilidad, dependencias y sistemas existentes</td><td data-label="Necesita">Qué cambia y qué se integra</td><td data-label="Intervención">Revisión de dependencias</td></tr>
<tr><th scope="row">Cumplimiento y riesgo</th><td data-label="Le importa">Requisitos normativos y controles</td><td data-label="Necesita">Que el cambio no debilite un control</td><td data-label="Intervención">Validación de restricciones</td></tr>
<tr><th scope="row">Diseño</th><td data-label="Le importa">Coherencia de la experiencia</td><td data-label="Necesita">Evidencia para decidir entre alternativas</td><td data-label="Intervención">Trabajo conjunto en alternativas</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> anticipar qué evidencia necesitaba cada área antes de presentar una propuesta, en lugar de descubrir objeciones al final. Ejemplo ilustrativo de la estructura de análisis; no describe la organización.</figcaption>
</figure>

</section>

<section id="clasificar" markdown="1">
## Abordaje

El trabajo se orientó a organizar el conocimiento existente, identificar incertidumbres y facilitar la delimitación de problemas abordables.

Las necesidades de usuario se analizaron en relación con las condiciones del producto y las posibilidades de intervención de los equipos. Cada fricción se clasificó según su origen: experiencia, regulación, dependencia técnica o política interna. Esto permitió construir preguntas de investigación más contextualizadas y aportar criterios para discutir prioridades y alternativas de solución.

<figure class="artifact" aria-labelledby="d2-t">
{% include artifact-head.html id="d2" kind="illustrative" title="Clasificación de fricciones por tipo de restricción" question="¿Qué se puede cambiar desde el producto y qué requiere otra área?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Clasificación de fricciones" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Tipo</th><th scope="col">Pregunta de control</th><th scope="col">Tratamiento</th><th scope="col">Quién valida</th></tr></thead>
<tbody>
<tr><th scope="row">Fricción de experiencia</th><td data-label="Pregunta">¿Puede simplificarse sin afectar un control?</td><td data-label="Tratamiento">Explorar alternativas de diseño</td><td data-label="Valida">Producto y Diseño</td></tr>
<tr><th scope="row">Restricción regulatoria</th><td data-label="Pregunta">¿Es obligatoria? ¿Qué margen deja?</td><td data-label="Tratamiento">Mantener el control y explicarlo mejor</td><td data-label="Valida">Cumplimiento</td></tr>
<tr><th scope="row">Dependencia técnica</th><td data-label="Pregunta">¿Qué sistema o equipo bloquea el cambio?</td><td data-label="Tratamiento">Coordinar y secuenciar</td><td data-label="Valida">Tecnología</td></tr>
<tr><th scope="row">Política interna</th><td data-label="Pregunta">¿Quién la definió y puede revisarse?</td><td data-label="Tratamiento">Escalar con evidencia</td><td data-label="Valida">Negocio</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> evitar recomendaciones inviables y orientar cada hallazgo hacia quien podía resolverlo. Ejemplo ilustrativo: no atribuye hallazgos particulares al cliente.</figcaption>
</figure>

</section>

<section id="decidir" markdown="1">
## Contribución a las decisiones de producto

El trabajo de discovery permitió abordar las oportunidades de mejora considerando diferentes dimensiones de factibilidad. La investigación ayudó a los equipos a distinguir entre problemas de experiencia, dependencias que requerían coordinación y supuestos que todavía debían contrastarse.

Desde esta perspectiva, la investigación funcionó como un insumo para la definición del alcance y la planificación del trabajo interdisciplinario.

<figure class="artifact" aria-labelledby="d3-t">
{% include artifact-head.html id="d3" kind="illustrative" title="Cadena de evidencia a decisión" question="¿Cómo se conecta un hallazgo con una definición de alcance?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Cadena de evidencia a decisión">
<ol class="seq__steps">
<li class="seq__step" data-title="Pregunta">
<h4 class="seq__title"><span class="n">1</span> Pregunta</h4>
<p class="seq__text">Se formula como incertidumbre que bloquea una decisión, no como tema a investigar.</p>
<ul class="flow-steps"><li class="is-pain"><strong>Pregunta</strong>¿Qué impide completar el flujo X?</li><li><strong>Hallazgo</strong>—</li><li><strong>Alternativas</strong>—</li><li><strong>Decisión</strong>—</li></ul>
</li>
<li class="seq__step" data-title="Hallazgo clasificado">
<h4 class="seq__title"><span class="n">2</span> Hallazgo clasificado</h4>
<p class="seq__text">Cada hallazgo lleva su tipo de restricción y el nivel de evidencia.</p>
<ul class="flow-steps"><li><strong>Pregunta</strong>¿Qué impide completar el flujo X?</li><li class="is-pain"><strong>Hallazgo</strong>Un paso obligatorio no se entiende<span class="tag">Restricción regulatoria</span></li><li><strong>Alternativas</strong>—</li><li><strong>Decisión</strong>—</li></ul>
</li>
<li class="seq__step" data-title="Alternativas viables">
<h4 class="seq__title"><span class="n">3</span> Alternativas viables</h4>
<p class="seq__text">Solo se comparan alternativas que respetan la restricción.</p>
<ul class="flow-steps"><li><strong>Pregunta</strong>¿Qué impide completar el flujo X?</li><li><strong>Hallazgo</strong>Un paso obligatorio no se entiende</li><li class="is-pain"><strong>Alternativas</strong>Explicar el porqué · reordenar · anticipar requisitos</li><li><strong>Decisión</strong>—</li></ul>
</li>
<li class="seq__step" data-title="Alcance">
<h4 class="seq__title"><span class="n">4</span> Alcance</h4>
<p class="seq__text">La decisión define qué entra, qué queda fuera y qué requiere validación con otra área.</p>
<ul class="flow-steps"><li><strong>Pregunta</strong>¿Qué impide completar el flujo X?</li><li><strong>Hallazgo</strong>Un paso obligatorio no se entiende</li><li><strong>Alternativas</strong>Explicar el porqué · reordenar · anticipar requisitos</li><li class="is-decision"><strong>Decisión</strong>Priorizar, redefinir o descartar con criterio explícito</li></ul>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que las células discutieran alcance a partir de evidencia y restricciones explícitas. Ejemplo genérico construido para el portfolio; no representa una iniciativa real.</figcaption>
</figure>

</section>

<section id="entrega" markdown="1">
## Entregables y recomendaciones

{% include delivery.html %}
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Acompañamiento metodológico a células de producto y traducción de hallazgos en criterios de priorización, ajustes de flujos y redefinición de iniciativas.</p></li>
</ul>
<h3 class="next-steps">Qué queda por validar</h3>
<ul>
<li>Las decisiones específicas, cifras de impacto y pantallas no se publican: están sujetas a restricciones de confidencialidad.</li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Reflexión profesional

En entornos regulados, una experiencia digital forma parte de un sistema más amplio. Además de identificar necesidades, Research ayuda a los equipos a comprenderlas dentro del contexto en el que deberán tomar decisiones.

Por confidencialidad, este caso muestra el método y no los resultados de una iniciativa particular.

</section>
