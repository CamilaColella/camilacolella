---
lang: en
ref: demanda-roles
order: 6
featured: true
featured_order: 6
permalink: /en/cases/ux-cx-role-demand/
short_title: "Demand for UX, CX and Product capabilities"
title: "Market research on UX, CX and Product capabilities"
description: "Market research case. Design of a study of UX, CX and Product job ads in Argentina and Latin America, with inclusion criteria, deduplication, title normalization, coding of responsibilities and limits of inference."
dek: "A technology consultancy needed to understand which capabilities organizations look for, to guide its team and its offering. I designed an exploratory study of job ads from Argentina and Latin America and changed the unit of analysis from job titles to the responsibilities they describe. That revealed overlaps between profiles and set criteria for a second stage on the commercial offering."
card: "I designed a study of job ads that separates the job title from the responsibilities it describes, so a consultancy could decide which capabilities to strengthen. It is exploratory: it doesn't estimate market size or trends."
capabilities: [research, strategy]
context: Job market in Argentina and Latin America · input for a consultancy's offering decisions
role: "Study design, coding and analysis"
methods:
  - { icon: desk, label: "Purposive sample of job ads" }
  - { icon: filter, label: "Deduplication and title normalization" }
  - { icon: coding, label: "Coding of responsibilities" }
status_type: delivered
status_label: Exploratory research completed
summary:
  problem: UX, CX and Product titles aren't equivalent across companies. Reading demand by title led to wrong conclusions about which capabilities were sought.
  decision: Which capabilities to prioritize in the consultancy's offering and profiles, without confusing demand for staff with demand for services.
  contribution: I designed the study, defined markets, searches and criteria, built the taxonomy and the coding of responsibilities, analyzed the data and documented the limits of inference.
  method: Purposive sampling of public job ads, deduplication, title normalization and coding of responsibilities. Coding the ad's content, not just its title, reveals overlaps between roles.
  outcome: An analytical dataset, a comparison of responsibilities and a reading of capabilities. It doesn't estimate market size or trend. Distributions will be published once verified against the original dataset.
toc:
  - { id: context, label: Context and question }
  - { id: role, label: My role and scope }
  - { id: design, label: Study design }
  - { id: selection, label: Selection and cleaning }
  - { id: coding, label: Coding }
  - { id: analysis, label: Analysis plan }
  - { id: inference, label: Observation, interpretation and hypothesis }
  - { id: results, label: Results and status }
  - { id: reflection, label: Limitations and reflection }
related: [portfolio-comercial, gobernanza-ia, research-ops]
og_image: /assets/og/en/demanda-roles.png
---
<section id="context" markdown="1">
## Context and question

A technology and experience consultancy needed to decide which capabilities to strengthen and how to present its offering. One available source was job demand: which profiles organizations in the region are hiring.

Reading it by title was misleading. "UX Designer", "Product Designer" or "CX Analyst" can describe very different jobs depending on the company. So the question was:

<p class="pull">What work do organizations need done, and how is it split across the profiles they advertise?</p>
</section>

<section id="role" markdown="1">
## My role and scope

<div class="role-split">
<div><h3>My contribution</h3><ul><li>I set the questions, units of analysis and limits of inference.</li><li>I defined markets, search strategy and inclusion and exclusion criteria.</li><li>I built the title and function taxonomy and coded responsibilities.</li><li>I did the descriptive analysis and the report.</li></ul></div>
<div><h3>Scope and responsibilities</h3><ul><li>The original dataset and report are not in this repository. Examples on this page are synthetic and don't represent real frequencies.</li><li>Volumes, distributions and cross-tabs will be added once verified.</li></ul></div>
</div>
</section>

<section id="design" markdown="1">
## Study design

<figure class="artifact" aria-labelledby="m1-t">
{% include artifact-head.html id="m1" kind="reconstruction" title="Questions, units of analysis and limits" question="What would be observed, with which unit, and what couldn't be concluded?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Study design" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Question</th><th scope="col">Unit of analysis</th><th scope="col">Source</th><th scope="col">Limit</th></tr></thead>
<tbody>
<tr><th scope="row">Which capabilities appear in job demand?</th><td data-label="Unit">Unique ad</td><td data-label="Source">Public job boards and sites</td><td data-label="Limit">Purposive sample: doesn't estimate prevalence</td></tr>
<tr><th scope="row">How are responsibilities split across titles?</th><td data-label="Unit">Coded responsibility</td><td data-label="Source">Ad text</td><td data-label="Limit">An ad describes intent, not the actual work</td></tr>
<tr><th scope="row">Are there differences between markets?</th><td data-label="Unit">Ad by country</td><td data-label="Source">Equivalent searches per market</td><td data-label="Limit">Descriptive comparison, not statistical</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> writing down, before collecting, which questions the study could answer and which it couldn't. Reconstruction of the research plan.</figcaption>
</figure>
</section>

<section id="selection" markdown="1">
## Selection and cleaning

<figure class="artifact" aria-labelledby="m2-t">
{% include artifact-head.html id="m2" kind="reconstruction" title="Job ad selection pipeline" question="How do you go from search results to a dataset you can analyze?" %}
<div class="artifact__body">
<ol class="pipeline">
<li><strong>Retrieve</strong>Searches narrowed by term and market</li>
<li><strong>Normalize</strong>Titles, countries and formats</li>
<li><strong>Deduplicate</strong>An ad posted on several sites counts once</li>
<li><strong>Select</strong>Inclusion and exclusion criteria</li>
<li><strong>Code</strong>Responsibilities and predominant function</li>
</ol>
<div class="table-scroll" role="region" aria-label="Inclusion and exclusion criteria" tabindex="0" style="margin-top:1rem">
<table class="matrix matrix--stack">
<caption>Inclusion and exclusion criteria (examples)</caption>
<thead><tr><th scope="col">Criterion</th><th scope="col">Includes</th><th scope="col">Excludes</th></tr></thead>
<tbody>
<tr><th scope="row">Content</th><td data-label="Includes">Ads with described responsibilities</td><td data-label="Excludes">Ads with only a title or benefits</td></tr>
<tr><th scope="row">Role</th><td data-label="Includes">Design, research, CX or product functions</td><td data-label="Excludes">Development or marketing roles with no experience component</td></tr>
<tr><th scope="row">Duplicates</th><td data-label="Includes">First appearance of the ad</td><td data-label="Excludes">Reposts and aggregator copies</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> making every ad in the dataset unique and comparable. Reconstruction of the procedure; internal volumes per stage are omitted.</figcaption>
</figure>
</section>

<section id="coding" markdown="1">
## Coding responsibilities

To do that, I separated **the title family from the predominant function**. The sequence shows how a synthetic ad is coded.

<figure class="artifact" aria-labelledby="m3-t">
{% include artifact-head.html id="m3" kind="synthetic" title="Coding an ad, step by step" question="How do you go from an ad's text to a coded function?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Coding an ad">
<ol class="seq__steps">
<li class="seq__step" data-title="Original ad">
<h4 class="seq__title"><span class="n">1</span> The ad as published</h4>
<div class="wf wf--desktop" style="max-width:38rem"><div class="wf__bar"><span>Synthetic ad</span><span>Market: AR</span></div><h5>Sr. Product Designer (UX/UI)</h5><p>We're looking for someone to interview users, define flows and prototypes in Figma, analyze funnel metrics with Product and document findings for the team.</p></div>
</li>
<li class="seq__step" data-title="Title normalization">
<h4 class="seq__title"><span class="n">2</span> Title normalization</h4>
<div class="table-scroll" role="region" aria-label="Normalization" tabindex="0"><table class="matrix matrix--stack"><thead><tr><th scope="col">Field</th><th scope="col">Value</th></tr></thead><tbody>
<tr><th scope="row">Published title</th><td data-label="Value">Sr. Product Designer (UX/UI)</td></tr>
<tr><th scope="row">Title family</th><td data-label="Value">Product Design</td></tr>
<tr><th scope="row">Stated seniority</th><td data-label="Value">Senior</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Coding responsibilities">
<h4 class="seq__title"><span class="n">3</span> Coding responsibilities</h4>
<div class="table-scroll" role="region" aria-label="Coded responsibilities" tabindex="0"><table class="matrix matrix--stack"><thead><tr><th scope="col">Excerpt</th><th scope="col">Code</th></tr></thead><tbody>
<tr><th scope="row">"interview users"</th><td data-label="Code">Generative research</td></tr>
<tr><th scope="row">"define flows and prototypes"</th><td data-label="Code">Interaction design</td></tr>
<tr><th scope="row">"analyze funnel metrics"</th><td data-label="Code">Product analytics</td></tr>
<tr><th scope="row">"document findings"</th><td data-label="Code">Synthesis and handover</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Predominant function">
<h4 class="seq__title"><span class="n">4</span> Predominant function and overlap</h4>
<p class="seq__text">The title says design; the content combines design, research and analytics. That overlap is what title-based analysis misses.</p>
<div class="table-scroll" role="region" aria-label="Coding result" tabindex="0"><table class="matrix matrix--stack"><thead><tr><th scope="col">Title family</th><th scope="col">Predominant function</th><th scope="col">Additional capabilities</th></tr></thead><tbody>
<tr><th scope="row">Product Design</th><td data-label="Predominant">Product design</td><td data-label="Additional" class="hl">Generative research · product analytics</td></tr>
</tbody></table></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> spotting capabilities shared between roles that titles hide. Synthetic data: the ad was written for this portfolio and doesn't represent a frequency.</figcaption>
</figure>
</section>

<section id="analysis" markdown="1">
## Analysis plan

<figure class="artifact" aria-labelledby="m4-t">
{% include artifact-head.html id="m4" kind="reconstruction" title="Descriptive analysis and cross-tabs" question="Which variable cross-tabs answered each question?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Analysis plan" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Analysis</th><th scope="col">Variables</th><th scope="col">Question it answers</th></tr></thead>
<tbody>
<tr><th scope="row">Distribution</th><td data-label="Variables">Title family</td><td data-label="Question">Which titles get posted?</td></tr>
<tr><th scope="row">Distribution</th><td data-label="Variables">Predominant function</td><td data-label="Question">What work is being asked for?</td></tr>
<tr><th scope="row">Cross-tab</th><td data-label="Variables">Title × function</td><td data-label="Question">Where don't title and content match?</td></tr>
<tr><th scope="row">Cross-tab</th><td data-label="Variables">Title × additional capabilities</td><td data-label="Question">Which capabilities are spread across other roles?</td></tr>
<tr><th scope="row">Comparison</th><td data-label="Variables">Market × function</td><td data-label="Question">Does demand change between countries?</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> making the visualization show the analysis process, not just the conclusions. The resulting distributions are not published until verified against the original dataset.</figcaption>
</figure>
</section>

<section id="inference" markdown="1">
## Observation, interpretation and hypothesis

<figure class="artifact" aria-labelledby="m5-t">
{% include artifact-head.html id="m5" kind="reconstruction" title="Inference matrix" question="What was observed, what can be interpreted and what needs other evidence?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Inference matrix" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Level</th><th scope="col">Research</th><th scope="col">CX</th></tr></thead>
<tbody>
<tr><th scope="row">Observed in the sample</th><td data-label="Research">Research appears inside design and product ads</td><td data-label="CX">"CX" groups heterogeneous functions</td></tr>
<tr><th scope="row">Interpretation</th><td data-label="Research">Research as a shared capability, not only a role</td><td data-label="CX">CX titles aren't equivalent across companies</td></tr>
<tr><th scope="row">To validate</th><td data-label="Research">Hiring trend over time</td><td data-label="CX">Demand for external services and budget</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> avoiding turning frequencies from a purposive sample into market size or trend, and moving the commercial question into a <a href="/en/cases/service-portfolio-strategy/">dedicated study</a>.</figcaption>
</figure>
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Research plan and selection criteria, a dataset of ads with functional classification, title and responsibility matrices, and a report of findings and limits of inference.</p></li>
<li>{% include status.html type="observed" %}<p>In the sample, research is spread across other profiles and CX groups heterogeneous functions: the title alone doesn't explain the role.</p></li>
<li>{% include status.html type="pending" %}<p>Volumes, distributions and comparisons between markets will be published once verified against the original dataset.</p></li>
</ul>
</section>

<section id="reflection" markdown="1">
## Limitations and reflection

Job ads express what an organization says it's looking for, not the work that ends up being done. The sample is purposive and can't estimate prevalence or trends. Within those limits, the study made it possible to compare **capabilities rather than titles**, and to separate demand for staff from demand for services, which needed a different study.
</section>
