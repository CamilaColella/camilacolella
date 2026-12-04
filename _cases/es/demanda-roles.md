---
lang: es
ref: demanda-roles
order: 6
featured: true
featured_order: 6
permalink: /casos/demanda-roles-ux-cx/
short_title: "Demanda de capacidades UX, CX y Producto"
title: "Investigación de mercado sobre capacidades de UX, CX y Producto"
description: Caso de market research. Diseño de un estudio sobre avisos laborales de UX, CX y Producto en Argentina y Latinoamérica, con criterios de inclusión, deduplicación, normalización de títulos, codificación de responsabilidades y límites de inferencia.
dek: "Una consultora tecnológica necesitaba entender qué capacidades buscan las organizaciones para orientar su equipo y su oferta. Diseñé un estudio exploratorio de avisos de Argentina y Latinoamérica y cambié la unidad de análisis: de los títulos de los puestos a las responsabilidades que describen. Eso permitió ver solapamientos entre perfiles y definir criterios para una segunda etapa sobre la oferta comercial."
card: "Diseñé un estudio de avisos laborales que separa el título del puesto de las responsabilidades que describe, para que una consultora decidiera qué capacidades fortalecer. Es exploratorio: no estima tamaño ni tendencias del mercado."
capabilities: [research, strategy]
context: Mercado laboral de Argentina y Latinoamérica · insumo para decisiones de oferta de una consultora
role: "Diseño del estudio, codificación y análisis"
methods:
  - { icon: desk, label: "Muestreo intencional de avisos" }
  - { icon: filter, label: "Deduplicación y normalización de títulos" }
  - { icon: coding, label: "Codificación de responsabilidades" }
status_type: delivered
status_label: Investigación exploratoria completada
summary:
  problem: Los títulos de UX, CX y Producto no son equivalentes entre empresas. Leer la demanda por títulos llevaba a conclusiones equivocadas sobre qué capacidades se buscaban.
  decision: Qué capacidades priorizar en la oferta y en los perfiles de la consultora, sin confundir demanda laboral con demanda de servicios.
  contribution: Diseñé el estudio, definí mercados, búsquedas y criterios, construí la taxonomía y la codificación de responsabilidades, analicé los datos y documenté los límites de inferencia.
  method: Muestreo intencional de avisos públicos, deduplicación, normalización de títulos y codificación de responsabilidades. Codificar el contenido del aviso, y no solo el título, permite ver superposiciones entre roles.
  outcome: Base analítica, comparación de responsabilidades y lectura de capacidades. No estima tamaño ni tendencia del mercado. Las distribuciones se publicarán cuando se verifiquen contra la base original.
toc:
  - { id: contexto, label: Contexto y pregunta }
  - { id: rol, label: Mi rol y alcance }
  - { id: diseno, label: Diseño del estudio }
  - { id: seleccion, label: Selección y depuración }
  - { id: codificacion, label: Codificación }
  - { id: analisis, label: Plan de análisis }
  - { id: inferencia, label: Observación, interpretación e hipótesis }
  - { id: resultados, label: Resultados y estado }
  - { id: reflexion, label: Limitaciones y reflexión }
related: [portfolio-comercial, gobernanza-ia, research-ops]
og_image: /assets/og/es/demanda-roles.png
---
<section id="contexto" markdown="1">
## Contexto y pregunta

Una consultora de tecnología y experiencia necesitaba decidir qué capacidades fortalecer y cómo presentar su oferta. Una fuente disponible era la demanda laboral: qué perfiles buscan las organizaciones de la región.

Leerla por títulos era engañoso. "UX Designer", "Product Designer" o "CX Analyst" pueden describir trabajos muy distintos según la empresa. Por eso la pregunta fue:

<p class="pull">¿Qué trabajo necesitan resolver las organizaciones y cómo se reparte entre los perfiles que publican?</p>
</section>

<section id="rol" markdown="1">
## Mi rol y alcance

<div class="role-split">
<div><h3>Mi contribución</h3><ul><li>Formulé preguntas, unidades de análisis y límites de inferencia.</li><li>Definí mercados, estrategia de búsqueda y criterios de inclusión y exclusión.</li><li>Construí la taxonomía de títulos y funciones y codifiqué responsabilidades.</li><li>Hice el análisis descriptivo y el informe.</li></ul></div>
<div><h3>Alcance y responsabilidades</h3><ul><li>La base y el informe originales no están en este repositorio. Los ejemplos de esta página son sintéticos y no representan frecuencias reales.</li><li>Volúmenes, distribuciones y cruces se incorporarán cuando estén verificados.</li></ul></div>
</div>
</section>

<section id="diseno" markdown="1">
## Diseño del estudio

<figure class="artifact" aria-labelledby="m1-t">
{% include artifact-head.html id="m1" kind="reconstruction" title="Preguntas, unidades de análisis y límites" question="¿Qué se iba a observar, con qué unidad y qué no se podría concluir?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Diseño del estudio" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Pregunta</th><th scope="col">Unidad de análisis</th><th scope="col">Fuente</th><th scope="col">Límite</th></tr></thead>
<tbody>
<tr><th scope="row">¿Qué capacidades aparecen en la demanda laboral?</th><td data-label="Unidad">Aviso único</td><td data-label="Fuente">Portales y sitios de empleo públicos</td><td data-label="Límite">Muestra intencional: no estima prevalencia</td></tr>
<tr><th scope="row">¿Cómo se reparten las responsabilidades entre títulos?</th><td data-label="Unidad">Responsabilidad codificada</td><td data-label="Fuente">Texto del aviso</td><td data-label="Límite">El aviso describe intención, no el trabajo real</td></tr>
<tr><th scope="row">¿Hay diferencias entre mercados?</th><td data-label="Unidad">Aviso por país</td><td data-label="Fuente">Búsquedas equivalentes por mercado</td><td data-label="Límite">Comparación descriptiva, no estadística</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> dejar por escrito, antes de recolectar, qué preguntas podía responder el estudio y cuáles no. Reconstrucción del plan de investigación.</figcaption>
</figure>
</section>

<section id="seleccion" markdown="1">
## Selección y depuración

<figure class="artifact" aria-labelledby="m2-t">
{% include artifact-head.html id="m2" kind="reconstruction" title="Pipeline de selección de avisos" question="¿Cómo se pasa de resultados de búsqueda a una base analizable?" %}
<div class="artifact__body">
<ol class="pipeline">
<li><strong>Recuperar</strong>Búsquedas acotadas por término y mercado</li>
<li><strong>Normalizar</strong>Títulos, países y formatos</li>
<li><strong>Deduplicar</strong>Un aviso publicado en varios sitios cuenta una vez</li>
<li><strong>Seleccionar</strong>Criterios de inclusión y exclusión</li>
<li><strong>Codificar</strong>Responsabilidades y función predominante</li>
</ol>
<div class="table-scroll" role="region" aria-label="Criterios de inclusión y exclusión" tabindex="0" style="margin-top:1rem">
<table class="matrix matrix--stack">
<caption>Criterios de inclusión y exclusión (ejemplos)</caption>
<thead><tr><th scope="col">Criterio</th><th scope="col">Incluye</th><th scope="col">Excluye</th></tr></thead>
<tbody>
<tr><th scope="row">Contenido</th><td data-label="Incluye">Avisos con responsabilidades descritas</td><td data-label="Excluye">Avisos solo con título o beneficios</td></tr>
<tr><th scope="row">Rol</th><td data-label="Incluye">Funciones de diseño, research, CX o producto</td><td data-label="Excluye">Roles de desarrollo o marketing sin componente de experiencia</td></tr>
<tr><th scope="row">Duplicados</th><td data-label="Incluye">Primera aparición del aviso</td><td data-label="Excluye">Republicaciones y copias en agregadores</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que cada aviso de la base fuera único y comparable. Reconstrucción del procedimiento; se omiten volúmenes internos por etapa.</figcaption>
</figure>
</section>

<section id="codificacion" markdown="1">
## Codificación de responsabilidades

Para eso separé **la familia del título de la función predominante**. La secuencia muestra cómo se codifica un aviso sintético.

<figure class="artifact" aria-labelledby="m3-t">
{% include artifact-head.html id="m3" kind="synthetic" title="Codificación de un aviso, paso a paso" question="¿Cómo se pasa del texto de un aviso a una función codificada?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Codificación de un aviso">
<ol class="seq__steps">
<li class="seq__step" data-title="Aviso original">
<h4 class="seq__title"><span class="n">1</span> Aviso tal como se publica</h4>
<div class="wf wf--desktop" style="max-width:38rem"><div class="wf__bar"><span>Aviso sintético</span><span>Mercado: AR</span></div><h5>Sr. Product Designer (UX/UI)</h5><p>Buscamos a alguien que realice entrevistas con usuarios, defina flujos y prototipos en Figma, analice métricas del funnel junto a Producto y documente hallazgos para el equipo.</p></div>
</li>
<li class="seq__step" data-title="Normalización del título">
<h4 class="seq__title"><span class="n">2</span> Normalización del título</h4>
<div class="table-scroll" role="region" aria-label="Normalización" tabindex="0"><table class="matrix matrix--stack"><thead><tr><th scope="col">Campo</th><th scope="col">Valor</th></tr></thead><tbody>
<tr><th scope="row">Título publicado</th><td data-label="Valor">Sr. Product Designer (UX/UI)</td></tr>
<tr><th scope="row">Familia de título</th><td data-label="Valor">Product Design</td></tr>
<tr><th scope="row">Seniority declarada</th><td data-label="Valor">Senior</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Codificación de responsabilidades">
<h4 class="seq__title"><span class="n">3</span> Codificación de responsabilidades</h4>
<div class="table-scroll" role="region" aria-label="Responsabilidades codificadas" tabindex="0"><table class="matrix matrix--stack"><thead><tr><th scope="col">Fragmento</th><th scope="col">Código</th></tr></thead><tbody>
<tr><th scope="row">"realice entrevistas con usuarios"</th><td data-label="Código">Research generativo</td></tr>
<tr><th scope="row">"defina flujos y prototipos"</th><td data-label="Código">Diseño de interacción</td></tr>
<tr><th scope="row">"analice métricas del funnel"</th><td data-label="Código">Analítica de producto</td></tr>
<tr><th scope="row">"documente hallazgos"</th><td data-label="Código">Síntesis y transferencia</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Función predominante">
<h4 class="seq__title"><span class="n">4</span> Función predominante y superposición</h4>
<p class="seq__text">El título dice diseño; el contenido combina diseño, research y analítica. Ese cruce es lo que el análisis por título no ve.</p>
<div class="table-scroll" role="region" aria-label="Resultado de la codificación" tabindex="0"><table class="matrix matrix--stack"><thead><tr><th scope="col">Familia de título</th><th scope="col">Función predominante</th><th scope="col">Capacidades adicionales</th></tr></thead><tbody>
<tr><th scope="row">Product Design</th><td data-label="Predominante">Diseño de producto</td><td data-label="Adicionales" class="hl">Research generativo · analítica de producto</td></tr>
</tbody></table></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> detectar capacidades compartidas entre roles que los títulos ocultan. Datos sintéticos: el aviso fue redactado para el portfolio y no representa una frecuencia.</figcaption>
</figure>
</section>

<section id="analisis" markdown="1">
## Plan de análisis

<figure class="artifact" aria-labelledby="m4-t">
{% include artifact-head.html id="m4" kind="reconstruction" title="Análisis descriptivo y cruces" question="¿Qué cruces de variables permitían responder cada pregunta?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Plan de análisis" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Análisis</th><th scope="col">Variables</th><th scope="col">Pregunta que responde</th></tr></thead>
<tbody>
<tr><th scope="row">Distribución</th><td data-label="Variables">Familia de título</td><td data-label="Pregunta">¿Qué títulos se publican?</td></tr>
<tr><th scope="row">Distribución</th><td data-label="Variables">Función predominante</td><td data-label="Pregunta">¿Qué trabajo se pide?</td></tr>
<tr><th scope="row">Cruce</th><td data-label="Variables">Título × función</td><td data-label="Pregunta">¿Dónde no coinciden título y contenido?</td></tr>
<tr><th scope="row">Cruce</th><td data-label="Variables">Título × capacidades adicionales</td><td data-label="Pregunta">¿Qué capacidades se distribuyen en otros roles?</td></tr>
<tr><th scope="row">Comparación</th><td data-label="Variables">Mercado × función</td><td data-label="Pregunta">¿Cambia la demanda entre países?</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> que la visualización mostrara el proceso de análisis y no solo las conclusiones. Las distribuciones resultantes no se publican hasta verificarlas contra la base original.</figcaption>
</figure>
</section>

<section id="inferencia" markdown="1">
## Observación, interpretación e hipótesis

<figure class="artifact" aria-labelledby="m5-t">
{% include artifact-head.html id="m5" kind="reconstruction" title="Matriz de inferencia" question="¿Qué se observó, qué se puede interpretar y qué necesita otra evidencia?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Matriz de inferencia" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Nivel</th><th scope="col">Research</th><th scope="col">CX</th></tr></thead>
<tbody>
<tr><th scope="row">Observado en la muestra</th><td data-label="Research">Research aparece dentro de avisos de diseño y producto</td><td data-label="CX">"CX" agrupa funciones heterogéneas</td></tr>
<tr><th scope="row">Interpretación</th><td data-label="Research">Research como capacidad compartida, no solo como rol</td><td data-label="CX">Los títulos de CX no son equivalentes entre empresas</td></tr>
<tr><th scope="row">Por validar</th><td data-label="Research">Tendencia de contratación en el tiempo</td><td data-label="CX">Demanda de servicios externos y presupuesto</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>Qué permitió:</strong> evitar convertir frecuencias de una muestra intencional en tamaño o tendencia del mercado, y derivar la pregunta comercial a un <a href="/casos/portfolio-comercial/">estudio específico</a>.</figcaption>
</figure>
</section>

<section id="resultados" markdown="1">
## Resultados y estado

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Plan de investigación y criterios de selección, base de avisos con clasificación funcional, matrices de títulos y responsabilidades, e informe de hallazgos y límites de inferencia.</p></li>
<li>{% include status.html type="observed" %}<p>En la muestra, research aparece distribuido en otros perfiles y CX agrupa funciones heterogéneas: el título por sí solo no permite interpretar el rol.</p></li>
<li>{% include status.html type="pending" %}<p>Volúmenes, distribuciones y comparaciones entre mercados se publicarán cuando se verifiquen contra la base original.</p></li>
</ul>
</section>

<section id="reflexion" markdown="1">
## Limitaciones y reflexión

Los avisos expresan lo que una organización dice buscar, no el trabajo que finalmente se hace. La muestra es intencional y no permite estimar prevalencias ni tendencias. Con esos límites, el estudio sirvió para comparar **capacidades y no títulos**, y para separar la demanda laboral de la demanda de servicios, que pedía otra investigación.
</section>
