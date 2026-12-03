---
lang: en
ref: research-ops
order: 6
featured: false
permalink: /en/cases/research-ops/
short_title: Research Ops and scaling research
title: "Research Ops across three teams: handbook, repository and planning"
description: "Research Ops case. A UX Research handbook, templates, a repository with a taxonomy and quality criteria at a fintech; research embedded in Scrum roadmap planning in insurance; AI-assisted frameworks and workflows at a co-creation lab."
dek: "In three different contexts I ran into the same problem: studies that weren't reused, requests that came too late and criteria that depended on each person. This case brings together what I designed so studies could be found, followed shared criteria and reached decisions in time."
card: A UX Research handbook, templates, a repository with a taxonomy, quality criteria and research embedded in Scrum planning. I separate what was implemented from what was proposed.
capabilities: [research-ops]
context: Fintech, insurance and consulting · three interventions
role: UX Researcher · process design and methodological support
methods:
  - { icon: audit, label: "Audit of studies and deliverables" }
  - { icon: ladder, label: "Maturity diagnosis" }
  - { icon: flow, label: "Stage-based working system" }
status_type: delivered
status_label: Handbook and practices delivered · adoption not quantified
summary:
  problem: Research depended on ad hoc requests, inconsistent formats and individual memory. Learnings were hard to find and reuse.
  decision: What to standardize, what to keep flexible and how to fit research into product teams' rhythm without making it bureaucratic.
  contribution: I mapped how research was done, wrote and documented the UX Research handbook, templates, repository and criteria, embedded research in Scrum planning, and design AI-assisted frameworks and workflows at the Lab.
  method: Internal audit of studies and deliverables, maturity diagnosis by dimension and design of a stage-based working system. I started with the diagnosis so as not to standardize blindly.
  outcome: "Handbook, templates, repository and planning practices delivered. Less rework and more autonomy are qualitative observations: there are no comparable adoption indicators."
toc:
  - { id: context, label: Context and problem }
  - { id: role, label: My role and scope }
  - { id: diagnosis, label: Maturity diagnosis }
  - { id: system, label: Working system }
  - { id: repository, label: Repository and taxonomy }
  - { id: agile, label: Embedding in Scrum }
  - { id: ai, label: AI-assisted workflows }
  - { id: results, label: Results and status }
  - { id: reflection, label: Limitations and reflection }
related: [sistema-escucha-b2b, laboratorio-cocreacion, onboarding-fintech]
og_image: /assets/og/en/research-ops.png
---
<section id="context" markdown="1">
## Context and problem

Research Ops is the least visible part of research work: how studies are requested and planned, where findings end up and how they connect to decisions. When that isn't solved, every study starts from scratch.

This case brings together **three separate interventions**, presented together because they answer the same problem:

- **Fintech:** UX Research handbook, templates, repository and tracking dashboards for the Experience team.
- **Insurance:** embedding research in Scrum teams' planning.
- **Consulting:** frameworks, processes and AI-assisted workflows for the co-creation lab.
</section>

<section id="role" markdown="1">
## My role and scope

<div class="role-split">
<div><h3>My part</h3><ul><li>I ran an internal audit of studies, deliverables and workflows.</li><li>I wrote and documented the UX Research handbook with processes, methods by type of question and quality criteria.</li><li>I designed templates, the repository taxonomy and dashboards linking studies to metrics.</li><li>I embedded research planning in Scrum teams' roadmap.</li><li>I design AI-assisted frameworks and workflows for the Lab.</li></ul></div>
<div><h3>What I distinguish</h3><ul><li><strong>Implemented:</strong> handbook, templates and repository at the fintech; research in Scrum planning in insurance.</li><li><strong>Designed or partly in use:</strong> AI-assisted frameworks and workflows at the Lab.</li><li><strong>Not documented:</strong> a formal intake and prioritization process. It appears as a need in the diagnosis, not as an implemented component.</li></ul></div>
</div>
</section>

<section id="diagnosis" markdown="1">
## Maturity diagnosis

<figure class="artifact" aria-labelledby="r1-t">
{% include artifact-head.html id="r1" kind="reconstruction" title="Diagnosis by dimension: observed situation and goal" question="Where was value lost in the research cycle?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Maturity diagnosis" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Dimension</th><th scope="col">Observed situation</th><th scope="col">Goal</th><th scope="col">Component</th></tr></thead>
<tbody>
<tr><th scope="row">Requests and intake</th><td data-label="Observed">Ad hoc requests, no shared prioritization criteria</td><td data-label="Goal">Requests framed as decisions</td><td data-label="Component">Research brief (proposed)</td></tr>
<tr><th scope="row">Planning</th><td data-label="Observed">Plans in different formats, or none</td><td data-label="Goal">A plan with decision, question, method and limits</td><td data-label="Component">Research plan template</td></tr>
<tr><th scope="row">Method</th><td data-label="Observed">Chosen by each person's habit</td><td data-label="Goal">Method chosen by type of question</td><td data-label="Component">Method selection guide</td></tr>
<tr><th scope="row">Synthesis and deliverables</th><td data-label="Observed">Inconsistent reports</td><td data-label="Goal">Findings with evidence level and limits</td><td data-label="Component">Report and synthesis templates</td></tr>
<tr><th scope="row">Knowledge</th><td data-label="Observed">Learnings hard to find</td><td data-label="Goal">Searchable, reusable findings</td><td data-label="Component">Repository with taxonomy</td></tr>
<tr><th scope="row">Traceability</th><td data-label="Observed">No link between study and decision</td><td data-label="Goal">Every study connected to a metric or decision</td><td data-label="Component">Tracking dashboards</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> prioritizing components by the problem they solved, not by trend. Summarized reconstruction of the fintech's internal audit.</figcaption>
</figure>
</section>

<section id="system" markdown="1">
## Working system

<figure class="artifact" aria-labelledby="r2-t">
{% include artifact-head.html id="r2" kind="reconstruction" title="Research cycle and artifacts at each stage" question="What needs to exist at each stage for a study to be consistent and reusable?" %}
<div class="artifact__body">
<ol class="flow-steps">
<li><strong>Framing</strong>Decision to inform and scope<span class="tag">Brief</span></li>
<li><strong>Plan</strong>Question, method, sample and limits<span class="tag">Research plan</span></li>
<li><strong>Fieldwork</strong>Guides and evidence log<span class="tag">Interview guide</span></li>
<li><strong>Synthesis</strong>Findings with confidence level<span class="tag">Synthesis template</span></li>
<li><strong>Handover</strong>Recommendation and decision<span class="tag">Executive report</span></li>
<li><strong>Follow-up</strong>Metric and learning<span class="tag">Dashboard + repository</span></li>
</ol>
<div class="table-scroll" role="region" aria-label="Quality criteria" tabindex="0" style="margin-top:1rem">
<table class="matrix matrix--stack">
<caption>Handbook quality criteria (excerpt)</caption>
<thead><tr><th scope="col">Criterion</th><th scope="col">Check question</th></tr></thead>
<tbody>
<tr><th scope="row">Explicit decision</th><td data-label="Check">Which decision changes depending on the result?</td></tr>
<tr><th scope="row">Proportionate method</th><td data-label="Check">Does the method fit the question and the risk of being wrong?</td></tr>
<tr><th scope="row">Traceable evidence</th><td data-label="Check">Does each finding point to concrete observations?</td></tr>
<tr><th scope="row">Stated limits</th><td data-label="Check">Does it say what can't be inferred from the sample?</td></tr>
<tr><th scope="row">Handover</th><td data-label="Check">Is there a recommendation with an owner or next step?</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> letting anyone on the team plan and run a study to the same standard. Reconstruction: it summarizes the handbook's purpose; it doesn't reproduce its pages.</figcaption>
</figure>
</section>

<section id="repository" markdown="1">
## Repository and taxonomy

<figure class="artifact" aria-labelledby="r3-t">
{% include artifact-head.html id="r3" kind="synthetic" title="A finding card in the repository" question="How do you record a finding so someone can find and trust it months later?" %}
<div class="artifact__body">
<div class="wf wf--desktop" style="max-width:40rem">
<div class="wf__bar"><span>Repository · finding</span><span>Synthetic data</span></div>
<p class="wf__h">People don't continue when they don't understand why data is requested</p>
<div class="table-scroll"><table class="wf-table">
<tbody>
<tr><th scope="row">Area</th><td>Onboarding</td></tr>
<tr><th scope="row">Feature</th><td>Identity verification</td></tr>
<tr><th scope="row">Profile</th><td>New users</td></tr>
<tr><th scope="row">Method</th><td>Interviews + moderated test</td></tr>
<tr><th scope="row">Evidence level</th><td><span class="pill pill--ok">Converging in two sources</span></td></tr>
<tr><th scope="row">Source study</th><td>Onboarding study · date</td></tr>
<tr><th scope="row">Linked decision</th><td>Redesign of verification copy</td></tr>
</tbody></table></div>
<p class="wf__note">Taxonomy by area, feature and profile, plus evidence level and linked decision</p>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> searching findings by area, feature and profile, and knowing how much to trust each one. Synthetic data: the card is an example built for this portfolio.</figcaption>
</figure>
</section>

<section id="agile" markdown="1">
## Embedding research in Scrum

In insurance, the problem lay in the **timing** of studies more than their quality: requests arrived once the solution was already decided. Bringing research into planning made it possible to anticipate questions.

<figure class="artifact" aria-labelledby="r4-t">
{% include artifact-head.html id="r4" kind="illustrative" title="Research within the planning cycle" question="When in the cycle does a research question need to come in to arrive on time?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Research in planning" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Role</th><th scope="col">Roadmap planning</th><th scope="col">Discovery</th><th scope="col">Development</th><th scope="col">Follow-up</th></tr></thead>
<tbody>
<tr><th scope="row">Product</th><td data-label="Roadmap">Priorities and bets</td><td data-label="Discovery">Alternatives</td><td data-label="Development">Scope decision</td><td data-label="Follow-up">Metrics review</td></tr>
<tr><th scope="row">Research</th><td data-label="Roadmap" class="hl">Spots questions and estimates effort</td><td data-label="Discovery" class="hl">Study with an agreed plan</td><td data-label="Development">Evaluative tests</td><td data-label="Follow-up">Learnings to the repository</td></tr>
<tr><th scope="row">Design</th><td data-label="Roadmap">Validation needs</td><td data-label="Discovery">Prototypes</td><td data-label="Development">Iteration</td><td data-label="Follow-up">Adjustments</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> fewer last-minute requests and continuity in research work. Illustrative example of how it fit together; not a real calendar.</figcaption>
</figure>
</section>

<section id="ai" markdown="1">
## AI-assisted workflows

At the co-creation lab I integrate skills, agents and automations into research, analysis and knowledge management. The rule: **AI handles repeatable tasks and a person makes the methodological decisions**.

<figure class="artifact" aria-labelledby="r5-t">
{% include artifact-head.html id="r5" kind="illustrative" title="Where AI assists and where a person reviews" question="How do you use AI in synthesis without losing rigor or traceability?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="AI-assisted workflow" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Stage</th><th scope="col">AI assistance</th><th scope="col">Human check</th><th scope="col">Risk controlled</th></tr></thead>
<tbody>
<tr><th scope="row">Preparation</th><td data-label="AI">Draft guide from the plan</td><td data-label="Check">Review of bias and question order</td><td data-label="Risk">Leading questions</td></tr>
<tr><th scope="row">Initial coding</th><td data-label="AI">Proposed codes on transcripts</td><td data-label="Check">Validating and adjusting the codebook</td><td data-label="Risk">Shallow categories</td></tr>
<tr><th scope="row">Synthesis</th><td data-label="AI">Draft patterns with supporting quotes</td><td data-label="Check">Checking each quote against the source</td><td data-label="Risk">Findings without evidence</td></tr>
<tr><th scope="row">Documentation</th><td data-label="AI">Formatting and logging in the repository</td><td data-label="Check">Evidence level and limits</td><td data-label="Risk">Over-interpretation</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> setting rules for AI use that preserve the traceability of evidence. Illustrative example of the approach; it doesn't describe tools or client data.</figcaption>
</figure>
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>UX Research handbook, plan, interview, report and synthesis templates, a repository with taxonomy and dashboards linking studies to metrics.</p></li>
<li>{% include status.html type="delivered" %}<p>Research planning embedded in Scrum teams' roadmap in insurance.</p></li>
<li>{% include status.html type="expected" %}<p>Less rework on guides and reports, and more autonomy to run studies to the same standard. These are expected benefits; there were only qualitative observations, no measurement.</p></li>
<li>{% include status.html type="pending" %}<p>There are no comparable indicators of adoption, time saved or reuse of findings.</p></li>
</ul>
</section>

<section id="reflection" markdown="1">
## Limitations and reflection

The main limitation is measurement: I designed the system but didn't measure its adoption with indicators. Today I would include two simple metrics from the start: the share of studies with a complete plan and the number of findings reused per quarter.

For people to use a Research Ops system, **it has to save them work**. That's why each component starts from a problem in the diagnosis rather than from an ideal maturity model.
</section>
