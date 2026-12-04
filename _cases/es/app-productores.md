---
lang: es
ref: app-productores
order: 2
featured: true
featured_order: 2
permalink: /casos/app-productores-seguros/
short_title: "Estrategia de canales digitales en seguros"
title: "Investigar antes de construir: estrategia de canales digitales en seguros"
description: Caso de UX Research en seguros. La investigación contrastó interés declarado y rutinas reales de productores, y la organización decidió no desarrollar la app y priorizar la web existente.
dek: "Una aseguradora evaluaba desarrollar una app móvil para sus productores. Lideré una investigación exploratoria para entender si un canal nuevo respondía a necesidades reales o si las oportunidades estaban en las herramientas que ya usaban. Contrastar el interés declarado con sus rutinas y contextos de uso orientó la decisión hacia mejorar la web."
card: "Una aseguradora evaluaba una app para sus productores. La investigación contrastó el interés declarado con sus rutinas y herramientas, y la organización decidió priorizar la web existente."
why: la investigación se hizo antes de construir y llevó a no invertir en un canal nuevo.
capabilities: [research, discovery, strategy]
context: Aseguradora · canal digital para productores (intermediarios)
role: UX Researcher · lideré la investigación exploratoria
methods:
  - { icon: interview, label: "Entrevistas en profundidad" }
  - { icon: test, label: "Testeo de concepto" }
  - { icon: audit, label: "Revisión de las herramientas en uso" }
status_type: decision
status_label: No desarrollar la app y priorizar la web
summary:
  problem: La organización tenía en carpeta una app para productores de seguros, sin evidencia de que fueran a adoptarla ni de qué problema resolvería que la web no resolviera.
  decision: Invertir en un canal nuevo o mejorar el canal que los productores ya usaban.
  contribution: Planifiqué y conduje la investigación, analicé la evidencia y presenté una recomendación de priorización con alternativas comparadas.
  method: Entrevistas en profundidad, testeo de concepto y revisión de las herramientas que ya usaban. Combiné los tres porque un testeo de concepto aislado tiende a sobrestimar la intención de uso.
  outcome: La organización decidió no avanzar con la app en ese momento y priorizar mejoras sobre la web. No hay datos públicos de costo evitado ni de adopción posterior.
toc:
  - { id: contexto, label: Contexto y problema }
  - { id: decision, label: La decisión en juego }
  - { id: rol, label: Mi rol y alcance }
  - { id: metodo, label: Diseño metodológico }
  - { id: proceso, label: Del interés a la decisión }
  - { id: hallazgos, label: Hallazgos }
  - { id: alternativas, label: Comparación de alternativas }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [onboarding-fintech, discovery-banca, portfolio-comercial]
og_image: /assets/og/es/app-productores.png
---
<section id="contexto" markdown="1">
## Contexto y problema

Los productores de seguros son intermediarios: venden y gestionan pólizas de la aseguradora para sus propios clientes. Para ese trabajo ya existía una web de autogestión y, en muchos casos, sistemas propios de cada productor.

La organización estaba evaluando desarrollar una **app móvil específica** para ellos. La idea tenía apoyo interno, pero no había evidencia sobre dos cosas: si los productores la usarían con la frecuencia necesaria para justificarla y qué tareas resolvería mejor que el canal existente.
</section>

<section id="decision" markdown="1">
## La decisión en juego

<p class="pull">¿Se justificaba desarrollar un canal nuevo para los productores?</p>

Un pedido de "validar la app" suele terminar en un testeo de concepto con resultados favorables, porque a la gente le cuesta rechazar una herramienta gratis que se le presenta como mejora. Lo que había que decidir era **dónde invertir**: construir la app, esperar o mejorar lo que ya existía. Esta decisión requería un enfoque exploratorio, más allá de la validación de concepto.
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi contribución</h3><ul><li>Reencuadré el pedido como una decisión de inversión.</li><li>Lideré la investigación exploratoria: planificación, trabajo de campo, análisis y síntesis.</li><li>Armé la comparación de alternativas y la recomendación para Producto y Diseño.</li></ul></div>
<div><h3>Alcance y responsabilidades</h3><ul><li>La decisión final la tomó la organización con esta evidencia.</li><li>El diseño y la implementación de mejoras en la web no forman parte de este caso.</li><li>El estudio no incluyó costos de desarrollo ni retorno financiero.</li></ul></div>
</div>
</section>

<section id="metodo" markdown="1">
## Diseño metodológico

Elegí métodos que permitieran **contrastar lo que las personas dicen con lo que hacen**. Cada pregunta tenía un método asignado y un límite explícito de lo que ese método podía demostrar.

<figure class="artifact" aria-labelledby="a1-t">
{% include artifact-head.html id="a1" kind="reconstruction" title="Matriz de preguntas, métodos y límites" question="¿Qué evidencia hacía falta para decidir y qué podía aportar cada método?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Matriz de preguntas y métodos" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Pregunta de investigación</th><th scope="col">Método</th><th scope="col">Por qué ese método</th><th scope="col">Qué no puede demostrar</th></tr></thead>
<tbody>
<tr><th scope="row">¿Qué tareas hacen los productores y con qué herramientas?</th><td data-label="Método">Entrevistas en profundidad</td><td data-label="Por qué">Reconstruir rutinas reales y el lugar de cada herramienta en el día a día.</td><td data-label="Límite">Frecuencias o proporciones de uso en toda la cartera.</td></tr>
<tr><th scope="row">¿Qué valor perciben en una app?</th><td data-label="Método">Testeo de concepto</td><td data-label="Por qué">Observar reacciones y expectativas frente a una propuesta concreta.</td><td data-label="Límite">Adopción real: el interés declarado sobrestima el uso.</td></tr>
<tr><th scope="row">¿Qué resuelve hoy la web y dónde falla?</th><td data-label="Método">Revisión del ecosistema y de tareas en la web</td><td data-label="Por qué">Detectar si las necesidades ya tenían canal y cuáles eran sus fricciones.</td><td data-label="Límite">Cuantificar el impacto de cada fricción.</td></tr>
<tr><th scope="row">¿Qué alternativa conviene priorizar?</th><td data-label="Método">Comparación de alternativas con criterios explícitos</td><td data-label="Por qué">Hacer visible el razonamiento y no solo la conclusión.</td><td data-label="Límite">Retorno financiero: no se calculó.</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> acordar con el equipo, antes del campo, que el resultado del testeo de concepto no iba a leerse solo, sino contra las rutinas y herramientas relevadas. Reconstrucción del plan original; la redacción está sintetizada.</figcaption>
</figure>
</section>

<section id="proceso" markdown="1">
## Del interés declarado a la decisión

La secuencia muestra cómo cambió la pregunta a medida que aparecía evidencia.

<figure class="artifact" aria-labelledby="a2-t">
{% include artifact-head.html id="a2" kind="reconstruction" title="Evolución del razonamiento: de la idea a la recomendación" question="¿Cómo pasó la conversación de diseñar una app a decidir dónde invertir?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Evolución del razonamiento">
<ol class="seq__steps">
<li class="seq__step" data-title="Pedido inicial">
<h4 class="seq__title"><span class="n">1</span> Pedido inicial</h4>
<p class="seq__text">El punto de partida era una solución: una app. La pregunta implícita era cómo diseñarla.</p>
<ul class="flow-steps"><li><strong>Idea</strong>App para productores</li><li><strong>Supuesto</strong>Una app facilitaría el trabajo diario</li><li class="is-decision"><strong>Riesgo</strong>Duplicar funciones de la web</li></ul>
</li>
<li class="seq__step" data-title="Reencuadre">
<h4 class="seq__title"><span class="n">2</span> Reencuadre</h4>
<p class="seq__text">Reformulé el pedido como decisión: qué necesidad no estaba resuelta y si un canal nuevo era la mejor respuesta.</p>
<ul class="flow-steps"><li><strong>Pregunta</strong>¿Qué tareas no resuelve la web?</li><li><strong>Pregunta</strong>¿Con qué frecuencia y en qué contexto?</li><li class="is-decision"><strong>Decisión</strong>Construir, esperar o mejorar</li></ul>
</li>
<li class="seq__step" data-title="Contraste">
<h4 class="seq__title"><span class="n">3</span> Contraste entre lo que se dice y lo que se hace</h4>
<p class="seq__text">El interés por la app era real, pero las rutinas descritas se apoyaban en la web y en sistemas propios. La app no ocupaba un lugar claro en el trabajo diario.</p>
<ul class="flow-steps"><li><strong>Dicen</strong>"Me interesaría tenerla"</li><li class="is-pain"><strong>Hacen</strong>Operan desde la web y sus sistemas<span class="tag">Brecha intención / uso</span></li><li><strong>Perciben</strong>La web como canal confiable y completo</li></ul>
</li>
<li class="seq__step" data-title="Recomendación">
<h4 class="seq__title"><span class="n">4</span> Recomendación</h4>
<p class="seq__text">Con la evidencia disponible, la alternativa de menor riesgo era mejorar la web en las fricciones detectadas y medir antes de abrir otro canal.</p>
<ul class="flow-steps"><li><strong>No priorizar</strong>App independiente</li><li><strong>Priorizar</strong>Mejoras en la web existente</li><li class="is-decision"><strong>Pendiente</strong>Medir uso y satisfacción después</li></ul>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> explicar la recomendación como resultado de un proceso verificable y no como una opinión contraria a la idea original. Las frases entre comillas son paráfrasis ilustrativas, no citas de participantes.</figcaption>
</figure>
</section>

<section id="hallazgos" markdown="1">
## Hallazgos

1. **Interés no equivale a adopción.** Los productores valoraban la idea, pero al reconstruir sus rutinas no aparecía un momento de uso que la web no cubriera.
2. **El ecosistema ya estaba ocupado.** Muchos trabajaban con sistemas propios y con la web de la aseguradora. Una app sumaba un lugar más para revisar, no reemplazaba ninguno.
3. **La web tenía fricciones concretas y abordables.** Las dificultades se concentraban en tareas puntuales del canal existente, no en la ausencia de un canal móvil.
4. **El segmento con mayor interés era acotado.** La adopción potencial no parecía suficiente para sostener una app independiente con su costo de mantenimiento.

<p class="note"><strong>Tipo de evidencia.</strong> Son hallazgos cualitativos de entrevistas y testeo de concepto. Describen patrones en los perfiles entrevistados, no proporciones del total de productores.</p>
</section>

<section id="alternativas" markdown="1">
## Comparación de alternativas

<figure class="artifact" aria-labelledby="a3-t">
{% include artifact-head.html id="a3" kind="reconstruction" title="Alternativas comparadas con criterios explícitos" question="¿Qué alternativa reducía más el riesgo con la evidencia disponible?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Comparación de alternativas" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Criterio</th><th scope="col">App independiente</th><th scope="col">Mejorar la web</th><th scope="col">Esperar y medir</th></tr></thead>
<tbody>
<tr><th scope="row">Necesidad demostrada</th><td data-label="App" class="no">No demostrada</td><td data-label="Web" class="yes">Fricciones identificadas</td><td data-label="Esperar" class="mid">Sin nueva evidencia</td></tr>
<tr><th scope="row">Encaje con las rutinas</th><td data-label="App" class="no">Bajo: canal adicional</td><td data-label="Web" class="yes">Alto: canal en uso</td><td data-label="Esperar" class="mid">Sin cambios</td></tr>
<tr><th scope="row">Riesgo de duplicar funciones</th><td data-label="App" class="no">Alto</td><td data-label="Web" class="yes">Bajo</td><td data-label="Esperar" class="yes">Bajo</td></tr>
<tr><th scope="row">Reversibilidad</th><td data-label="App" class="no">Baja: requiere mantener un producto</td><td data-label="Web" class="yes">Alta: mejoras incrementales</td><td data-label="Esperar" class="yes">Alta</td></tr>
<tr><th scope="row">Recomendación</th><td data-label="App"><strong>No priorizar ahora</strong></td><td data-label="Web" class="hl"><strong>Priorizar</strong></td><td data-label="Esperar">Complementar con medición</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que la recomendación se discutiera por criterios y no por preferencias. La valoración es cualitativa; no representa un cálculo financiero ni puntajes del estudio original.</figcaption>
</figure>
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="decision" %}<p>La organización decidió no avanzar con la app en ese momento y concentrar el esfuerzo en mejorar la web existente.</p></li>
<li>{% include status.html type="delivered" %}<p>Plan de investigación, síntesis de hallazgos, comparación de alternativas y recomendación de priorización con las fricciones de la web a abordar.</p></li>
<li>{% include status.html type="expected" %}<p>Evitar el costo de construir y mantener un canal con adopción incierta. No hay una estimación del costo evitado.</p></li>
<li>{% include status.html type="pending" %}<p>No se dispone de una medición posterior de uso, satisfacción o adopción de las mejoras en la web.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

La investigación fue cualitativa: permite entender por qué la app no encajaba, pero no dimensionar cuántos productores la habrían usado. Con más tiempo, hubiera sumado un análisis de uso de la web para cuantificar las fricciones detectadas.

Como la idea tenía apoyo interno, para presentar evidencia en contra tuve que encuadrar bien la pregunta desde el inicio y mostrar el razonamiento completo junto con la conclusión.
</section>
