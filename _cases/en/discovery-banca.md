---
lang: en
ref: discovery-banca
order: 11
featured: false
permalink: /en/cases/regulated-banking-discovery/
short_title: "Discovery in regulated banking"
title: "Product discovery in a regulated banking ecosystem"
description: "Product discovery case in banking. I supported product squads in separating experience friction, regulatory constraints and technical dependencies, and in turning evidence into scope and prioritization criteria."
dek: "In a bank, design decisions can be shaped by regulatory requirements, security mechanisms, technology infrastructure, internal processes and approval chains. I supported product squads in understanding how those dimensions relate, so they could evaluate alternatives within the product’s real conditions."
card: "Supporting product teams in discovery within a regulated financial ecosystem, bringing together user needs, business goals and technical and organizational constraints."
capabilities: [discovery, research]
context: "Banking and financial services · Product, Design and Technology squads and business leads"
tags: [Product Discovery, UX Research, Regulated Products, Systems Thinking, Stakeholder Management]
period: "2025–2026"
role: "Senior UX Researcher · research, discovery and methodological support"
methods:
  - { icon: interview, label: "Stakeholder and user interviews" }
  - { icon: flow, label: "Flow analysis" }
  - { icon: coding, label: "Classification by type of constraint" }
status_type: research
status_label: "Support for product squads"
summary:
  problem: Product squads had open questions about flows and initiatives in an environment where every change had to be viable for Business, Technology and Compliance.
  decision: Which initiatives to prioritize, which flows to adjust and what scope to set without ignoring regulatory constraints or dependencies.
  contribution: I gathered context, constraints and stakeholder and user perspectives, and helped translate findings into prioritization criteria, flow adjustments and redefined initiatives.
  method: Stakeholder and user interviews, flow analysis and classification of problems by type of constraint.
  outcome: "Criteria to tell apart experience problems, dependencies and assumptions, used to define the scope of initiatives."
arc:
  start: "Product squads’ open questions about flows and initiatives in a regulated environment."
  question: "Which part of each friction point is about experience, which is regulatory and which depends on other systems or areas?"
  deliverable: "Stakeholder map, classification of friction points by type of constraint, and prioritization and scope criteria."
  recommendation: "Route each finding to whoever can solve it, and compare only alternatives that respect the constraints."
contribution:
  mine:
    - "I worked with the squads to define research questions and information needs."
    - "I ran interviews with stakeholders and users and analyzed flows."
    - "I classified friction points by type of constraint: experience, regulation, technical dependency or internal policy."
    - "I designed collaborative sessions to build shared prioritization criteria."
  team:
    - "I worked from a consultancy, assigned to the bank, with Product, Design and Technology squads and with business stakeholders."
  decided: "The product squads."
deliverables:
  - "Stakeholder map showing what each area needs to move forward"
  - "Classification of friction points by type of constraint"
  - "Criteria for prioritization, flow adjustments and redefining initiatives"
recommendations:
  - "Classify each friction point before proposing a solution: experience, regulation, technical dependency or internal policy."
  - "Keep mandatory controls and explain them better when they cause friction."
  - "Anticipate what evidence each area needs before presenting a proposal."
  - "Define each initiative’s scope: what is in, what is out and what needs validation from another area."
toc:
  - { id: context, label: "Context and challenge" }
  - { id: role, label: "My contribution" }
  - { id: actors, label: "The layers of the problem" }
  - { id: classify, label: "Approach" }
  - { id: decide, label: "Contribution to decisions" }
  - { id: delivery, label: "Deliverables and recommendations" }
  - { id: results, label: "Results and status" }
  - { id: reflection, label: "Professional reflection" }
related: [app-productores, rediseno-workshop-tecnico, gobernanza-ia]
og_image: /assets/og/en/discovery-banca.png
---
<section id="context" markdown="1">
## Context and challenge

Building banking products requires taking into account factors that go beyond the direct interaction between people and digital interfaces.

Design decisions can be shaped by regulatory requirements, security mechanisms, technology infrastructure, internal processes and approval chains. In this context, an improvement opportunity identified from the user experience cannot always be solved with an isolated change to the interface.

The challenge for research is to understand how these dimensions relate and provide information to evaluate alternatives within the product’s real conditions.

</section>

<section id="role" markdown="1">
## My contribution

I supported product squads in research and discovery initiatives, helping define questions, analyze flows and identify information needs.

{% include contribution.html %}

</section>

<section id="actors" markdown="1">
## Understanding the layers of a problem

An experience problem in a regulated product involves actors with different perspectives and responsibilities.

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
## Approach

My work focused on organizing existing knowledge, identifying uncertainties and helping define problems that could be addressed.

User needs were analyzed in relation to the product’s conditions and what the teams could actually change. Each friction point was classified by origin: experience, regulation, technical dependency or internal policy. This led to more contextualized research questions and gave criteria to discuss priorities and solution alternatives.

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
## Contribution to product decisions

The discovery work made it possible to approach improvement opportunities considering different dimensions of feasibility. My contribution was helping teams tell apart experience problems, dependencies that required coordination and assumptions that still had to be tested.

From this perspective, research served as an input for defining scope and planning cross-functional work.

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

<section id="delivery" markdown="1">
## Deliverables and recommendations

{% include delivery.html %}
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Methodological support to product squads and translation of findings into prioritization criteria, flow adjustments and redefined initiatives.</p></li>
</ul>
<h3 class="next-steps">What remains to be validated</h3>
<ul>
<li>Specific decisions, impact figures and screens are not published: they are subject to confidentiality restrictions.</li>
</ul>
</section>

<section id="reflection" markdown="1">
## Professional reflection

In regulated environments, a digital experience is part of a broader system. Besides identifying needs, research helps teams understand them within the context in which they will have to make decisions.

For confidentiality reasons, this case shows the method and not the results of a specific initiative.

</section>
