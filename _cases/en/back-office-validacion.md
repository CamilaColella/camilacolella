---
lang: en
ref: back-office-validacion
order: 12
featured: false
permalink: /en/cases/validation-back-office/
short_title: "Internal validation tools"
title: "Designing internal tools from an understanding of operational work"
description: "Interaction and process design case at a fintech. I contributed to designing a back office for reviewers and the manual review flows, states and exceptions, together with IT and Product."
dek: "Before specializing in UX Research, I worked in the operations of digital financial products. When a sign-up application requires manual review, people’s experience depends as much on the interfaces they use as on the tools and procedures internal teams work with. I took part in developing processes and tools to organize that work."
card: "Contribution to the design of a back office for manual review of onboarding applications, bringing knowledge of operational work into the definition of internal processes and tools."
capabilities: [service-cx]
context: "Fintech · work with Operations, Technology and Product"
tags: [Internal Tools, Process Design, Fintech, Operations, Product Collaboration]
period: "2022"
role: Onboarding Analyst · collaborative design with IT and Product
methods:
  - { icon: map, label: "Operational process mapping" }
  - { icon: flow, label: "User flows, states and transitions" }
  - { icon: exception, label: "Exception cases" }
status_type: delivered
status_label: Contribution to the back office and flows
summary:
  problem: Applications that needed manual review required a clear process and a tool that let reviewers decide, request information and keep a record.
  decision: How to organize an application's journey, states and exceptions so the team could review it without losing traceability.
  contribution: I took part in designing and building the back office for reviewers and in designing and planning manual review flows, with IT, Product and Support.
  method: Operational process mapping, user flows, definition of states and transitions, and exception cases. My earlier experience as an onboarding agent gave me first-hand knowledge of the task.
  outcome: "Internal tool and manual review flows designed together with Technology and Product."
arc:
  start: "Sign-up applications that needed manual review, without a clear process or tool."
  question: "How should an application’s path, states and exceptions be organized so it can be reviewed without losing traceability?"
  deliverable: "Contribution to the design of the reviewers’ back office and the manual review flows."
  recommendation: "Define explicit states, with a trigger and an owner for each transition, and handle exceptions within the main flow."
  rec_label: "Design principle"
contribution:
  mine:
    - "I brought knowledge of the task from my experience as an onboarding agent."
    - "I took part in designing and building the back office for reviewers."
    - "I took part in designing and planning the manual review flows, their states and their exceptions."
  team:
    - "The tool was designed and built together with IT, Product and Support."
deliverables:
  - "Manual review flow"
  - "Application states and transitions"
  - "Exception handling"
  - "Back office for reviewers, built with IT and Product"
recommendations:
  - "Define explicit states so no application is left unresolved."
  - "Give each transition a trigger and an owner."
  - "Handle exceptions within the main flow."
  - "Show in the tool the information needed to decide, and record the decision without extra steps."
recs_title: "Design principles"
toc:
  - { id: context, label: "Context and challenge" }
  - { id: role, label: "My contribution" }
  - { id: flow, label: "Manual review flow" }
  - { id: states, label: "States and transitions" }
  - { id: exceptions, label: "Alternative cases" }
  - { id: interface, label: "Architecture and interface" }
  - { id: perspective, label: "What operational experience brought" }
  - { id: delivery, label: "Deliverables and design principles" }
  - { id: results, label: "Outcome and status" }
  - { id: reflection, label: "Professional reflection" }
related: [onboarding-fintech, sistema-escucha-b2b, research-ops]
og_image: /assets/og/en/back-office-validacion.png
---
<section id="context" markdown="1">
## Context and challenge

Before specializing in UX Research, I worked in the operations of digital financial products. This experience gave me a close view of the processes behind bringing in new users, especially the tasks related to reviewing applications and verifying information.

When certain applications require manual review, people’s experience depends as much on the interfaces they use as on the tools and procedures internal teams work with. In this context, I took part in developing processes and tools to organize those tasks.

</section>

<section id="role" markdown="1">
## My contribution

Drawing on my onboarding experience, I worked with the Technology and Product teams on building a back office to manage verification requests. My knowledge of the operation let me contribute information about the reviewers’ needs, the situations they had to resolve and the specifics of manual review. I also helped define the workflows for those tasks.

{% include contribution.html %}

<h3>Scope</h3>
<ul><li>It was a three-month role, in 2022, at the start of my career. It is not a formal UX research project or one led from a senior position.</li><li>The flows and wireframes on this page are illustrative reconstructions with fictitious data: they do not reproduce internal validation rules, controls or original screens.</li></ul>

</section>

<section id="flow" markdown="1">
## Manual review flow

<figure class="artifact" aria-labelledby="b1-t">
{% include artifact-head.html id="b1" kind="reconstruction" title="User flow of an application under manual review" question="What path does an application follow from entering the queue to being resolved?" %}
<div class="artifact__body">
<ol class="flow-steps">
<li><strong>Entry</strong>Automatic verification isn't enough and the application enters the queue.</li>
<li><strong>Assignment</strong>A team member picks up the application.</li>
<li><strong>Review</strong>They compare documents and declared data.</li>
<li class="is-decision"><strong>Decision</strong>Approve, flag (request information) or reject.</li>
<li><strong>Record</strong>The state, the reason and who decided are logged.</li>
</ol>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> agreeing with IT and Product on a single path and on where each decision had to be recorded. Conceptual reconstruction: the stages don't reproduce the system's real rules.</figcaption>
</figure>
</section>

<section id="states" markdown="1">
## States and transitions

Explicit states keep an application from ending up in limbo. Each transition has a trigger and an owner.

<figure class="artifact" aria-labelledby="b2-t">
{% include artifact-head.html id="b2" kind="illustrative" title="State diagram of an application" question="What states can an application be in, and what makes it change?" %}
<div class="artifact__body">
<svg viewBox="0 0 760 250" role="img" aria-labelledby="b2-svg-t b2-svg-d" style="max-width:760px;margin-inline:auto;background:#fff;border-radius:8px">
<title id="b2-svg-t">State diagram</title>
<desc id="b2-svg-d">Pending moves to In review when assigned. In review can move to Approved, Flagged or Rejected. Flagged returns to In review when the person resubmits the information.</desc>
<defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3a4250"/></marker></defs>
<g font-family="Hanken Grotesk, system-ui, sans-serif" font-size="14" fill="#12151a">
<rect x="20" y="100" width="130" height="48" rx="24" fill="#fff0d9" stroke="#874600" stroke-width="2"/><text x="85" y="129" text-anchor="middle" font-weight="700">Pending</text>
<rect x="250" y="100" width="150" height="48" rx="24" fill="#ecebf9" stroke="#4a3aa8" stroke-width="2"/><text x="325" y="129" text-anchor="middle" font-weight="700">In review</text>
<rect x="560" y="20" width="160" height="48" rx="24" fill="#e1eef7" stroke="#0b4f7a" stroke-width="2"/><text x="640" y="49" text-anchor="middle" font-weight="700">Approved</text>
<rect x="560" y="100" width="160" height="48" rx="24" fill="#f8e8f1" stroke="#7a2f5e" stroke-width="2"/><text x="640" y="129" text-anchor="middle" font-weight="700">Flagged</text>
<rect x="560" y="180" width="160" height="48" rx="24" fill="#eceef2" stroke="#3a4250" stroke-width="2"/><text x="640" y="209" text-anchor="middle" font-weight="700">Rejected</text>
<path d="M150 124H246" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="198" y="114" text-anchor="middle" font-size="12">assign</text>
<path d="M400 112L556 50" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="470" y="66" text-anchor="middle" font-size="12">criteria met</text>
<path d="M400 124H556" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="478" y="117" text-anchor="middle" font-size="12">info missing</text>
<path d="M400 136L556 198" stroke="#3a4250" stroke-width="2" fill="none" marker-end="url(#ar)"/><text x="468" y="190" text-anchor="middle" font-size="12">not eligible</text>
<path d="M640 148C640 168 520 168 330 152" stroke="#3a4250" stroke-width="2" fill="none" stroke-dasharray="5 4" marker-end="url(#ar)"/><text x="520" y="174" text-anchor="middle" font-size="12">resubmit</text>
</g>
</svg>
<div class="table-scroll" role="region" aria-label="Transitions table" tabindex="0" style="margin-top:1rem">
<table class="matrix matrix--stack">
<caption>Transitions and owners</caption>
<thead><tr><th scope="col">From</th><th scope="col">To</th><th scope="col">Trigger</th><th scope="col">What the user sees</th></tr></thead>
<tbody>
<tr><th scope="row">Pending</th><td data-label="To">In review</td><td data-label="Trigger">A reviewer picks up the case</td><td data-label="Sees">Application under review</td></tr>
<tr><th scope="row">In review</th><td data-label="To">Approved</td><td data-label="Trigger">Criteria are met</td><td data-label="Sees">Account enabled</td></tr>
<tr><th scope="row">In review</th><td data-label="To">Flagged</td><td data-label="Trigger">Information is missing or doesn't match</td><td data-label="Sees">A specific request of what to resend</td></tr>
<tr><th scope="row">Flagged</th><td data-label="To">In review</td><td data-label="Trigger">The person resubmits</td><td data-label="Sees">Application under review</td></tr>
<tr><th scope="row">In review</th><td data-label="To">Rejected</td><td data-label="Trigger">Criteria not met</td><td data-label="Sees">Reason and contact channel</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> making each application's state unambiguous, both for the team and for communication with the person. Illustrative example of a state model; names don't reproduce those of the original system.</figcaption>
</figure>
</section>

<section id="exceptions" markdown="1">
## Alternative cases and exceptions

In manual review, exceptions are the most common case, so we worked them into the main flow.

<figure class="artifact" aria-labelledby="b3-t">
{% include artifact-head.html id="b3" kind="illustrative" title="Exceptions matrix" question="What does the team do when an application doesn't fit the expected flow?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Exceptions matrix" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Situation</th><th scope="col">Back-office action</th><th scope="col">Message to the person</th><th scope="col">Who is involved</th></tr></thead>
<tbody>
<tr><th scope="row">Unreadable document</th><td data-label="Action">Flag with a predefined reason</td><td data-label="Message">Which photo to resend and how to take it</td><td data-label="Who">Reviewer</td></tr>
<tr><th scope="row">Data that doesn't match</th><td data-label="Action">Flag and record the conflicting field</td><td data-label="Message">Which detail to check</td><td data-label="Who">Reviewer</td></tr>
<tr><th scope="row">The person asks through another channel</th><td data-label="Action">Check history and state</td><td data-label="Message">State and next step</td><td data-label="Who">Support with read access</td></tr>
<tr><th scope="row">Case beyond the criteria</th><td data-label="Action">Escalate with a note</td><td data-label="Message">Application under review</td><td data-label="Who">Team lead</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> reducing dependence on individual judgment and aligning what the back office records with what Support can answer. Illustrative example: the situations are representative, not an inventory of the real process.</figcaption>
</figure>
</section>

<section id="interface" markdown="1">
## Architecture and interface

The tool had to fit the task: find the next case, have the information needed to decide in view, and record the decision without extra steps.

<figure class="artifact" aria-labelledby="b4-t">
{% include artifact-head.html id="b4" kind="illustrative" title="From list to decision: three back-office screens" question="What does a reviewer need to see at each moment of the review?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Back-office screens">
<ol class="seq__steps">
<li class="seq__step" data-title="Application queue">
<h4 class="seq__title"><span class="n">1</span> Application queue</h4>
<p class="seq__text">Prioritizes by age and state; state is read as text, not only as color.</p>
<div class="wf wf--desktop"><div class="wf__bar"><span>Back office · Queue</span><span>Fictitious data</span></div>
<table class="wf-table"><thead><tr><th scope="col">Application</th><th scope="col">Received</th><th scope="col">State</th><th scope="col">Action</th></tr></thead><tbody>
<tr><td>Case A-102</td><td>3 h ago</td><td><span class="pill pill--pend">Pending</span></td><td>Pick up</td></tr>
<tr><td>Case A-097</td><td>5 h ago</td><td><span class="pill pill--obs">Flagged · resubmitted</span></td><td>Review</td></tr>
<tr><td>Case A-091</td><td>1 day ago</td><td><span class="pill pill--rev">In review</span></td><td>Continue</td></tr>
</tbody></table></div>
</li>
<li class="seq__step" data-title="Case detail">
<h4 class="seq__title"><span class="n">2</span> Case detail</h4>
<p class="seq__text">Documents and declared data side by side, to compare without switching screens.</p>
<div class="wf wf--desktop"><div class="wf__bar"><span>Case A-102 · In review</span><span>Fictitious data</span></div>
<div class="compare"><div><h4>Documents</h4><div class="wf__block">ID front</div><div class="wf__block" style="margin-top:.5rem">ID back</div></div><div class="after"><h4>Declared data</h4><ul><li>Name: Sample Person</li><li>ID: 00.000.000</li><li>Date of birth: 01/01/1990</li></ul></div></div></div>
</li>
<li class="seq__step" data-title="Record the decision">
<h4 class="seq__title"><span class="n">3</span> Record the decision</h4>
<p class="seq__text">The three possible outcomes are always visible; flagging requires choosing a reason, which feeds the message to the person.</p>
<div class="wf wf--desktop"><div class="wf__bar"><span>Decision</span><span>Fictitious data</span></div>
<div class="btn-row"><span class="wf__btn" style="margin:0">Approve</span><span class="wf__btn wf__btn--2">Flag</span><span class="wf__btn wf__btn--2">Reject</span></div>
<div class="wf__block"><strong>Reason for flagging:</strong> Unreadable document ▾</div><p class="wf__note">The reason is kept in the history and sets the text the person receives</p></div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> illustrating the interaction decisions behind the process: visible prioritization, comparison without context switching and a mandatory reason. Illustrative reconstruction with fictitious data; not a screenshot of the original system.</figcaption>
</figure>
</section>

<section id="perspective" markdown="1">
## What operational experience brought

Operational experience showed that the needs of the people working inside an organization are also part of a product’s experience. Internal tools, the allocation of responsibilities and how processes are organized can affect the quality of service end users receive.

It was the starting point of an interest in product design and in the processes that keep products running.
</section>

<section id="delivery" markdown="1">
## Deliverables and design principles

{% include delivery.html %}
</section>

<section id="results" markdown="1">
## Outcome and scope

An internal tool was developed and manual review flows were designed together with the teams responsible for implementing them. The experience was a first approach to process design based on direct knowledge of operational needs.

<ul class="outcomes">
<li>{% include status.html type="delivered" %}<p>Contribution to designing and building the back office and to planning manual verification flows, with IT, Product and Support.</p></li>
</ul>
<h3 class="next-steps">What remains to be validated</h3>
<ul>
<li>There are no documented metrics on productivity, review times or errors, so no quantitative results are claimed.</li>
</ul>

</section>

<section id="reflection" markdown="1">
## Professional reflection

Operational experience still shapes the approach to research: beyond what happens in front of the interface, it matters to understand the processes, decisions and tools that make that interaction possible.

Today I would add validation with reviewers using prototypes and a log of time per status to measure where applications pile up.

</section>
