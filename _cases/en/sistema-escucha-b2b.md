---
lang: en
ref: sistema-escucha-b2b
order: 5
featured: true
featured_order: 2
permalink: /en/cases/b2b-listening-system/
short_title: B2B customer listening and satisfaction system
title: "From a survey request to a B2B client listening system"
description: "CX and service design case at a B2B consultancy. I reframed a CSAT request as a listening system with AS-IS and TO-BE blueprints, instruments, taxonomy, routing rules, automations and a pilot still to be validated."
dek: The initial request was to measure customer satisfaction with a survey. Research showed that more than a metric was missing. It needed a process to listen, classify, route and close feedback. I designed that system.
card: "I reframed a CSAT request as a listening system: AS-IS and TO-BE blueprints, measurement moments, taxonomy, routing, close-the-loop and automations. MVP designed; pilot pending."
why: it's the most complete service design and CX case, and shows how I move from diagnosis to an operating model with clear owners.
capabilities: [cx-service-design, facilitation, research-ops]
context: B2B technology consultancy · internal Operations project
role: Research, service design and methodological design
methods:
  - { icon: interview, label: "Semi-structured interviews" }
  - { icon: affinity, label: "Affinity mapping" }
  - { icon: blueprint, label: "AS-IS and TO-BE service blueprint" }
  - { icon: workshop, label: "Workshops" }
status_type: pending
status_label: MVP designed · dry run and pilot pending
summary:
  problem: Information about client satisfaction existed, but it arrived through informal conversations, at different times, with no shared criteria and no one responsible for closing the loop.
  decision: Whether a CSAT survey was enough or a full listening and management process was needed, and how to implement it without overloading teams.
  contribution: I researched the current process with leads and operational contacts, facilitated workshops, and designed the listening architecture, instruments, taxonomy, routing rules, automations and the MVP, dry run and pilot plan.
  method: Semi-structured interviews and affinity mapping to understand the process; AS-IS and TO-BE service blueprints to make it visible; workshops to agree on owners. Without a management process, the survey would only have measured.
  outcome: The system is designed and the MVP defined. Dry run and pilot are pending; there are no measured satisfaction, coverage or retention results yet.
toc:
  - { id: context, label: Context and problem }
  - { id: decision, label: The decision at stake }
  - { id: role, label: My role and scope }
  - { id: plan, label: Research plan }
  - { id: synthesis, label: From observations to patterns }
  - { id: blueprint, label: AS-IS and TO-BE blueprint }
  - { id: architecture, label: Listening architecture }
  - { id: instruments, label: Instruments }
  - { id: management, label: Taxonomy and routing }
  - { id: automation, label: Automation and dashboards }
  - { id: implementation, label: MVP, pilot and roadmap }
  - { id: results, label: Results and status }
  - { id: reflection, label: Limitations and reflection }
related: [research-ops, laboratorio-cocreacion, back-office-validacion]
og_image: /assets/og/en/sistema-escucha-b2b.png
---
<section id="context" markdown="1">
## Context and problem

At a consultancy that serves other companies, each client relationship rests on long projects involving several teams. Operations needed to know how those relationships were doing to anticipate problems, and the initial request was specific: **implement a customer satisfaction (CSAT) survey**.

The information, however, already existed. It came through conversations with account leads, comments in follow-up meetings or one-off complaints. The problem was that it arrived at different times, under different criteria, with no shared record and no one responsible for closing it.
</section>

<section id="decision" markdown="1">
## The decision at stake

<p class="pull">Measure satisfaction, or design the service that turns every signal into an action with an owner?</p>

A standalone survey would have produced a number with no capacity to respond. The real decision was **what listening process the organization needed** and how much of it could be implemented first without adding a load teams couldn't sustain.
</section>

<section id="role" markdown="1">
## My role and scope

<div class="role-split">
<div><h3>My part</h3><ul><li>I planned and ran research on the current process.</li><li>I synthesized with affinity mapping and built the AS-IS blueprint.</li><li>I designed and facilitated workshops to agree on the TO-BE and owners.</li><li>I designed instruments, taxonomy, routing rules and close-the-loop.</li><li>I specified automations, tracking views and the MVP, dry run and pilot plan.</li></ul></div>
<div><h3>How to read this case</h3><ul><li>Each section distinguishes what was diagnosis carried out, what was a design decision and what is still pending implementation or measurement.</li><li>The original documentation is internal. All artifacts are reconstructions with illustrative content and no client data.</li></ul></div>
</div>
</section>

<section id="plan" markdown="1">
## Research plan

<figure class="artifact" aria-labelledby="e1-t">
{% include artifact-head.html id="e1" kind="reconstruction" title="Research plan: goals, questions and sources" question="What did we need to understand before designing any instrument?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Research plan" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Goal</th><th scope="col">Questions</th><th scope="col">Source</th><th scope="col">Technique</th></tr></thead>
<tbody>
<tr><th scope="row">Understand how feedback flows today</th><td data-label="Questions">When and through which channel does it arrive? Who records it?</td><td data-label="Source">Account leads and operational contacts</td><td data-label="Technique">Semi-structured interviews</td></tr>
<tr><th scope="row">Identify actors and responsibilities</th><td data-label="Questions">Who decides what to do with a signal? Who tells the client?</td><td data-label="Source">Operations, Sales, service teams</td><td data-label="Technique">Interviews and actor map</td></tr>
<tr><th scope="row">Spot critical moments in the relationship</th><td data-label="Questions">When does perception of the service change?</td><td data-label="Source">Leads and operational contacts</td><td data-label="Technique">Interviews and AS-IS blueprint</td></tr>
<tr><th scope="row">Define what an actionable signal is</th><td data-label="Questions">What separates a problem, a new need and recognition?</td><td data-label="Source">Workshop with stakeholders</td><td data-label="Technique">Co-creating the taxonomy</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> focusing the research on the process, not the questionnaire. Summarized reconstruction; interview counts and internal area names are not published.</figcaption>
</figure>
</section>

<section id="synthesis" markdown="1">
## From observations to patterns

<figure class="artifact" aria-labelledby="e2-t">
{% include artifact-head.html id="e2" kind="synthetic" title="Affinity mapping: from loose notes to patterns" question="What did observations from different teams have in common?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Affinity mapping">
<ol class="seq__steps">
<li class="seq__step" data-title="Loose observations">
<h4 class="seq__title"><span class="n">1</span> Loose observations</h4>
<p class="seq__text">Each note is an interview observation, written as a fact rather than an opinion.</p>
<ul class="notes-loose">
<li>Feedback comes up in the monthly meeting, if the client mentions it</li>
<li>Each lead writes comments down in a different place</li>
<li>A complaint was solved, but nobody told the client</li>
<li>A new need stayed in a chat and never reached Sales</li>
<li>It's unclear who decides whether something is urgent</li>
<li>Recognition for the team isn't recorded</li>
<li>Renewal learns about problems late</li>
<li>People ask "how are we doing?" with no common scale</li>
</ul>
</li>
<li class="seq__step" data-title="Clusters">
<h4 class="seq__title"><span class="n">2</span> Clusters</h4>
<p class="seq__text">Notes are grouped by what they reveal about the process, not by the area that mentioned them.</p>
<div class="board">
<div class="cluster cluster--1"><h4>Informal capture</h4><ul><li>Feedback comes up in the monthly meeting, if the client mentions it</li><li>People ask "how are we doing?" with no common scale</li></ul></div>
<div class="cluster cluster--2"><h4>Scattered records</h4><ul><li>Each lead writes comments down in a different place</li><li>Recognition for the team isn't recorded</li></ul></div>
<div class="cluster cluster--3"><h4>No one closes the loop</h4><ul><li>A complaint was solved, but nobody told the client</li><li>It's unclear who decides whether something is urgent</li></ul></div>
<div class="cluster cluster--4"><h4>Signals that don't arrive</h4><ul><li>A new need stayed in a chat and never reached Sales</li><li>Renewal learns about problems late</li></ul></div>
</div>
</li>
<li class="seq__step" data-title="Patterns and implications">
<h4 class="seq__title"><span class="n">3</span> Patterns and design implications</h4>
<p class="seq__text">Each cluster becomes a component the system must have.</p>
<div class="board">
<div class="cluster cluster--1"><h4>Informal capture</h4><p class="insight">→ Defined measurement moments and a comparable scale</p></div>
<div class="cluster cluster--2"><h4>Scattered records</h4><p class="insight">→ A shared record with common categories</p></div>
<div class="cluster cluster--3"><h4>No one closes the loop</h4><p class="insight">→ Routing rules, owners and close-the-loop</p></div>
<div class="cluster cluster--4"><h4>Signals that don't arrive</h4><p class="insight">→ Specific routes for sales opportunities and recurring issues</p></div>
</div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> showing that the problem was in how feedback was managed, and justifying the reframe to Operations. Synthetic data: the notes are representative examples written for this portfolio, not verbatims.</figcaption>
</figure>
</section>

<section id="blueprint" markdown="1">
## AS-IS and TO-BE blueprint

The blueprint made visible what happened behind the client relationship. The sequence compares the current state with the proposed design, using the same stages and layers.

<figure class="artifact artifact--bleed" aria-labelledby="e3-t">
{% include artifact-head.html id="e3" kind="reconstruction" title="Service blueprint of the client relationship" question="Where is feedback lost today, and what has to happen for it to be managed?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="AS-IS and TO-BE blueprint">
<ol class="seq__steps">
<li class="seq__step" data-title="AS-IS: current process">
<h4 class="seq__title"><span class="n">1</span> AS-IS · current process</h4>
<div class="table-scroll" role="region" aria-label="AS-IS blueprint" tabindex="0">
<table class="blueprint matrix--stack matrix">
<thead><tr><th scope="col">Layer</th><th scope="col">Service kickoff</th><th scope="col">Follow-up</th><th scope="col">Deliveries and milestones</th><th scope="col">Renewal</th></tr></thead>
<tbody>
<tr><th scope="row">Client</th><td data-label="Kickoff">Shares expectations</td><td data-label="Follow-up">Comments in meetings</td><td data-label="Deliveries">Evaluates the deliverable</td><td data-label="Renewal">Decides on continuity</td></tr>
<tr class="line-of-visibility"><th scope="row">Team (frontstage)</th><td data-label="Kickoff">Initial agreement</td><td data-label="Follow-up">Informal conversation<span class="pain">No common scale</span></td><td data-label="Deliveries">Presents results</td><td data-label="Renewal">Account review<span class="pain">Learns late</span></td></tr>
<tr><th scope="row">Backstage</th><td data-label="Kickoff">Expectations not recorded</td><td data-label="Follow-up">Scattered notes<span class="pain">Scattered records</span></td><td data-label="Deliveries">No feedback capture</td><td data-label="Renewal">Inconsistent escalation<span class="pain">No owner</span></td></tr>
<tr><th scope="row">Support</th><td data-label="Kickoff">—</td><td data-label="Follow-up">—</td><td data-label="Deliveries">—</td><td data-label="Renewal">—</td></tr>
</tbody>
</table>
</div>
</li>
<li class="seq__step" data-title="TO-BE: proposed system">
<h4 class="seq__title"><span class="n">2</span> TO-BE · proposed system</h4>
<div class="table-scroll" role="region" aria-label="TO-BE blueprint" tabindex="0">
<table class="blueprint matrix--stack matrix">
<thead><tr><th scope="col">Layer</th><th scope="col">Service kickoff</th><th scope="col">Follow-up</th><th scope="col">Deliveries and milestones</th><th scope="col">Renewal</th></tr></thead>
<tbody>
<tr><th scope="row">Client</th><td data-label="Kickoff">Shares expectations</td><td data-label="Follow-up">Answers periodic measurement</td><td data-label="Deliveries">Answers operational listening</td><td data-label="Renewal">Hears back about actions<span class="gain">Close-the-loop</span></td></tr>
<tr class="line-of-visibility"><th scope="row">Team (frontstage)</th><td data-label="Kickoff">Records expectations<span class="gain">Baseline</span></td><td data-label="Follow-up">Talks with comparable data</td><td data-label="Deliveries">Reviews responses with the client</td><td data-label="Renewal">Review with history</td></tr>
<tr><th scope="row">Backstage</th><td data-label="Kickoff">Entry in shared record</td><td data-label="Follow-up">Classification by taxonomy<span class="gain">Shared criteria</span></td><td data-label="Deliveries">Rule-based routing<span class="gain">Owner assigned</span></td><td data-label="Renewal">Portfolio health</td></tr>
<tr><th scope="row">Support (systems)</th><td data-label="Kickoff">Invitation trigger</td><td data-label="Follow-up">Reminders</td><td data-label="Deliveries">Task in project tool</td><td data-label="Renewal">Record in CRM</td></tr>
</tbody>
</table>
</div>
</li>
</ol>
</div>
<p class="bp-legend"><span><span aria-hidden="true" style="font-weight:700">▲</span> Pain point (AS-IS)</span><span><span aria-hidden="true" style="font-weight:700">●</span> Design improvement (TO-BE)</span><span>Dashed line: line of visibility</span></p>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> helping Operations see the problem as a process and agree on the TO-BE as the design goal. Blueprint reconstruction with summarized content: stages and layers follow the original; the text doesn't reproduce the internal document. The AS-IS was diagnosis carried out; the TO-BE is a design proposal.</figcaption>
</figure>
</section>

<section id="architecture" markdown="1">
## Listening architecture

The central design decision was to **separate two kinds of listening** that answer different questions, and connect them in a shared record.

<figure class="artifact" aria-labelledby="e4-t">
{% include artifact-head.html id="e4" kind="reconstruction" title="Periodic and operational listening: moments and triggers" question="When to ask, whom, and for what purpose?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Listening moments" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Type</th><th scope="col">Question it answers</th><th scope="col">Trigger</th><th scope="col">Eligibility</th><th scope="col">Use</th></tr></thead>
<tbody>
<tr><th scope="row">Periodic listening</th><td data-label="Answers">How is satisfaction across the portfolio evolving?</td><td data-label="Trigger">Calendar (cadence set in the pilot)</td><td data-label="Eligibility">Active accounts with a minimum tenure</td><td data-label="Use">CSAT comparable over time</td></tr>
<tr><th scope="row">Operational listening · kickoff</th><td data-label="Answers">Were expectations clear?</td><td data-label="Trigger">Start of a project or service</td><td data-label="Eligibility">New project</td><td data-label="Use">Baseline of expectations</td></tr>
<tr><th scope="row">Operational listening · milestone</th><td data-label="Answers">Did the deliverable meet expectations?</td><td data-label="Trigger">Agreed delivery or milestone</td><td data-label="Eligibility">Milestone with a deliverable</td><td data-label="Use">Early problem detection</td></tr>
<tr><th scope="row">Operational listening · close</th><td data-label="Answers">What worked and what to improve?</td><td data-label="Trigger">End of project</td><td data-label="Eligibility">Finished project</td><td data-label="Use">Learnings and opportunities</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> avoiding over-surveying and giving each question a defined use. Reconstruction: the structure follows the design decision; cadences and thresholds are to be validated in the pilot.</figcaption>
</figure>
</section>

<section id="instruments" markdown="1">
## Instruments

The survey had to serve two client audiences who judge different things: the person who decides on the contract, and the person who works with the team day to day. The answer was **a shared structure with one question that changes by role**.

<figure class="artifact" aria-labelledby="e5-t">
{% include artifact-head.html id="e5" kind="reconstruction" title="CSAT survey by role" question="How do we compare across accounts and still hear profiles who value different things?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Survey structure" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">#</th><th scope="col">Decision-maker</th><th scope="col">Operational contact</th><th scope="col">Response</th></tr></thead>
<tbody>
<tr><th scope="row">Q1</th><td data-label="Decision-maker">Overall satisfaction with the service in the period</td><td data-label="Contact">Same</td><td data-label="Response">1 to 5 scale</td></tr>
<tr><th scope="row">Q2</th><td data-label="Decision-maker">Aspects that most influenced the rating</td><td data-label="Contact">Same</td><td data-label="Response">Required · format under A/B test</td></tr>
<tr><th scope="row">Q3</th><td data-label="Decision-maker">Satisfaction with the results achieved</td><td data-label="Contact">Satisfaction with the team's technical knowledge</td><td data-label="Response">1 to 5 scale</td></tr>
<tr><th scope="row">Q4</th><td data-label="Decision-maker">Satisfaction with follow-up by the person responsible for the account</td><td data-label="Contact">Same</td><td data-label="Response">1 to 5 scale</td></tr>
<tr><th scope="row">Q5</th><td data-label="Decision-maker">Anything else about the rating</td><td data-label="Contact">Same</td><td data-label="Response">Optional · free text</td></tr>
</tbody>
</table>
</div>
<div class="compare" style="margin-top:1rem">
<div><h4>Design decisions</h4><ul>
<li><strong>A percentage, not an average.</strong> An average hides the client who gave a 1: five answers of 5, 5, 5, 5 and 1 average 4.2.</li>
<li><strong>Q4 without internal acronyms or names.</strong> The client doesn't know the role's acronym, and the question aims to learn what they value in follow-up, not to evaluate a person.</li>
<li><strong>2 to 4 minutes.</strong> In B2B, respondents have little time and are asked several times a year.</li>
</ul></div>
<div class="after"><h4>Three formats for Q2, to be tested</h4><ul>
<li><strong>Multiple choice:</strong> quick and allows "Other", but doesn't show whether an aspect weighed for or against.</li>
<li><strong>Open:</strong> gives nuance, but takes more effort and overlaps with Q5.</li>
<li><strong>Influence grid:</strong> makes each aspect's weight explicit, but forces every row to be answered and reads poorly on mobile.</li>
</ul></div>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> agreeing on a short, comparable instrument that also distinguishes what each role values. Reconstruction: questions are paraphrased and internal names are omitted.</figcaption>
</figure>

<figure class="artifact" aria-labelledby="e5b-t">
{% include artifact-head.html id="e5b" kind="reconstruction" title="Why each rule was set this way" question="What evidence supports each measurement decision?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Decisions and rationale" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Decision</th><th scope="col">Rationale</th><th scope="col">Source</th></tr></thead>
<tbody>
<tr><th scope="row">The invitation is signed by the person who runs the account</th><td data-label="Rationale">A known sender increases response</td><td data-label="Source">Secondary research on response motivation</td></tr>
<tr><th scope="row">Advance notice to the client</th><td data-label="Rationale">The client expects the survey and knows who's asking and why</td><td data-label="Source">Secondary research</td></tr>
<tr><th scope="row">One reminder, no incentives</th><td data-label="Rationale">A second reminder adds little; with executives, incentives don't improve response</td><td data-label="Source">Secondary research</td></tr>
<tr><th scope="row">Quick contact after a low score</th><td data-label="Rationale">Few customers believe their feedback is used: closing the loop is what makes it credible</td><td data-label="Source">Public industry reports</td></tr>
<tr><th scope="row">Measure account coverage, not just responses</th><td data-label="Rationale">More responses doesn't mean hearing more clients</td><td data-label="Source">Methodological criterion</td></tr>
<tr><th scope="row">Ask directly</th><td data-label="Rationale">Absence of complaints or renewal were being read as satisfaction</td><td data-label="Source">Own diagnosis (phase 1)</td></tr>
<tr><th scope="row">Don't tie CSAT to performance reviews</th><td data-label="Rationale">It rewards picking satisfied contacts and not recording negatives, and biases the measurement</td><td data-label="Source">Methodological criterion</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> answering every "why this way?" from stakeholders with a rationale. Reconstruction of the decisions annex; third-party figures are omitted.</figcaption>
</figure>
</section>

<section id="management" markdown="1">
## Taxonomy, routing and closing the loop

The taxonomy lets every signal be read with the same criteria. Routing rules define who acts and when each one counts as closed. Pick a signal type to see its path.

<figure class="artifact" aria-labelledby="e6-t">
{% include artifact-head.html id="e6" kind="reconstruction" title="Feedback routing simulator" question="What happens to each type of signal from arrival to close?" %}
<div class="artifact__body">
<form class="router" data-router onsubmit="return false">
<fieldset class="js-only">
<legend>Signal type</legend>
<div class="router__opts">
<label><input type="radio" name="signal" value="critico" checked> Critical problem</label>
<label><input type="radio" name="signal" value="necesidad"> New need</label>
<label><input type="radio" name="signal" value="reconocimiento"> Recognition</label>
<label><input type="radio" name="signal" value="recurrente"> Recurring issue</label>
</div>
</fieldset>
<div class="router__out js-only" data-router-out aria-live="polite" hidden></div>
<template data-for="critico"><strong>Critical problem</strong><ol><li>Logged as high urgency; Operations and the account lead are notified.</li><li>The owner contacts the client and defines a plan.</li><li>Closed when the client confirms the fix and hears back.</li></ol></template>
<template data-for="necesidad"><strong>New need</strong><ol><li>Logged as an opportunity and routed to Sales.</li><li>Sales assesses it with the account lead.</li><li>Closed when a response is recorded: proposal, discard or postpone.</li></ol></template>
<template data-for="reconocimiento"><strong>Recognition</strong><ol><li>Logged and shared with the service team.</li><li>The practice behind it is identified.</li><li>Closed when the practice is documented.</li></ol></template>
<template data-for="recurrente"><strong>Recurring issue</strong><ol><li>The taxonomy detects the same issue across several accounts.</li><li>It's routed to the improvement team at the periodic review.</li><li>Closed when a process decision is recorded.</li></ol></template>
<div class="table-scroll" role="region" aria-label="Routing rules" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Signal</th><th scope="col">Route</th><th scope="col">Owner</th><th scope="col">Close criterion</th></tr></thead>
<tbody>
<tr data-signal="critico"><th scope="row">Critical problem</th><td data-label="Route">Immediate escalation</td><td data-label="Owner">Operations + account lead</td><td data-label="Close">Fix confirmed and client informed</td></tr>
<tr data-signal="necesidad"><th scope="row">New need</th><td data-label="Route">Sales opportunity</td><td data-label="Owner">Sales</td><td data-label="Close">Response recorded</td></tr>
<tr data-signal="reconocimiento"><th scope="row">Recognition</th><td data-label="Route">Internal learning</td><td data-label="Owner">Service team</td><td data-label="Close">Good practice documented</td></tr>
<tr data-signal="recurrente"><th scope="row">Recurring issue</th><td data-label="Route">Process improvement</td><td data-label="Owner">Improvement team</td><td data-label="Close">Decision recorded</td></tr>
</tbody>
</table>
</div>
</form>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> agreeing in a workshop on who owns each signal and what "closed" means, including spotting sales opportunities. Reconstruction of the rules matrix; area names are generalized. In the MVP, a score of 1 or 2 or a negative comment creates a case assigned on the spot, with client contact within 48 business hours; if the same problem shows up in three or more accounts, it moves to the improvement actions board.</figcaption>
</figure>
</section>

<section id="automation" markdown="1">
## Automation and dashboards

So the system wouldn't depend on people's memory, I specified an automated workflow on the tools the organization already used: forms, spreadsheets, the project management tool and the CRM, connected by a single script. Five criteria shaped the design:

1. **Data is entered once, in one place.** Each piece of data has one source of truth and one owner.
2. **Dates trigger tasks.** Measurements, follow-ups and closes are calculated from the service dates.
3. **Each alert reaches whoever has to act**, with a due date, the right link and suggested text.
4. **Manual work stays where it adds judgment:** talking with the client, deciding a routing, telling them what was done.
5. **No new paid tools**, so adoption doesn't depend on a purchase.

<figure class="artifact" aria-labelledby="e7-t">
{% include artifact-head.html id="e7" kind="concept" title="Automation workflow (designed, not implemented)" question="Which steps can the system run, and which need a person?" %}
<div class="artifact__body">
<ol class="pipeline" aria-label="Workflow">
<li><strong>Trigger</strong>A milestone or the calendar creates the invitation</li>
<li><strong>Response</strong>Logged in the shared record</li>
<li><strong>Classification</strong>Self-classification and taxonomy</li>
<li><strong>Routing</strong>A task with an owner is created</li>
<li><strong>Follow-up</strong>Reminder if nothing moves</li>
<li><strong>Close</strong>A person confirms and tells the client</li>
</ol>
<div class="compare" style="margin-top:1rem">
<div><h4>Automatic</h4><ul><li>Sending invitations and reminders</li><li>Logging and initial classification</li><li>Creating tasks and alerts</li><li>Updating the CRM record</li></ul></div>
<div class="after"><h4>Needs a person</h4><ul><li>Reviewing the classification of ambiguous cases</li><li>Contacting the client about a problem</li><li>Deciding the sales response</li><li>Confirming the close and informing the client</li></ul></div>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> estimating what could be automated in the MVP and where human judgment would not be delegated. Conceptual prototype: it's a design specification, not an automation in production.</figcaption>
</figure>

<figure class="artifact" aria-labelledby="e8-t">
{% include artifact-head.html id="e8" kind="concept" title="Conceptual dashboard architecture" question="What does each audience need to see to decide?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Dashboard architecture" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">View</th><th scope="col">Decision it supports</th><th scope="col">Metrics</th><th scope="col">Definition</th></tr></thead>
<tbody>
<tr><th scope="row">Leadership</th><td data-label="Decision">Portfolio health and priorities</td><td data-label="Metrics">CSAT, coverage, main themes</td><td data-label="Definition">CSAT: favorable responses / total responses</td></tr>
<tr><th scope="row">Operations</th><td data-label="Decision">Which cases to handle first</td><td data-label="Metrics">Open and closed cases, age</td><td data-label="Definition">Coverage: accounts with a response / eligible accounts</td></tr>
<tr><th scope="row">Sales</th><td data-label="Decision">Which opportunities to pursue</td><td data-label="Metrics">New needs and their status</td><td data-label="Definition">Response rate: responses / invitations</td></tr>
<tr><th scope="row">Service teams</th><td data-label="Decision">What to improve in the service</td><td data-label="Metrics">Themes by category, recognition</td><td data-label="Definition">Recurring issue: same category across several accounts</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> defining metrics before building dashboards, so every number has a decision attached. Conceptual prototype with no real data.</figcaption>
</figure>
</section>

<section id="implementation" markdown="1">
## MVP, dry run, pilot and roadmap

<figure class="artifact" aria-labelledby="e9-t">
{% include artifact-head.html id="e9" kind="reconstruction" title="Implementation roadmap and status of each component" question="What's done, what's designed and what still needs validation?" %}
<div class="artifact__body">
<ol class="phases" style="--n:6">
<li class="done"><strong>Diagnosis</strong>Interviews, affinity mapping, AS-IS blueprint<span class="ph-state">Done</span></li>
<li class="done"><strong>System design</strong>TO-BE, architecture, instruments, taxonomy and rules<span class="ph-state">Done</span></li>
<li class="done"><strong>MVP defined</strong>Minimum scope, automation and views<span class="ph-state">Specified</span></li>
<li class="next"><strong>Internal dry run</strong>Internal staff and a small set of clients respond; alerts and training are tested<span class="ph-state">Planned</span></li>
<li class="next"><strong>Pilot</strong>Baseline measurement in 8 to 12 accounts, at least 2 per service type<span class="ph-state">Pending</span></li>
<li><strong>Scaled phase</strong>Feedback forms at kickoff, follow-up and close, milestone measurements and rollout to the portfolio<span class="ph-state">Pending</span></li>
</ol>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> agreeing that validation would cover the whole process, not just sending the survey: the dry run tests routing, owners and closing before involving clients.</figcaption>
</figure>
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="observed" %}<p>Diagnosis: feedback existed, but had no shared record, classification criteria or owner for closing it.</p></li>
<li>{% include status.html type="decision" %}<p>Reframe accepted: the project moved from "implementing a survey" to designing a listening system with periodic and operational listening.</p></li>
<li>{% include status.html type="delivered" %}<p>AS-IS and TO-BE blueprints, instruments, taxonomy, routing and ownership matrix, automation and views specification, and dry run and pilot plan.</p></li>
<li>{% include status.html type="expected" %}<p>Detect problems before renewal, close the loop with clients and channel sales opportunities.</p></li>
<li>{% include status.html type="pending" %}<p>Dry run and pilot. Satisfaction, coverage, closing times and effects on retention have not been measured yet.</p></li>
</ul>
</section>

<section id="reflection" markdown="1">
## Limitations and reflection

The system is designed but not yet tested in operation. The main risk lies in **adoption of the process**: that owners close cases and that listening isn't felt as extra work. That's why the plan starts with a dry run and a small MVP.

What I value most in this case is the reframe: the question "which survey do we send?" hid a more useful one, "what do we do with what the client tells us?".
</section>
