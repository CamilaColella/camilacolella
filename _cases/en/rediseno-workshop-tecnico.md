---
lang: en
ref: rediseno-workshop-tecnico
order: 8
featured: false
permalink: /en/cases/technical-workshop-redesign/
short_title: Redesigning a workshop for technical teams
title: "Redesigning a workshop for technical teams at a financial institution"
description: "Facilitation and change management case. After a first session that a technical audience read as abstract, I redesigned the framing, language and activities into a working session on dependencies, risks and capacity with operational outputs."
dek: The first presentation of a co-creation proposal to infrastructure, security and operations teams at a financial institution didn't get its value across. I diagnosed the gap between what we meant and what was understood, and redesigned the session with the language, activities and outputs that audience recognizes as useful.
card: Diagnosis of the gap between intent and interpretation, reframed language and redesigned activities with dependency mapping, impact matrices and individual estimation before group discussion.
capabilities: [facilitation, cx-service-design]
context: Financial institution · technical and operations teams
role: Framing diagnosis, short desk research and methodological design
methods:
  - { icon: audit, label: "Analysis of the audience and previous session" }
  - { icon: desk, label: "Desk research" }
  - { icon: map, label: "Dependency mapping" }
  - { icon: workshop, label: "Structured rounds" }
status_type: recommendation
status_label: Redesign proposed · operational result not measured
summary:
  problem: A session meant to complement a technical assessment with operational alignment was read by part of the audience as abstract, not technical and unrelated to their daily work.
  decision: How to redesign the next session so technical teams would see it as useful and take part without the conversation being dominated by hierarchy.
  contribution: I diagnosed the interpretation gap, did short desk research on change management, dependency mapping and facilitation, and redesigned the framing, language, activities and outputs.
  method: Analysis of the audience and the previous session, desk research in practitioner sources (change management, agile IT teams, facilitation) and a redesign with matrices and structured rounds.
  outcome: "Redesign documented and proposed. Fewer blockers or less rework is a value hypothesis: there are no implementation measurements."
toc:
  - { id: context, label: Context and problem }
  - { id: role, label: My role and scope }
  - { id: diagnosis, label: Diagnosing the gap }
  - { id: reframe, label: Reframing and language }
  - { id: before-after, label: Before and after }
  - { id: activities, label: Redesigned activities }
  - { id: outputs, label: Outputs and agreements }
  - { id: results, label: Results and status }
  - { id: reflection, label: Limitations and reflection }
related: [workshop-ejecutivo-ia, laboratorio-cocreacion, discovery-banca]
og_image: /assets/og/en/rediseno-workshop-tecnico.png
---
<section id="context" markdown="1">
## Context and problem

The consultancy proposed complementing a technical assessment with a session on organizational and operational alignment across areas. In the first presentation, part of the audience, with infrastructure, security, architecture and operations profiles, read it as abstract, not technical or disconnected from their work.

It could be read as resistance, but I treated it as **a problem of communication and experience design**: if the value wasn't understood, the proposal was poorly framed for that audience.
</section>

<section id="role" markdown="1">
## My role and scope

<div class="role-split">
<div><h3>My part</h3><ul><li>I analyzed the previous session and the audience profile.</li><li>I did short desk research in practitioner sources on change management, IT teams and facilitation.</li><li>I proposed the reframe, the language translation, the activities and the outputs.</li></ul></div>
<div><h3>How to read this case</h3><ul><li>It's a proposed redesign: I don't document how the new session ran or its results.</li><li>The matrix and examples are illustrative and contain no real initiatives.</li></ul></div>
</div>
</section>

<section id="diagnosis" markdown="1">
## Diagnosing the gap

The audience came from traditional IT, oriented to stability, control and continuity, with little familiarity with design or facilitation methods. From that mental model, concepts such as "co-creation lab" or "shared vision" didn't connect to a concrete benefit.

<figure class="artifact" aria-labelledby="t1-t">
{% include artifact-head.html id="t1" kind="reconstruction" title="What we said, how it could be read and how to say it" question="Which words created distance, and what real benefit was behind each one?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Language translation matrix" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">What we said</th><th scope="col">How it could be read</th><th scope="col">Easier to hear</th><th scope="col">It matters to them because</th></tr></thead>
<tbody>
<tr><th scope="row">Co-creation lab</th><td data-label="Read as">A soft, non-technical activity</td><td data-label="Better">Fewer emergencies</td><td data-label="Matters">Spot impacts before they arrive as last-minute requests</td></tr>
<tr><th scope="row">Organizational assessment</th><td data-label="Read as">Something abstract or consultative</td><td data-label="Better">More predictability</td><td data-label="Matters">Know which initiatives will need their team</td></tr>
<tr><th scope="row">Design Thinking</th><td data-label="Read as">A method foreign to IT</td><td data-label="Better">Better planning</td><td data-label="Matters">Anticipate capacity and feasible windows</td></tr>
<tr><th scope="row">Aligning teams</th><td data-label="Read as">One more meeting, no impact</td><td data-label="Better">Less rework</td><td data-label="Matters">Avoid solutions that Security or Architecture later object to</td></tr>
<tr><th scope="row">It's not a technical assessment</th><td data-label="Read as">"Then it's no use to me"</td><td data-label="Better">More control, less exposure</td><td data-label="Matters">Record constraints and keep an unmapped dependency from looking like one team's fault</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> explaining to the consultancy team why the proposal didn't land, without blaming the audience's attitude. Anonymized reconstruction of the working board.</figcaption>
</figure>
</section>

<section id="reframe" markdown="1">
## Reframing and language

The desk research supported the hypothesis with three practitioner ideas:

1. **Resistance appears when the "why" isn't clear.** In change management, a central cause of resistance is not understanding the reason for the change or what's expected of each person.
2. **Dependency mapping is a practice IT teams recognize.** Working on impacted systems, risks, mitigations, owners and follow-up cadence is those teams' own language.
3. **With hierarchical audiences, the power dynamic has to be designed.** The most senior person's opinion can dominate the conversation even without meaning to (the HiPPO effect).

<p class="pull">From "let's co-create a shared vision" to "let's map systems, teams, dependencies, risks and owners so initiatives move forward without blockers."</p>

<figure class="artifact" aria-labelledby="t2-t">
{% include artifact-head.html id="t2" kind="reconstruction" title="Technical assessment and working session: what each one answers" question="How do you set the new session apart from the assessment the audience already valued?" %}
<div class="artifact__body">
<div class="compare">
<div><h4>Technical assessment</h4><ul><li>Which solution is best</li><li>Platform, architecture, technology</li><li>Technical diagnosis</li><li>Technical recommendations</li><li><strong>What to do</strong></li></ul></div>
<div class="after"><h4>Working session</h4><ul><li>What conditions it needs to move forward</li><li>Teams, dependencies, capacity</li><li>Implementation risks</li><li>Operational agreements</li><li><strong>How to make it feasible</strong></li></ul></div>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> presenting the session as a complement to the assessment, not a competitor. Reconstruction of the original comparison.</figcaption>
</figure>
</section>

<section id="before-after" markdown="1">
## Before and after

<figure class="artifact" aria-labelledby="t3-t">
{% include artifact-head.html id="t3" kind="reconstruction" title="How the session evolved: from the initial framing to the redesign" question="What changed in each dimension of the session?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Session before and after">
<ol class="seq__steps">
<li class="seq__step" data-title="Initial framing">
<h4 class="seq__title"><span class="n">1</span> Initial framing</h4>
<div class="table-scroll" role="region" aria-label="Initial framing" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Dimension</th><th scope="col">Initial session</th></tr></thead><tbody>
<tr><th scope="row">Purpose</th><td data-label="Initial">Organizational alignment</td></tr>
<tr><th scope="row">Language</th><td data-label="Initial">Co-creation, empathy, shared vision</td></tr>
<tr><th scope="row">Activity</th><td data-label="Initial">Open exercises and group discussion</td></tr>
<tr><th scope="row">Who speaks</th><td data-label="Initial">Whoever speaks first</td></tr>
<tr><th scope="row">Output</th><td data-label="Initial">Insights and findings</td></tr>
<tr><th scope="row">Who legitimizes it</th><td data-label="Initial">The consultancy</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Redesign">
<h4 class="seq__title"><span class="n">2</span> Proposed redesign</h4>
<div class="table-scroll" role="region" aria-label="Redesign" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Dimension</th><th scope="col">Redesigned session</th></tr></thead><tbody>
<tr><th scope="row">Purpose</th><td data-label="Redesign" class="hl">Anticipate dependencies, risks and conditions for delivery</td></tr>
<tr><th scope="row">Language</th><td data-label="Redesign" class="hl">Capacity, dependencies, validations, continuity, risk</td></tr>
<tr><th scope="row">Activity</th><td data-label="Redesign" class="hl">Pre-built matrices, rounds by area, traffic lights</td></tr>
<tr><th scope="row">Who speaks</th><td data-label="Redesign" class="hl">Everyone, first individually and then in turns</td></tr>
<tr><th scope="row">Output</th><td data-label="Redesign" class="hl">Matrix of dependencies, risks, owners and cadence</td></tr>
<tr><th scope="row">Who legitimizes it</th><td data-label="Redesign" class="hl">The internal sponsor opens and closes</td></tr>
</tbody></table></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> showing the team and the sponsor that the change went beyond the cosmetic: purpose, activity and output changed. Reconstruction based on the reframing document.</figcaption>
</figure>
</section>

<section id="activities" markdown="1">
## Redesigned activities

To limit the weight of hierarchy and anticipate blockers, the session combined brief individual work before discussion, structured rounds by area, role-specific questions, speaking turns and a parking lot for long technical debates.

<figure class="artifact" aria-labelledby="t4-t">
{% include artifact-head.html id="t4" kind="illustrative" title="Cross-impact matrix with individual estimation" question="Which initiatives depend on which areas, and where are the delivery risks?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Estimation round">
<ol class="seq__steps">
<li class="seq__step" data-title="Individual estimation">
<h4 class="seq__title"><span class="n">1</span> Individual, simultaneous estimation</h4>
<p class="seq__text">Inspired by Planning Poker: each area silently estimates each initiative's impact on its team and reveals it at the same time. That way no one adjusts their answer to the leader's.</p>
<div class="table-scroll" role="region" aria-label="Individual estimates" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Initiative (fictitious)</th><th scope="col">Infrastructure</th><th scope="col">Security</th><th scope="col">Architecture</th><th scope="col">Operations</th></tr></thead><tbody>
<tr><th scope="row">Initiative A</th><td data-label="Infrastructure">High</td><td data-label="Security">Medium</td><td data-label="Architecture">Low</td><td data-label="Operations">High</td></tr>
<tr><th scope="row">Initiative B</th><td data-label="Infrastructure">Low</td><td data-label="Security">High</td><td data-label="Architecture">High</td><td data-label="Operations">Low</td></tr>
<tr><th scope="row">Initiative C</th><td data-label="Infrastructure">Medium</td><td data-label="Security">Low</td><td data-label="Architecture">Medium</td><td data-label="Operations">Medium</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Divergences">
<h4 class="seq__title"><span class="n">2</span> Divergences that open conversation</h4>
<p class="seq__text">Cells where estimates differ or impact is high are discussed first: that's usually where an unmapped dependency sits.</p>
<div class="table-scroll" role="region" aria-label="Divergences" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Initiative (fictitious)</th><th scope="col">Dependency found</th><th scope="col">Risk</th></tr></thead><tbody>
<tr><th scope="row">Initiative A</th><td data-label="Dependency">Infrastructure capacity in the planned window</td><td data-label="Risk">Overlaps with an operations close</td></tr>
<tr><th scope="row">Initiative B</th><td data-label="Dependency">Security review and architecture interface</td><td data-label="Risk">Validations with no date</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Readiness">
<h4 class="seq__title"><span class="n">3</span> Readiness traffic light</h4>
<p class="seq__text">Each initiative ends with a readiness state and the condition still to be solved. State is shown as text, not only as color.</p>
<div class="table-scroll" role="region" aria-label="Readiness" tabindex="0">
<table class="matrix matrix--stack"><thead><tr><th scope="col">Initiative (fictitious)</th><th scope="col">Readiness</th><th scope="col">Missing condition</th><th scope="col">Owner</th></tr></thead><tbody>
<tr><th scope="row">Initiative A</th><td data-label="Readiness" class="mid">With conditions</td><td data-label="Condition">Confirm window</td><td data-label="Owner">Infrastructure</td></tr>
<tr><th scope="row">Initiative B</th><td data-label="Readiness" class="no">Blocked</td><td data-label="Condition">Security review</td><td data-label="Owner">Security</td></tr>
<tr><th scope="row">Initiative C</th><td data-label="Readiness" class="yes">Ready</td><td data-label="Condition">—</td><td data-label="Owner">Architecture</td></tr>
</tbody></table></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> turning the session into a working tool with technical language and reducing the effect of hierarchy. Illustrative example with fictitious initiatives and estimates.</figcaption>
</figure>
</section>

<section id="outputs" markdown="1">
## Outputs and agreements

If teams didn't leave with something tangible, the sense of wasted time would be reinforced. The redesign defined operational outputs and minimum agreements to move forward:

- impact and dependency matrix;
- risks per initiative;
- readiness traffic light;
- owners and actions;
- technical topics routed to dedicated sessions;
- follow-up cadence.

I also proposed that the **internal sponsor** open and close the session without taking it over, so the space had the backing of the organization as well as the consultancy.
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="observed" %}<p>Diagnosis: the gap was in the purpose, each area's expected role and the output, not in an unwillingness to collaborate.</p></li>
<li>{% include status.html type="delivered" %}<p>Language translation matrix, reframe, prompts and activities by area, cross-impact matrix and a proposal for readiness, owners and follow-up.</p></li>
<li>{% include status.html type="hypothesis" %}<p>A session with operational language and tangible outputs reduces blockers and rework between areas.</p></li>
<li>{% include status.html type="pending" %}<p>There are no measurements from implementing the redesigned session.</p></li>
</ul>
</section>

<section id="reflection" markdown="1">
## Limitations and reflection

The diagnosis relied on the experience of one session and on practitioner sources, not on interviews with the audience. With more time, I would have validated the new framing with two or three technical leads before the session.

What I take from it is that **a facilitation method also has users**. If the audience doesn't see value in the activity, the activity is what needs to change.
</section>
