---
lang: es
ref: rediseno-workshop-tecnico
order: 8
featured: false
permalink: /casos/rediseno-workshop-tecnico/
short_title: Rediseño de un workshop para equipos técnicos
title: "Rediseño de un workshop para equipos técnicos de una entidad financiera"
description: Caso de facilitación y gestión del cambio. Tras una primera sesión que la audiencia técnica leyó como abstracta, rediseñé encuadre, lenguaje y dinámicas hacia una mesa de dependencias, riesgos y capacidad con outputs operativos.
dek: La primera presentación de una propuesta de cocreación a equipos de infraestructura, seguridad y operación de una entidad financiera no logró transmitir su valor. Diagnostiqué la brecha entre lo que quisimos decir y lo que se interpretó, y rediseñé la sesión con el lenguaje, las dinámicas y los outputs que esa audiencia reconoce como útiles.
card: Diagnóstico de la brecha entre intención e interpretación, reencuadre del lenguaje y rediseño de dinámicas con dependency mapping, matrices de impacto y estimación individual antes de la discusión grupal.
capabilities: [facilitation, cx-service-design]
context: Entidad financiera · equipos técnicos y operativos
role: Diagnóstico del encuadre, mini desk research y diseño metodológico
methods:
  - { icon: audit, label: "Análisis de la audiencia y de la sesión previa" }
  - { icon: desk, label: "Desk research" }
  - { icon: map, label: "Dependency mapping" }
  - { icon: workshop, label: "Rondas estructuradas" }
status_type: recommendation
status_label: Rediseño propuesto · resultado operativo no medido
summary:
  problem: Una instancia pensada para complementar un assessment técnico con alineamiento operativo fue leída por parte de la audiencia como abstracta, poco técnica y ajena a su día a día.
  decision: Cómo rediseñar la siguiente sesión para que los equipos técnicos la reconocieran como útil y participaran sin que la conversación quedara dominada por jerarquías.
  contribution: Diagnostiqué la brecha de interpretación, hice un mini desk research sobre gestión del cambio, dependency mapping y facilitación, y rediseñé encuadre, lenguaje, dinámicas y outputs.
  method: Análisis de la audiencia y de la sesión previa, desk research en fuentes de práctica (gestión del cambio, equipos IT ágiles, facilitación) y rediseño con matrices y rondas estructuradas.
  outcome: "Rediseño documentado y propuesto. La reducción de bloqueos o retrabajo es una hipótesis de valor: no hay mediciones de implementación."
toc:
  - { id: contexto, label: Contexto y problema }
  - { id: rol, label: Mi rol y alcance }
  - { id: diagnostico, label: Diagnóstico de la brecha }
  - { id: reencuadre, label: Reencuadre y lenguaje }
  - { id: antes-despues, label: Antes y después }
  - { id: dinamicas, label: Dinámicas rediseñadas }
  - { id: outputs, label: Outputs y acuerdos }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [workshop-ejecutivo-ia, laboratorio-cocreacion, discovery-banca]
og_image: /assets/og/es/rediseno-workshop-tecnico.png
---
<section id="contexto" markdown="1">
## Contexto y problema

La consultora proponía complementar un assessment técnico con una instancia de alineamiento organizacional y operativo entre áreas. En la primera presentación, parte de la audiencia, con perfiles de infraestructura, seguridad, arquitectura y operación, la interpretó como algo abstracto, poco técnico o desconectado de su trabajo.

Se podía leer como resistencia, pero lo traté como **un problema de diseño de la comunicación y de la experiencia**: si el valor no se entendía, la propuesta estaba mal encuadrada para esa audiencia.
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi parte</h3><ul><li>Analicé la sesión previa y el perfil de la audiencia.</li><li>Hice un mini desk research en fuentes de práctica sobre gestión del cambio, equipos IT y facilitación.</li><li>Propuse el reencuadre, la traducción del lenguaje, las dinámicas y los outputs.</li></ul></div>
<div><h3>Cómo leer este caso</h3><ul><li>Es un rediseño propuesto: no documento la ejecución de la nueva sesión ni sus resultados.</li><li>La matriz y los ejemplos son ilustrativos y no contienen iniciativas reales.</li></ul></div>
</div>
</section>

<section id="diagnostico" markdown="1">
## Diagnóstico de la brecha

La audiencia tenía trayectoria en IT tradicional, orientación a estabilidad, control y continuidad, y poca familiaridad con metodologías de diseño o facilitación. Desde ese modelo mental, conceptos como "laboratorio de cocreación" o "visión compartida" no se conectaban con un beneficio concreto.

<figure class="artifact" aria-labelledby="t1-t">
{% include artifact-head.html id="t1" kind="reconstruction" title="Lo que dijimos, lo que pudo interpretarse y cómo decirlo" question="¿Qué palabras generaban distancia y qué beneficio real había detrás de cada una?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Matriz de traducción del lenguaje" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Lo que dijimos</th><th scope="col">Lo que pudo interpretarse</th><th scope="col">Más fácil de escuchar</th><th scope="col">Les importa porque</th></tr></thead>
<tbody>
<tr><th scope="row">Laboratorio de cocreación</th><td data-label="Interpretación">Dinámica blanda, poco técnica</td><td data-label="Mejor">Menos urgencias</td><td data-label="Importa">Detectar impactos antes de que lleguen como pedidos de último momento</td></tr>
<tr><th scope="row">Assessment organizacional</th><td data-label="Interpretación">Algo abstracto o consultivo</td><td data-label="Mejor">Más previsibilidad</td><td data-label="Importa">Saber qué iniciativas van a requerir a su equipo</td></tr>
<tr><th scope="row">Design Thinking</th><td data-label="Interpretación">Metodología ajena al mundo IT</td><td data-label="Mejor">Mejor planificación</td><td data-label="Importa">Anticipar capacidad y ventanas posibles</td></tr>
<tr><th scope="row">Alinear equipos</th><td data-label="Interpretación">Una reunión más, sin impacto</td><td data-label="Mejor">Menos retrabajo</td><td data-label="Importa">Evitar soluciones que después objeten Seguridad o Arquitectura</td></tr>
<tr><th scope="row">No es un assessment técnico</th><td data-label="Interpretación">"Entonces no me sirve"</td><td data-label="Mejor">Más control y menos exposición</td><td data-label="Importa">Dejar registradas restricciones y evitar que una dependencia no mapeada parezca culpa de un equipo</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> explicar al equipo de la consultora por qué la propuesta no conectaba, sin atribuirlo a la actitud de la audiencia. Reconstrucción del tablero de trabajo, anonimizada.</figcaption>
</figure>
</section>

<section id="reencuadre" markdown="1">
## Reencuadre y lenguaje

El desk research respaldó la hipótesis con tres ideas de práctica:

1. **La resistencia aparece cuando no está claro el "para qué".** Desde gestión del cambio, una causa central de resistencia es no entender la razón del cambio ni qué se espera de cada persona.
2. **El dependency mapping es una práctica reconocible para equipos IT.** Trabajar sobre sistemas impactados, riesgos, mitigaciones, responsables y cadencias de seguimiento es lenguaje propio de esos equipos.
3. **En audiencias jerárquicas hay que diseñar la dinámica de poder.** La opinión de la persona de mayor jerarquía puede dominar la conversación aunque no lo busque (efecto HiPPO).

<p class="pull">De "vamos a cocrear una visión compartida" a "vamos a mapear sistemas, equipos, dependencias, riesgos y responsables para que las iniciativas avancen sin bloqueos".</p>

<figure class="artifact" aria-labelledby="t2-t">
{% include artifact-head.html id="t2" kind="reconstruction" title="Assessment técnico y mesa de trabajo: qué responde cada uno" question="¿Cómo diferenciar la nueva instancia del assessment que la audiencia ya valoraba?" %}
<div class="artifact__body">
<div class="compare">
<div><h4>Assessment técnico</h4><ul><li>Qué solución conviene</li><li>Plataforma, arquitectura, tecnología</li><li>Diagnóstico técnico</li><li>Recomendaciones técnicas</li><li><strong>Qué hacer</strong></li></ul></div>
<div class="after"><h4>Mesa de trabajo</h4><ul><li>Qué condiciones necesita para avanzar</li><li>Equipos, dependencias, capacidad</li><li>Riesgos de implementación</li><li>Acuerdos operativos</li><li><strong>Cómo hacerlo viable</strong></li></ul></div>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> presentar la mesa como complemento del assessment y no como competencia. Reconstrucción del cuadro comparativo original.</figcaption>
</figure>
</section>

<section id="antes-despues" markdown="1">
## Antes y después

<figure class="artifact" aria-labelledby="t3-t">
{% include artifact-head.html id="t3" kind="reconstruction" title="Evolución de la sesión: del encuadre inicial al rediseño" question="¿Qué cambió en cada dimensión de la sesión?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Antes y después de la sesión">
<ol class="seq__steps">
<li class="seq__step" data-title="Encuadre inicial">
<h4 class="seq__title"><span class="n">1</span> Encuadre inicial</h4>
<div class="table-scroll" role="region" aria-label="Encuadre inicial" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Dimensión</th><th scope="col">Sesión inicial</th></tr></thead><tbody>
<tr><th scope="row">Propósito</th><td data-label="Inicial">Alineamiento organizacional</td></tr>
<tr><th scope="row">Lenguaje</th><td data-label="Inicial">Cocreación, empatía, visión compartida</td></tr>
<tr><th scope="row">Dinámica</th><td data-label="Inicial">Ejercicios abiertos y discusión grupal</td></tr>
<tr><th scope="row">Quién habla</th><td data-label="Inicial">Quien toma la palabra primero</td></tr>
<tr><th scope="row">Output</th><td data-label="Inicial">Insights y hallazgos</td></tr>
<tr><th scope="row">Quién legitima</th><td data-label="Inicial">La consultora</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Rediseño">
<h4 class="seq__title"><span class="n">2</span> Rediseño propuesto</h4>
<div class="table-scroll" role="region" aria-label="Rediseño" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Dimensión</th><th scope="col">Sesión rediseñada</th></tr></thead><tbody>
<tr><th scope="row">Propósito</th><td data-label="Rediseño" class="hl">Anticipar dependencias, riesgos y condiciones de ejecución</td></tr>
<tr><th scope="row">Lenguaje</th><td data-label="Rediseño" class="hl">Capacidad, dependencias, validaciones, continuidad, riesgo</td></tr>
<tr><th scope="row">Dinámica</th><td data-label="Rediseño" class="hl">Matrices prearmadas, rondas por área, semáforos</td></tr>
<tr><th scope="row">Quién habla</th><td data-label="Rediseño" class="hl">Todos, primero de forma individual y después por turnos</td></tr>
<tr><th scope="row">Output</th><td data-label="Rediseño" class="hl">Matriz de dependencias, riesgos, responsables y cadencia</td></tr>
<tr><th scope="row">Quién legitima</th><td data-label="Rediseño" class="hl">El sponsor interno abre y cierra</td></tr>
</tbody></table></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> mostrar al equipo y al sponsor que el cambio iba más allá de lo cosmético: cambiaban el propósito, la dinámica y el output. Reconstrucción basada en el documento de reenfoque.</figcaption>
</figure>
</section>

<section id="dinamicas" markdown="1">
## Dinámicas rediseñadas

Para limitar el peso de las jerarquías y anticipar bloqueos, la sesión combinaba trabajo individual breve antes de la discusión, rondas estructuradas por área, preguntas específicas por rol, turnos de palabra y un espacio para estacionar debates técnicos extensos.

<figure class="artifact" aria-labelledby="t4-t">
{% include artifact-head.html id="t4" kind="illustrative" title="Matriz de impacto cruzado con estimación individual" question="¿Qué iniciativas dependen de qué áreas y dónde están los riesgos de ejecución?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Ronda de estimación">
<ol class="seq__steps">
<li class="seq__step" data-title="Estimación individual">
<h4 class="seq__title"><span class="n">1</span> Estimación individual y simultánea</h4>
<p class="seq__text">Inspirado en Planning Poker: cada área estima en silencio el impacto de cada iniciativa sobre su equipo y lo revela al mismo tiempo. Así nadie ajusta su respuesta a la del líder.</p>
<div class="table-scroll" role="region" aria-label="Estimaciones individuales" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Iniciativa (ficticia)</th><th scope="col">Infraestructura</th><th scope="col">Seguridad</th><th scope="col">Arquitectura</th><th scope="col">Operaciones</th></tr></thead><tbody>
<tr><th scope="row">Iniciativa A</th><td data-label="Infraestructura">Alto</td><td data-label="Seguridad">Medio</td><td data-label="Arquitectura">Bajo</td><td data-label="Operaciones">Alto</td></tr>
<tr><th scope="row">Iniciativa B</th><td data-label="Infraestructura">Bajo</td><td data-label="Seguridad">Alto</td><td data-label="Arquitectura">Alto</td><td data-label="Operaciones">Bajo</td></tr>
<tr><th scope="row">Iniciativa C</th><td data-label="Infraestructura">Medio</td><td data-label="Seguridad">Bajo</td><td data-label="Arquitectura">Medio</td><td data-label="Operaciones">Medio</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Divergencias">
<h4 class="seq__title"><span class="n">2</span> Divergencias que abren conversación</h4>
<p class="seq__text">Se discuten primero las celdas donde las estimaciones difieren o el impacto es alto: ahí suele haber una dependencia no mapeada.</p>
<div class="table-scroll" role="region" aria-label="Divergencias" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Iniciativa (ficticia)</th><th scope="col">Dependencia detectada</th><th scope="col">Riesgo</th></tr></thead><tbody>
<tr><th scope="row">Iniciativa A</th><td data-label="Dependencia">Capacidad de infraestructura en la ventana prevista</td><td data-label="Riesgo">Coincide con cierre de operaciones</td></tr>
<tr><th scope="row">Iniciativa B</th><td data-label="Dependencia">Revisión de seguridad e interfaz de arquitectura</td><td data-label="Riesgo">Validaciones sin fecha</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Readiness">
<h4 class="seq__title"><span class="n">3</span> Semáforo de readiness</h4>
<p class="seq__text">Cada iniciativa queda con un estado de preparación y la condición que falta resolver. El estado se indica con texto, no solo con color.</p>
<div class="table-scroll" role="region" aria-label="Readiness" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Iniciativa (ficticia)</th><th scope="col">Readiness</th><th scope="col">Condición faltante</th><th scope="col">Responsable</th></tr></thead><tbody>
<tr><th scope="row">Iniciativa A</th><td data-label="Readiness" class="mid">Con condiciones</td><td data-label="Condición">Confirmar ventana</td><td data-label="Responsable">Infraestructura</td></tr>
<tr><th scope="row">Iniciativa B</th><td data-label="Readiness" class="no">Bloqueada</td><td data-label="Condición">Revisión de seguridad</td><td data-label="Responsable">Seguridad</td></tr>
<tr><th scope="row">Iniciativa C</th><td data-label="Readiness" class="yes">Lista</td><td data-label="Condición">—</td><td data-label="Responsable">Arquitectura</td></tr>
</tbody></table></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> convertir la sesión en una herramienta de trabajo con lenguaje técnico y reducir el efecto de las jerarquías. Ejemplo ilustrativo con iniciativas y estimaciones ficticias.</figcaption>
</figure>
</section>

<section id="outputs" markdown="1">
## Outputs y acuerdos

Si los equipos no se llevaban algo tangible, se reforzaba la percepción de pérdida de tiempo. El rediseño definió outputs operativos y acuerdos mínimos para avanzar:

- matriz de impacto y dependencias;
- riesgos por iniciativa;
- semáforo de readiness;
- responsables y acciones;
- temas técnicos derivados a instancias específicas;
- cadencia de seguimiento.

También propuse que el **sponsor interno** abriera y cerrara la sesión, sin monopolizarla, para que el espacio tuviera el respaldo de la organización además del de la consultora.
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="observed" %}<p>Diagnóstico: la brecha estaba en el propósito, el rol esperado de cada área y el output, no en un rechazo a colaborar.</p></li>
<li>{% include status.html type="delivered" %}<p>Matriz de traducción del lenguaje, reencuadre, consignas y dinámicas por área, matriz de impacto cruzado y propuesta de readiness, responsables y seguimiento.</p></li>
<li>{% include status.html type="hypothesis" %}<p>Una sesión con lenguaje operativo y outputs tangibles reduce bloqueos y retrabajo entre áreas.</p></li>
<li>{% include status.html type="pending" %}<p>No hay mediciones de implementación de la sesión rediseñada.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

El diagnóstico se apoyó en la experiencia de una sesión y en fuentes de práctica, no en entrevistas con la audiencia. Con más tiempo, habría validado el nuevo encuadre con dos o tres referentes técnicos antes de la sesión.

Me quedo con que **un método de facilitación también tiene usuarios**. Si la audiencia no le ve valor a la dinámica, lo que hay que cambiar es la dinámica.
</section>
