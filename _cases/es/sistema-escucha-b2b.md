---
lang: es
ref: sistema-escucha-b2b
order: 5
featured: true
featured_order: 2
permalink: /casos/sistema-escucha-b2b/
short_title: Sistema de escucha y satisfacción B2B
title: "De un pedido de encuesta a un sistema de escucha de clientes B2B"
description: Caso de CX y Service Design en una consultora B2B. Reencuadré un pedido de CSAT como sistema de escucha con blueprints AS-IS y TO-BE, instrumentos, taxonomía, reglas de derivación, automatizaciones y un piloto por validar.
dek: El pedido inicial era medir la satisfacción de clientes con una encuesta. La investigación mostró que faltaba algo más que un indicador. Hacía falta un circuito para escuchar, clasificar, derivar y cerrar el feedback. Diseñé ese sistema.
card: "Reencuadré un pedido de CSAT como sistema de escucha: blueprints AS-IS y TO-BE, momentos de medición, taxonomía, derivación, close-the-loop y automatizaciones. MVP diseñado; piloto pendiente."
why: es el caso más completo de Service Design y CX, y muestra cómo paso de un diagnóstico a un modelo operativo con responsables.
capabilities: [cx-service-design, facilitation, research-ops]
context: Consultora tecnológica B2B · proyecto interno de Operaciones
role: Research, Service Design y diseño metodológico
methods:
  - { icon: interview, label: "Entrevistas semiestructuradas" }
  - { icon: affinity, label: "Affinity mapping" }
  - { icon: blueprint, label: "Service blueprint AS-IS y TO-BE" }
  - { icon: workshop, label: "Workshops" }
status_type: pending
status_label: MVP diseñado · simulacro y piloto pendientes
summary:
  problem: La información sobre la satisfacción de los clientes existía, pero llegaba por conversaciones informales, en momentos distintos, sin criterio común ni responsable de cierre.
  decision: Si alcanzaba con una encuesta de CSAT o había que diseñar un circuito completo de escucha y gestión, y cómo implementarlo sin sobrecargar a los equipos.
  contribution: Investigué el circuito actual con líderes y referentes operativos, facilité workshops, diseñé la arquitectura de escucha, instrumentos, taxonomía, reglas de derivación, automatizaciones y el plan de MVP, simulacro y piloto.
  method: Entrevistas semiestructuradas y affinity mapping para entender el circuito; service blueprint AS-IS y TO-BE para hacerlo visible; workshops para acordar responsables. Sin un circuito de gestión, la encuesta solo habría medido.
  outcome: "El sistema está diseñado y el MVP definido. Simulacro y piloto pendientes: todavía no hay resultados de satisfacción, cobertura ni retención medidos."
toc:
  - { id: contexto, label: Contexto y problema }
  - { id: decision, label: La decisión en juego }
  - { id: rol, label: Mi rol y alcance }
  - { id: plan, label: Plan de investigación }
  - { id: sintesis, label: De observaciones a patrones }
  - { id: blueprint, label: Blueprint AS-IS y TO-BE }
  - { id: arquitectura, label: Arquitectura de escucha }
  - { id: instrumentos, label: Instrumentos }
  - { id: gestion, label: Taxonomía y derivación }
  - { id: automatizacion, label: Automatización y tableros }
  - { id: implementacion, label: MVP, piloto y roadmap }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [research-ops, laboratorio-cocreacion, back-office-validacion]
og_image: /assets/og/es/sistema-escucha-b2b.png
---
<section id="contexto" markdown="1">
## Contexto y problema

En una consultora que presta servicios a otras empresas, la relación con cada cliente se sostiene en proyectos largos, con varios equipos involucrados. Operaciones necesitaba saber cómo estaba esa relación para anticipar problemas, y el pedido inicial fue concreto: **implementar una encuesta de satisfacción (CSAT)**.

La información, sin embargo, ya existía. Llegaba por conversaciones con líderes de cuenta, comentarios en reuniones de seguimiento o reclamos puntuales. El problema era que se producía en momentos distintos, con criterios distintos y sin un registro común ni alguien responsable de cerrarla.
</section>

<section id="decision" markdown="1">
## La decisión en juego

<p class="pull">¿Medir la satisfacción o diseñar el servicio que convierte cada señal en una acción con responsable?</p>

Una encuesta aislada habría producido un número sin capacidad de respuesta. La decisión real era **qué circuito de escucha necesitaba la organización** y cuánto de ese circuito podía implementarse primero, sin sumar una carga que los equipos no pudieran sostener.
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi parte</h3><ul><li>Planifiqué y conduje la investigación del circuito actual.</li><li>Sinteticé con affinity mapping y construí el blueprint AS-IS.</li><li>Diseñé y facilité workshops para acordar el TO-BE y los responsables.</li><li>Diseñé instrumentos, taxonomía, reglas de derivación y close-the-loop.</li><li>Especifiqué automatizaciones, vistas de seguimiento y el plan de MVP, simulacro y piloto.</li></ul></div>
<div><h3>Cómo leer este caso</h3><ul><li>Diferencio en cada sección qué fue diagnóstico realizado, qué fue decisión de diseño y qué está pendiente de implementar o medir.</li><li>La documentación original es interna. Todos los artefactos son reconstrucciones con contenido ilustrativo y sin datos de clientes.</li></ul></div>
</div>
</section>

<section id="plan" markdown="1">
## Plan de investigación

<figure class="artifact" aria-labelledby="e1-t">
{% include artifact-head.html id="e1" kind="reconstruction" title="Research plan: objetivos, preguntas y fuentes" question="¿Qué había que entender antes de diseñar cualquier instrumento?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Research plan" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Objetivo</th><th scope="col">Preguntas</th><th scope="col">Fuente</th><th scope="col">Técnica</th></tr></thead>
<tbody>
<tr><th scope="row">Entender cómo circula hoy el feedback</th><td data-label="Preguntas">¿Cuándo y por qué canal llega? ¿Quién lo registra?</td><td data-label="Fuente">Líderes de cuenta y referentes operativos</td><td data-label="Técnica">Entrevistas semiestructuradas</td></tr>
<tr><th scope="row">Identificar actores y responsabilidades</th><td data-label="Preguntas">¿Quién decide qué hacer con una señal? ¿Quién avisa al cliente?</td><td data-label="Fuente">Operaciones, Comercial, equipos de servicio</td><td data-label="Técnica">Entrevistas y mapa de actores</td></tr>
<tr><th scope="row">Detectar momentos críticos de la relación</th><td data-label="Preguntas">¿En qué momentos cambia la percepción del servicio?</td><td data-label="Fuente">Líderes y referentes</td><td data-label="Técnica">Entrevistas y blueprint AS-IS</td></tr>
<tr><th scope="row">Definir qué es una señal accionable</th><td data-label="Preguntas">¿Qué diferencia un problema, una necesidad nueva y un reconocimiento?</td><td data-label="Fuente">Workshop con stakeholders</td><td data-label="Técnica">Cocreación de taxonomía</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que la investigación se enfocara en el circuito y no en el cuestionario. Reconstrucción sintetizada; no se publican cantidades de entrevistas ni nombres de áreas internas.</figcaption>
</figure>
</section>

<section id="sintesis" markdown="1">
## De observaciones a patrones

<figure class="artifact" aria-labelledby="e2-t">
{% include artifact-head.html id="e2" kind="synthetic" title="Affinity mapping: de notas sueltas a patrones" question="¿Qué tenían en común las observaciones de distintos equipos?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Affinity mapping">
<ol class="seq__steps">
<li class="seq__step" data-title="Observaciones sueltas">
<h4 class="seq__title"><span class="n">1</span> Observaciones sueltas</h4>
<p class="seq__text">Cada nota es una observación de entrevista, escrita como hecho y no como opinión.</p>
<ul class="notes-loose">
<li>El feedback llega en la reunión mensual, si el cliente lo menciona</li>
<li>Cada líder anota los comentarios en un lugar distinto</li>
<li>Un reclamo se resolvió, pero nadie le avisó al cliente</li>
<li>Una necesidad nueva quedó en una charla y no llegó a Comercial</li>
<li>No está claro quién decide si algo es urgente</li>
<li>Los reconocimientos al equipo no quedan registrados</li>
<li>La renovación se entera tarde de los problemas</li>
<li>Se pregunta "¿cómo venimos?" sin escala común</li>
</ul>
</li>
<li class="seq__step" data-title="Clusters">
<h4 class="seq__title"><span class="n">2</span> Clusters</h4>
<p class="seq__text">Las notas se agrupan por lo que revelan del circuito, no por el área que las mencionó.</p>
<div class="board">
<div class="cluster cluster--1"><h4>Captura informal</h4><ul><li>El feedback llega en la reunión mensual, si el cliente lo menciona</li><li>Se pregunta "¿cómo venimos?" sin escala común</li></ul></div>
<div class="cluster cluster--2"><h4>Registro disperso</h4><ul><li>Cada líder anota los comentarios en un lugar distinto</li><li>Los reconocimientos al equipo no quedan registrados</li></ul></div>
<div class="cluster cluster--3"><h4>Sin responsable de cierre</h4><ul><li>Un reclamo se resolvió, pero nadie le avisó al cliente</li><li>No está claro quién decide si algo es urgente</li></ul></div>
<div class="cluster cluster--4"><h4>Señales que no llegan</h4><ul><li>Una necesidad nueva quedó en una charla y no llegó a Comercial</li><li>La renovación se entera tarde de los problemas</li></ul></div>
</div>
</li>
<li class="seq__step" data-title="Patrones e implicancias">
<h4 class="seq__title"><span class="n">3</span> Patrones e implicancias de diseño</h4>
<p class="seq__text">Cada cluster se traduce en un componente que el sistema debe tener.</p>
<div class="board">
<div class="cluster cluster--1"><h4>Captura informal</h4><p class="insight">→ Momentos de medición definidos y una escala comparable</p></div>
<div class="cluster cluster--2"><h4>Registro disperso</h4><p class="insight">→ Un registro común con categorías compartidas</p></div>
<div class="cluster cluster--3"><h4>Sin responsable de cierre</h4><p class="insight">→ Reglas de derivación, responsables y close-the-loop</p></div>
<div class="cluster cluster--4"><h4>Señales que no llegan</h4><p class="insight">→ Rutas específicas para oportunidades comerciales y temas recurrentes</p></div>
</div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> mostrar que el problema estaba en la gestión del feedback y justificar el reencuadre ante Operaciones. Datos sintéticos: las notas son ejemplos representativos redactados para el portfolio, no verbatims.</figcaption>
</figure>
</section>

<section id="blueprint" markdown="1">
## Blueprint AS-IS y TO-BE

El blueprint hizo visible lo que pasaba detrás de la relación con el cliente. La secuencia compara el estado actual con el diseño propuesto, con las mismas etapas y capas.

<figure class="artifact artifact--bleed" aria-labelledby="e3-t">
{% include artifact-head.html id="e3" kind="reconstruction" title="Service blueprint de la relación de servicio" question="¿Dónde se pierde hoy el feedback y qué tiene que pasar para que se gestione?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Blueprint AS-IS y TO-BE">
<ol class="seq__steps">
<li class="seq__step" data-title="AS-IS: circuito actual">
<h4 class="seq__title"><span class="n">1</span> AS-IS · circuito actual</h4>
<div class="table-scroll" role="region" aria-label="Blueprint AS-IS" tabindex="0">
<table class="blueprint matrix--stack matrix">
<thead><tr><th scope="col">Capa</th><th scope="col">Inicio del servicio</th><th scope="col">Seguimiento</th><th scope="col">Entregas e hitos</th><th scope="col">Renovación</th></tr></thead>
<tbody>
<tr><th scope="row">Cliente</th><td data-label="Inicio">Comparte expectativas</td><td data-label="Seguimiento">Comenta en reuniones</td><td data-label="Entregas">Evalúa el entregable</td><td data-label="Renovación">Decide continuidad</td></tr>
<tr class="line-of-visibility"><th scope="row">Equipo (frontstage)</th><td data-label="Inicio">Acuerdo inicial</td><td data-label="Seguimiento">Conversación informal<span class="pain">Sin escala común</span></td><td data-label="Entregas">Presenta resultados</td><td data-label="Renovación">Revisión de cuenta<span class="pain">Se entera tarde</span></td></tr>
<tr><th scope="row">Backstage</th><td data-label="Inicio">Sin registro de expectativas</td><td data-label="Seguimiento">Notas dispersas<span class="pain">Registro disperso</span></td><td data-label="Entregas">Sin captura de feedback</td><td data-label="Renovación">Escalamiento variable<span class="pain">Sin responsable</span></td></tr>
<tr><th scope="row">Soporte</th><td data-label="Inicio">—</td><td data-label="Seguimiento">—</td><td data-label="Entregas">—</td><td data-label="Renovación">—</td></tr>
</tbody>
</table>
</div>
</li>
<li class="seq__step" data-title="TO-BE: sistema propuesto">
<h4 class="seq__title"><span class="n">2</span> TO-BE · sistema propuesto</h4>
<div class="table-scroll" role="region" aria-label="Blueprint TO-BE" tabindex="0">
<table class="blueprint matrix--stack matrix">
<thead><tr><th scope="col">Capa</th><th scope="col">Inicio del servicio</th><th scope="col">Seguimiento</th><th scope="col">Entregas e hitos</th><th scope="col">Renovación</th></tr></thead>
<tbody>
<tr><th scope="row">Cliente</th><td data-label="Inicio">Comparte expectativas</td><td data-label="Seguimiento">Responde medición periódica</td><td data-label="Entregas">Responde escucha operativa</td><td data-label="Renovación">Recibe devolución de acciones<span class="gain">Close-the-loop</span></td></tr>
<tr class="line-of-visibility"><th scope="row">Equipo (frontstage)</th><td data-label="Inicio">Registra expectativas<span class="gain">Línea de base</span></td><td data-label="Seguimiento">Conversa con datos comparables</td><td data-label="Entregas">Revisa respuesta con el cliente</td><td data-label="Renovación">Revisión con historial</td></tr>
<tr><th scope="row">Backstage</th><td data-label="Inicio">Alta en registro común</td><td data-label="Seguimiento">Clasificación por taxonomía<span class="gain">Criterio común</span></td><td data-label="Entregas">Derivación por reglas<span class="gain">Responsable asignado</span></td><td data-label="Renovación">Salud de cartera</td></tr>
<tr><th scope="row">Soporte (sistemas)</th><td data-label="Inicio">Disparo de invitación</td><td data-label="Seguimiento">Recordatorios</td><td data-label="Entregas">Tarea en gestor de proyectos</td><td data-label="Renovación">Registro en CRM</td></tr>
</tbody>
</table>
</div>
</li>
</ol>
</div>
<p class="bp-legend"><span><span aria-hidden="true" style="font-weight:700">▲</span> Punto de dolor (AS-IS)</span><span><span aria-hidden="true" style="font-weight:700">●</span> Mejora de diseño (TO-BE)</span><span>Línea punteada: línea de visibilidad</span></p>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que Operaciones viera el problema como un circuito y acordara el TO-BE como objetivo de diseño. Reconstrucción del blueprint con contenido sintetizado: las etapas y capas siguen el original; los textos no reproducen el documento interno. El AS-IS fue diagnóstico realizado; el TO-BE es una propuesta de diseño.</figcaption>
</figure>
</section>

<section id="arquitectura" markdown="1">
## Arquitectura de escucha

La decisión central de diseño fue **separar dos tipos de escucha** que responden a preguntas distintas y conectarlas en un registro común.

<figure class="artifact" aria-labelledby="e4-t">
{% include artifact-head.html id="e4" kind="reconstruction" title="Escucha periódica y operativa: momentos y disparadores" question="¿Cuándo preguntar, a quién y con qué propósito?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Momentos de escucha" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Tipo</th><th scope="col">Pregunta que responde</th><th scope="col">Disparador</th><th scope="col">Criterio de elegibilidad</th><th scope="col">Uso</th></tr></thead>
<tbody>
<tr><th scope="row">Escucha periódica</th><td data-label="Responde">¿Cómo evoluciona la satisfacción de la cartera?</td><td data-label="Disparador">Calendario (cadencia a definir en el piloto)</td><td data-label="Elegibilidad">Cuentas activas con un mínimo de antigüedad</td><td data-label="Uso">CSAT comparable en el tiempo</td></tr>
<tr><th scope="row">Escucha operativa · inicio</th><td data-label="Responde">¿Las expectativas quedaron claras?</td><td data-label="Disparador">Inicio de proyecto o servicio</td><td data-label="Elegibilidad">Nuevo proyecto</td><td data-label="Uso">Línea de base de expectativas</td></tr>
<tr><th scope="row">Escucha operativa · hito</th><td data-label="Responde">¿El entregable cumplió lo esperado?</td><td data-label="Disparador">Entrega o hito acordado</td><td data-label="Elegibilidad">Hito con entregable</td><td data-label="Uso">Detección temprana de problemas</td></tr>
<tr><th scope="row">Escucha operativa · cierre</th><td data-label="Responde">¿Qué funcionó y qué mejorar?</td><td data-label="Disparador">Fin de proyecto</td><td data-label="Elegibilidad">Proyecto finalizado</td><td data-label="Uso">Aprendizajes y oportunidades</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> evitar encuestar de más y que cada pregunta tuviera un uso definido. Reconstrucción: la estructura sigue la decisión de diseño; cadencias y umbrales quedan para validar en el piloto.</figcaption>
</figure>
</section>

<section id="instrumentos" markdown="1">
## Instrumentos

La encuesta tenía que servir a dos públicos del cliente que evalúan cosas distintas: quien decide la contratación y quien trabaja día a día con el equipo. La solución fue **una estructura común con una pregunta que cambia según el rol**.

<figure class="artifact" aria-labelledby="e5-t">
{% include artifact-head.html id="e5" kind="reconstruction" title="Encuesta CSAT por rol" question="¿Cómo comparar entre cuentas y, a la vez, escuchar a perfiles que valoran cosas distintas?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Estructura de la encuesta" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">#</th><th scope="col">Decisor</th><th scope="col">Referente operativo</th><th scope="col">Respuesta</th></tr></thead>
<tbody>
<tr><th scope="row">P1</th><td data-label="Decisor">Satisfacción general con el servicio en el período</td><td data-label="Referente">Igual</td><td data-label="Respuesta">Escala de 1 a 5</td></tr>
<tr><th scope="row">P2</th><td data-label="Decisor">Aspectos que más influyeron en la valoración</td><td data-label="Referente">Igual</td><td data-label="Respuesta">Obligatoria · formato en prueba A/B</td></tr>
<tr><th scope="row">P3</th><td data-label="Decisor">Satisfacción con los resultados obtenidos</td><td data-label="Referente">Satisfacción con los conocimientos técnicos del equipo</td><td data-label="Respuesta">Escala de 1 a 5</td></tr>
<tr><th scope="row">P4</th><td data-label="Decisor">Satisfacción con el seguimiento de la persona responsable de la cuenta</td><td data-label="Referente">Igual</td><td data-label="Respuesta">Escala de 1 a 5</td></tr>
<tr><th scope="row">P5</th><td data-label="Decisor">Algo más sobre la valoración</td><td data-label="Referente">Igual</td><td data-label="Respuesta">Opcional · texto libre</td></tr>
</tbody>
</table>
</div>
<div class="compare" style="margin-top:1rem">
<div><h4>Decisiones de diseño</h4><ul>
<li><strong>Indicador en porcentaje, no en promedio.</strong> El promedio esconde al cliente que puso un 1: cinco respuestas de 5, 5, 5, 5 y 1 promedian 4,2.</li>
<li><strong>P4 sin siglas internas ni nombres.</strong> El cliente no conoce la sigla del rol y la pregunta busca entender qué valora del seguimiento, no evaluar a una persona.</li>
<li><strong>De 2 a 4 minutos.</strong> En B2B responde gente con poco tiempo, varias veces al año.</li>
</ul></div>
<div class="after"><h4>Tres formatos para P2, a probar</h4><ul>
<li><strong>Selección múltiple:</strong> rápida y con “Otro”, pero no distingue si un aspecto pesó a favor o en contra.</li>
<li><strong>Abierta:</strong> da matices, pero cuesta más y se superpone con P5.</li>
<li><strong>Cuadro de influencia:</strong> explicita el peso de cada aspecto, pero obliga a completar todas las filas y se lee peor en el celular.</li>
</ul></div>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> acordar un instrumento corto y comparable que también distingue lo que valora cada rol. Reconstrucción: las preguntas están parafraseadas y se omiten nombres internos.</figcaption>
</figure>

<figure class="artifact" aria-labelledby="e5b-t">
{% include artifact-head.html id="e5b" kind="reconstruction" title="Por qué cada regla se definió así" question="¿Qué evidencia sostiene cada decisión de la medición?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Decisiones y fundamentos" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Decisión</th><th scope="col">Fundamento</th><th scope="col">Fuente</th></tr></thead>
<tbody>
<tr><th scope="row">La invitación la firma la persona que lleva la cuenta</th><td data-label="Fundamento">Un remitente conocido aumenta la respuesta</td><td data-label="Fuente">Investigación secundaria sobre motivación a responder</td></tr>
<tr><th scope="row">Aviso previo al cliente</th><td data-label="Fundamento">El cliente espera la encuesta y sabe quién la pide y para qué</td><td data-label="Fuente">Investigación secundaria</td></tr>
<tr><th scope="row">Un solo recordatorio, sin incentivos</th><td data-label="Fundamento">El segundo recordatorio suma poco; en ejecutivos, los incentivos no mejoran la respuesta</td><td data-label="Fuente">Investigación secundaria</td></tr>
<tr><th scope="row">Contacto rápido ante una nota baja</th><td data-label="Fundamento">Pocos clientes creen que su feedback se usa: cerrar el ciclo es lo que lo vuelve creíble</td><td data-label="Fuente">Reportes públicos de la industria</td></tr>
<tr><th scope="row">Medir cobertura de cuentas, no solo respuestas</th><td data-label="Fundamento">Más respuestas no significa escuchar a más clientes</td><td data-label="Fuente">Criterio metodológico</td></tr>
<tr><th scope="row">Preguntar en forma directa</th><td data-label="Fundamento">La ausencia de reclamos o la renovación se leían como satisfacción</td><td data-label="Fuente">Diagnóstico propio (fase 1)</td></tr>
<tr><th scope="row">No atar el % CSAT a la evaluación de desempeño</th><td data-label="Fundamento">Incentiva elegir contactos conformes y no registrar lo negativo, y sesga la medición</td><td data-label="Fuente">Criterio metodológico</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> responder con fundamentos a cada “¿por qué así?” de los stakeholders. Reconstrucción del anexo de decisiones; se omiten las cifras de terceros.</figcaption>
</figure>
</section>

<section id="gestion" markdown="1">
## Taxonomía, derivación y cierre del ciclo

La taxonomía permite que todas las señales se lean con el mismo criterio. Las reglas de derivación definen quién actúa y cuándo se considera cerrada cada una. Elegí un tipo de señal para ver su recorrido.

<figure class="artifact" aria-labelledby="e6-t">
{% include artifact-head.html id="e6" kind="reconstruction" title="Simulador de derivación del feedback" question="¿Qué pasa con cada tipo de señal desde que llega hasta que se cierra?" %}
<div class="artifact__body">
<form class="router" data-router onsubmit="return false">
<fieldset class="js-only">
<legend>Tipo de señal</legend>
<div class="router__opts">
<label><input type="radio" name="signal" value="critico" checked> Problema crítico</label>
<label><input type="radio" name="signal" value="necesidad"> Necesidad nueva</label>
<label><input type="radio" name="signal" value="reconocimiento"> Reconocimiento</label>
<label><input type="radio" name="signal" value="recurrente"> Tema recurrente</label>
</div>
</fieldset>
<div class="router__out js-only" data-router-out aria-live="polite" hidden></div>
<template data-for="critico"><strong>Problema crítico</strong><ol><li>Se registra con urgencia alta y se notifica a Operaciones y al referente de la cuenta.</li><li>El responsable contacta al cliente y define un plan.</li><li>Se cierra cuando el cliente confirma la solución y recibe la devolución.</li></ol></template>
<template data-for="necesidad"><strong>Necesidad nueva</strong><ol><li>Se registra como oportunidad y se deriva a Comercial.</li><li>Comercial evalúa con el líder de cuenta.</li><li>Se cierra cuando hay una respuesta registrada: propuesta, descarte o postergación.</li></ol></template>
<template data-for="reconocimiento"><strong>Reconocimiento</strong><ol><li>Se registra y se comparte con el equipo del servicio.</li><li>Se identifica qué práctica lo generó.</li><li>Se cierra cuando la práctica queda documentada.</li></ol></template>
<template data-for="recurrente"><strong>Tema recurrente</strong><ol><li>La taxonomía detecta el mismo tema en varias cuentas.</li><li>Se deriva al equipo de mejora en la revisión periódica.</li><li>Se cierra cuando hay una decisión registrada sobre el proceso.</li></ol></template>
<div class="table-scroll" role="region" aria-label="Reglas de derivación" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Señal</th><th scope="col">Ruta</th><th scope="col">Responsable</th><th scope="col">Criterio de cierre</th></tr></thead>
<tbody>
<tr data-signal="critico"><th scope="row">Problema crítico</th><td data-label="Ruta">Escalamiento inmediato</td><td data-label="Responsable">Operaciones + referente de la cuenta</td><td data-label="Cierre">Solución confirmada y devolución al cliente</td></tr>
<tr data-signal="necesidad"><th scope="row">Necesidad nueva</th><td data-label="Ruta">Oportunidad comercial</td><td data-label="Responsable">Comercial</td><td data-label="Cierre">Respuesta registrada</td></tr>
<tr data-signal="reconocimiento"><th scope="row">Reconocimiento</th><td data-label="Ruta">Aprendizaje interno</td><td data-label="Responsable">Equipo del servicio</td><td data-label="Cierre">Buena práctica documentada</td></tr>
<tr data-signal="recurrente"><th scope="row">Tema recurrente</th><td data-label="Ruta">Mejora de proceso</td><td data-label="Responsable">Equipo de mejora</td><td data-label="Cierre">Decisión registrada</td></tr>
</tbody>
</table>
</div>
</form>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> acordar en workshop quién es responsable de cada señal y qué significa "cerrado", incluida la detección de oportunidades comerciales. Reconstrucción de la matriz de reglas; los nombres de áreas están generalizados. En el MVP, una nota de 1 o 2 o un comentario negativo genera un caso asignado en el momento, con contacto al cliente en 48 horas hábiles; si el mismo problema aparece en tres o más cuentas, pasa al tablero de acciones de mejora.</figcaption>
</figure>
</section>

<section id="automatizacion" markdown="1">
## Automatización y tableros

Para que el sistema no dependiera de la memoria de las personas, especifiqué un workflow automatizado sobre las herramientas que la organización ya usaba: formularios, planillas, el gestor de proyectos y el CRM, conectados por un único script. Cinco criterios ordenaron el diseño:

1. **Un dato se carga una sola vez, en un solo lugar.** Cada dato tiene una fuente de verdad y un responsable.
2. **Las fechas disparan las tareas.** Mediciones, seguimientos y cierres se calculan desde las fechas del servicio.
3. **Cada aviso llega a quien tiene que actuar**, con fecha límite, el link correcto y un texto sugerido.
4. **La intervención manual queda donde aporta criterio:** conversar con el cliente, decidir una derivación, contarle qué se hizo.
5. **Sin herramientas nuevas con costo**, para que la adopción no dependa de una compra.

<figure class="artifact" aria-labelledby="e7-t">
{% include artifact-head.html id="e7" kind="concept" title="Workflow de automatización (diseñado, no implementado)" question="¿Qué pasos puede ejecutar el sistema y cuáles requieren una persona?" %}
<div class="artifact__body">
<ol class="pipeline" aria-label="Workflow">
<li><strong>Disparo</strong>Hito o calendario genera la invitación</li>
<li><strong>Respuesta</strong>Se registra en la base común</li>
<li><strong>Clasificación</strong>Por autoclasificación y taxonomía</li>
<li><strong>Derivación</strong>Se crea una tarea con responsable</li>
<li><strong>Seguimiento</strong>Recordatorio si no hay avance</li>
<li><strong>Cierre</strong>Persona confirma y devuelve al cliente</li>
</ol>
<div class="compare" style="margin-top:1rem">
<div><h4>Automático</h4><ul><li>Envío de invitaciones y recordatorios</li><li>Registro y clasificación inicial</li><li>Creación de tareas y alertas</li><li>Actualización del registro en el CRM</li></ul></div>
<div class="after"><h4>Requiere una persona</h4><ul><li>Revisar la clasificación de casos ambiguos</li><li>Contactar al cliente ante un problema</li><li>Decidir la respuesta comercial</li><li>Confirmar el cierre y la devolución</li></ul></div>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> estimar qué podía automatizarse en el MVP y dónde el criterio humano no se delegaba. Prototipo conceptual: es una especificación de diseño, no una automatización en producción.</figcaption>
</figure>

<figure class="artifact" aria-labelledby="e8-t">
{% include artifact-head.html id="e8" kind="concept" title="Arquitectura conceptual de tableros" question="¿Qué necesita ver cada audiencia para decidir?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Arquitectura de tableros" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Vista</th><th scope="col">Decisión que apoya</th><th scope="col">Métricas</th><th scope="col">Definición</th></tr></thead>
<tbody>
<tr><th scope="row">Dirección</th><td data-label="Decisión">Salud de la cartera y prioridades</td><td data-label="Métricas">CSAT, cobertura, temas principales</td><td data-label="Definición">CSAT: respuestas favorables / respuestas totales</td></tr>
<tr><th scope="row">Operaciones</th><td data-label="Decisión">Qué casos atender primero</td><td data-label="Métricas">Casos abiertos y cerrados, antigüedad</td><td data-label="Definición">Cobertura: cuentas con respuesta / cuentas elegibles</td></tr>
<tr><th scope="row">Comercial</th><td data-label="Decisión">Qué oportunidades seguir</td><td data-label="Métricas">Necesidades nuevas y su estado</td><td data-label="Definición">Tasa de respuesta: respuestas / invitaciones</td></tr>
<tr><th scope="row">Equipos de servicio</th><td data-label="Decisión">Qué mejorar en el servicio</td><td data-label="Métricas">Temas por categoría, reconocimientos</td><td data-label="Definición">Tema recurrente: misma categoría en varias cuentas</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> definir métricas antes de construir tableros, para que cada número tenga una decisión asociada. Prototipo conceptual sin datos reales.</figcaption>
</figure>
</section>

<section id="implementacion" markdown="1">
## MVP, simulacro, piloto y roadmap

<figure class="artifact" aria-labelledby="e9-t">
{% include artifact-head.html id="e9" kind="reconstruction" title="Roadmap de implementación y estado de cada componente" question="¿Qué está hecho, qué está diseñado y qué falta validar?" %}
<div class="artifact__body">
<ol class="phases" style="--n:6">
<li class="done"><strong>Diagnóstico</strong>Entrevistas, affinity, blueprint AS-IS<span class="ph-state">Realizado</span></li>
<li class="done"><strong>Diseño del sistema</strong>TO-BE, arquitectura, instrumentos, taxonomía y reglas<span class="ph-state">Realizado</span></li>
<li class="done"><strong>MVP definido</strong>Alcance mínimo, automatización y vistas<span class="ph-state">Especificado</span></li>
<li class="next"><strong>Simulacro interno</strong>Personas internas y una base acotada de clientes responden; se prueban alertas y capacitación<span class="ph-state">Planificado</span></li>
<li class="next"><strong>Piloto</strong>Medición base en 8 a 12 cuentas, al menos 2 por modalidad de servicio<span class="ph-state">Pendiente</span></li>
<li><strong>Fase escalada</strong>Fichas de feedback en inicio, seguimiento y cierre, mediciones por hito y extensión a la cartera<span class="ph-state">Pendiente</span></li>
</ol>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> acordar que la validación sería del circuito completo y no solo del envío de la encuesta: el simulacro prueba derivación, responsables y cierre antes de involucrar clientes.</figcaption>
</figure>
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="observed" %}<p>Diagnóstico: el feedback existía, pero no tenía registro común, criterio de clasificación ni responsable de cierre.</p></li>
<li>{% include status.html type="decision" %}<p>Reencuadre aceptado: el proyecto pasó de "implementar una encuesta" a diseñar un sistema de escucha con escucha periódica y operativa.</p></li>
<li>{% include status.html type="delivered" %}<p>Blueprints AS-IS y TO-BE, instrumentos, taxonomía, matriz de derivación y responsables, especificación de automatización y vistas, y plan de simulacro y piloto.</p></li>
<li>{% include status.html type="expected" %}<p>Detectar problemas antes de la renovación, cerrar el ciclo con los clientes y canalizar oportunidades comerciales.</p></li>
<li>{% include status.html type="pending" %}<p>Simulacro y piloto. Todavía no se midió satisfacción, cobertura, tiempos de cierre ni efectos en retención.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

El sistema está diseñado pero no probado en operación. El riesgo principal está en la **adopción del circuito**: que los responsables cierren los casos y que la escucha no se perciba como una carga extra. Por eso el plan empieza con un simulacro y un MVP acotado.

Lo que más valoro del caso es el reencuadre: la pregunta "¿qué encuesta hacemos?" escondía otra más útil, "¿qué hacemos con lo que el cliente nos dice?".
</section>
