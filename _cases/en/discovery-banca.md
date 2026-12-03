---
lang: en
ref: discovery-banca
order: 4
featured: false
permalink: /en/cases/regulated-banking-discovery/
short_title: Discovery in regulated banking
title: "Discovery in banking: what can change and what can't"
description: "Product discovery case in banking. I supported product squads in separating experience friction, regulatory constraints and technical dependencies, and in turning evidence into scope and prioritization criteria."
dek: In banking, many friction points can't be removed because they come from regulation, risk controls or technical dependencies. I supported product squads in discovery to tell apart what could be changed, what needed a better explanation and what required coordination with other areas.
card: I supported product squads in telling apart experience friction, regulatory constraints and technical dependencies, and in turning evidence into scope and prioritization criteria.
capabilities: [product-research, cx-service-design]
context: Banking · digital products with regulatory requirements
role: Senior UX Researcher · methodological support to product squads (through a consultancy)
methods:
  - { icon: interview, label: "Stakeholder and user interviews" }
  - { icon: flow, label: "Flow analysis" }
  - { icon: coding, label: "Classification by type of constraint" }
status_type: delivered
status_label: Support to product squads
summary:
  problem: Product squads had open questions about flows and initiatives in an environment where every change had to be viable for Business, Technology and Compliance.
  decision: Which initiatives to prioritize, which flows to adjust and what scope to set without ignoring regulatory constraints or dependencies.
  contribution: I gathered context, constraints and stakeholder and user perspectives, and helped translate findings into prioritization criteria, flow adjustments and redefined initiatives.
  method: Stakeholder and user interviews, flow analysis and classification of problems by type of constraint. The type of problem points to who can solve it.
  outcome: Documented contribution to the squads' discovery. Specific findings and decisions per initiative are confidential and not published.
toc:
  - { id: context, label: Context and constraints }
  - { id: role, label: My role and scope }
  - { id: actors, label: Actors and perspectives }
  - { id: classify, label: Classifying the problem }
  - { id: decide, label: From evidence to scope }
  - { id: results, label: Results and status }
  - { id: reflection, label: Limitations and reflection }
related: [app-productores, rediseno-workshop-tecnico, gobernanza-ia]
og_image: /assets/og/en/discovery-banca.png
---
<section id="context" markdown="1">
## Context and constraints

Designing at a bank means working with rules the product team doesn't control: regulatory requirements, risk policies, security controls, legacy systems and cross-area approval processes. Change cycles are longer and the margin for error is smaller.

In that context, a discovery that only lists user pain points doesn't help anyone decide. The team needs to know **what type of problem** it is facing, because that determines who can solve it and how long it will take.
</section>

<section id="role" markdown="1">
## My role and scope

<div class="role-split">
<div><h3>My part</h3><ul><li>I supported product squads through discovery.</li><li>I gathered context, constraints, and internal and user perspectives.</li><li>I gave methodological guidance on framing questions and analyzing flows.</li><li>I helped translate findings into prioritization, flow adjustments and redefined initiatives.</li></ul></div>
<div><h3>How to read this case</h3><ul><li>I worked from a consultancy, assigned to a bank.</li><li>The product squads made the decisions.</li><li>For confidentiality, initiatives, findings and screens are not described. The artifacts show the method with generic examples.</li></ul></div>
</div>
</section>

<section id="actors" markdown="1">
## Actors and perspectives

<figure class="artifact" aria-labelledby="d1-t">
{% include artifact-head.html id="d1" kind="illustrative" title="Actor map for a digital initiative" question="Who shapes a product decision in banking, and what does each one need to approve it?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Actor map" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Actor</th><th scope="col">What matters to them</th><th scope="col">What they need to see to move forward</th><th scope="col">How they took part in discovery</th></tr></thead>
<tbody>
<tr><th scope="row">Users (customers and internal profiles)</th><td data-label="Matters">Completing their task clearly and safely</td><td data-label="Needs">An understandable flow</td><td data-label="Involvement">Interviews and flow analysis</td></tr>
<tr><th scope="row">Business</th><td data-label="Matters">The initiative's goal and priority</td><td data-label="Needs">Expected impact and scope</td><td data-label="Involvement">Interviews and prioritization</td></tr>
<tr><th scope="row">Technology</th><td data-label="Matters">Feasibility, dependencies and existing systems</td><td data-label="Needs">What changes and what integrates</td><td data-label="Involvement">Dependency review</td></tr>
<tr><th scope="row">Compliance and risk</th><td data-label="Matters">Regulatory requirements and controls</td><td data-label="Needs">That the change doesn't weaken a control</td><td data-label="Involvement">Validation of constraints</td></tr>
<tr><th scope="row">Design</th><td data-label="Matters">Consistency of the experience</td><td data-label="Needs">Evidence to choose between alternatives</td><td data-label="Involvement">Joint work on alternatives</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> anticipating what evidence each area needed before presenting a proposal, instead of discovering objections at the end. Illustrative example of the analysis structure; it doesn't describe the organization.</figcaption>
</figure>
</section>

<section id="classify" markdown="1">
## Classify the problem before proposing

For each friction point we asked the same question: **is this design, regulation or a dependency?** The answer changed the treatment and the owner.

<figure class="artifact" aria-labelledby="d2-t">
{% include artifact-head.html id="d2" kind="illustrative" title="Friction points classified by type of constraint" question="What can product change, and what needs another area?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Friction classification" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Type</th><th scope="col">Check question</th><th scope="col">Treatment</th><th scope="col">Who validates</th></tr></thead>
<tbody>
<tr><th scope="row">Experience friction</th><td data-label="Question">Can it be simplified without affecting a control?</td><td data-label="Treatment">Explore design alternatives</td><td data-label="Validates">Product and Design</td></tr>
<tr><th scope="row">Regulatory constraint</th><td data-label="Question">Is it mandatory? How much room does it leave?</td><td data-label="Treatment">Keep the control and explain it better</td><td data-label="Validates">Compliance</td></tr>
<tr><th scope="row">Technical dependency</th><td data-label="Question">Which system or team blocks the change?</td><td data-label="Treatment">Coordinate and sequence</td><td data-label="Validates">Technology</td></tr>
<tr><th scope="row">Internal policy</th><td data-label="Question">Who set it, and can it be reviewed?</td><td data-label="Treatment">Escalate with evidence</td><td data-label="Validates">Business</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> avoiding unfeasible recommendations and routing each finding to whoever could solve it. Illustrative example: it doesn't attribute specific findings to the client.</figcaption>
</figure>
</section>

<section id="decide" markdown="1">
## From evidence to scope

<figure class="artifact" aria-labelledby="d3-t">
{% include artifact-head.html id="d3" kind="illustrative" title="Chain from evidence to decision" question="How does a finding connect to a scope definition?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Chain from evidence to decision">
<ol class="seq__steps">
<li class="seq__step" data-title="Question">
<h4 class="seq__title"><span class="n">1</span> Question</h4>
<p class="seq__text">Framed as an uncertainty that blocks a decision, not as a topic to research.</p>
<ul class="flow-steps"><li class="is-pain"><strong>Question</strong>What stops people from completing flow X?</li><li><strong>Finding</strong>—</li><li><strong>Alternatives</strong>—</li><li><strong>Decision</strong>—</li></ul>
</li>
<li class="seq__step" data-title="Classified finding">
<h4 class="seq__title"><span class="n">2</span> Classified finding</h4>
<p class="seq__text">Each finding carries its type of constraint and level of evidence.</p>
<ul class="flow-steps"><li><strong>Question</strong>What stops people from completing flow X?</li><li class="is-pain"><strong>Finding</strong>A mandatory step isn't understood<span class="tag">Regulatory constraint</span></li><li><strong>Alternatives</strong>—</li><li><strong>Decision</strong>—</li></ul>
</li>
<li class="seq__step" data-title="Viable alternatives">
<h4 class="seq__title"><span class="n">3</span> Viable alternatives</h4>
<p class="seq__text">Only alternatives that respect the constraint are compared.</p>
<ul class="flow-steps"><li><strong>Question</strong>What stops people from completing flow X?</li><li><strong>Finding</strong>A mandatory step isn't understood</li><li class="is-pain"><strong>Alternatives</strong>Explain why · reorder · state requirements upfront</li><li><strong>Decision</strong>—</li></ul>
</li>
<li class="seq__step" data-title="Scope">
<h4 class="seq__title"><span class="n">4</span> Scope</h4>
<p class="seq__text">The decision defines what's in, what's out and what needs validation with another area.</p>
<ul class="flow-steps"><li><strong>Question</strong>What stops people from completing flow X?</li><li><strong>Finding</strong>A mandatory step isn't understood</li><li><strong>Alternatives</strong>Explain why · reorder · state requirements upfront</li><li class="is-decision"><strong>Decision</strong>Prioritize, redefine or discard with explicit criteria</li></ul>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> letting squads discuss scope from evidence and explicit constraints. Generic example built for this portfolio; it doesn't represent a real initiative.</figcaption>
</figure>
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Methodological support to product squads and translation of findings into prioritization criteria, flow adjustments and redefined initiatives.</p></li>
<li>{% include status.html type="pending" %}<p>Specific decisions, impact figures and screens are not published: they are confidential and I have no documented evidence that can be shared.</p></li>
</ul>
</section>

<section id="reflection" markdown="1">
## Limitations and reflection

Because of confidentiality, this case shows the method and not the results. In regulated environments, **classifying the problem is part of research**: it avoids building proposals that can't be approved later.
</section>
