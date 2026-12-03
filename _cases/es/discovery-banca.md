---
lang: es
ref: discovery-banca
order: 4
featured: false
permalink: /casos/discovery-banca-regulada/
short_title: Discovery en banca regulada
title: "Discovery en banca: qué se puede cambiar y qué no"
description: Caso de Product Discovery en banca. Acompañé células de producto para separar fricciones de experiencia, restricciones regulatorias y dependencias técnicas, y traducir evidencia en criterios de alcance y priorización.
dek: En banca, muchas fricciones no se pueden eliminar porque responden a normas, controles de riesgo o dependencias técnicas. Acompañé células de producto en discovery para distinguir qué se podía cambiar, qué había que explicar mejor y qué exigía coordinar con otras áreas.
card: Acompañé células de producto para distinguir fricciones de experiencia, restricciones regulatorias y dependencias técnicas, y convertir la evidencia en criterios de alcance y priorización.
capabilities: [product-research, cx-service-design]
context: Banca · productos digitales con requisitos regulatorios
role: Senior UX Researcher · soporte metodológico a células de producto (vía consultora)
methods:
  - { icon: interview, label: "Entrevistas con stakeholders y usuarios" }
  - { icon: flow, label: "Análisis de flujos" }
  - { icon: coding, label: "Clasificación por tipo de restricción" }
status_type: delivered
status_label: Acompañamiento a células de producto
summary:
  problem: Las células de producto tenían preguntas abiertas sobre flujos e iniciativas en un entorno donde cada cambio debía ser viable para Negocio, Tecnología y Cumplimiento.
  decision: Qué iniciativas priorizar, qué flujos ajustar y qué alcance definir sin ignorar restricciones regulatorias ni dependencias.
  contribution: Relevé contexto, restricciones y perspectivas de stakeholders y usuarios, y ayudé a traducir hallazgos en criterios de priorización, ajustes de flujos y redefinición de iniciativas.
  method: Entrevistas con stakeholders y usuarios, análisis de flujos y clasificación de problemas por tipo de restricción. El tipo de problema indica quién puede resolverlo.
  outcome: Contribución documentada al discovery de las células. Los hallazgos y decisiones específicos por iniciativa son confidenciales y no se publican.
toc:
  - { id: contexto, label: Contexto y restricciones }
  - { id: rol, label: Mi rol y alcance }
  - { id: actores, label: Actores y perspectivas }
  - { id: clasificar, label: Clasificar el problema }
  - { id: decidir, label: De evidencia a alcance }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [app-productores, rediseno-workshop-tecnico, gobernanza-ia]
og_image: /assets/og/es/discovery-banca.png
---
<section id="contexto" markdown="1">
## Contexto y restricciones

Diseñar en un banco implica trabajar con reglas que no dependen del equipo de producto: requisitos regulatorios, políticas de riesgo, controles de seguridad, sistemas heredados y circuitos de aprobación entre áreas. Los ciclos de cambio son más largos y el margen de error, menor.

En ese contexto, un discovery que solo enumera dolores de usuarios no ayuda a decidir. El equipo necesita saber **qué tipo de problema** tiene delante, porque de eso depende quién puede resolverlo y en cuánto tiempo.
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi parte</h3><ul><li>Acompañé células de producto en procesos de discovery.</li><li>Relevé contexto, restricciones y perspectivas internas y de usuarios.</li><li>Asesoré metodológicamente la formulación de preguntas y el análisis de flujos.</li><li>Ayudé a traducir hallazgos en priorización, ajustes de flujos y redefinición de iniciativas.</li></ul></div>
<div><h3>Cómo leer este caso</h3><ul><li>Trabajé desde una consultora, asignada a un banco.</li><li>Las decisiones las tomaron las células de producto.</li><li>Por confidencialidad no se describen iniciativas, hallazgos ni pantallas. Los artefactos muestran el método con ejemplos genéricos.</li></ul></div>
</div>
</section>

<section id="actores" markdown="1">
## Actores y perspectivas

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
## Clasificar el problema antes de proponer

Ante cada fricción hacíamos la misma pregunta: **¿esto es diseño, es norma o es dependencia?** La respuesta cambiaba el tratamiento y el responsable.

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
## De evidencia a alcance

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

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Acompañamiento metodológico a células de producto y traducción de hallazgos en criterios de priorización, ajustes de flujos y redefinición de iniciativas.</p></li>
<li>{% include status.html type="pending" %}<p>Las decisiones específicas, cifras de impacto y pantallas no se publican: son confidenciales y no tengo evidencia documentada que pueda compartirse.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

Por confidencialidad, este caso muestra el método y no los resultados. En entornos regulados, **clasificar el problema es parte del research**: evita armar propuestas que después no se pueden aprobar.
</section>
