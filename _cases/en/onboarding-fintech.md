---
lang: en
ref: onboarding-fintech
order: 3
featured: true
featured_order: 3
permalink: /en/cases/fintech-onboarding/
short_title: "Onboarding and activation at a fintech"
title: "Fintech onboarding: understanding drop-off to guide activation"
description: "UX Research and Product Analytics case at a fintech. I triangulated funnel data, interviews, usability tests and a market benchmark to explain drop-off during identity verification and define hypotheses and tracking metrics."
dek: "Behavioral data showed at which steps people abandoned a fintech's sign-up, but not why. I designed and led research that combined funnel analysis, interviews and moderated tests, keeping the product's regulatory constraints in view. The findings guided which improvements to prioritize and defined hypotheses and metrics to track how onboarding evolved."
card: "The funnel showed where sign-up broke down, but not why. I combined funnel data, interviews and tests, and the work ended in prioritized improvements with metrics and tracking dashboards."
why: it combines qualitative research, funnel analysis and interface design criteria in a critical, regulated flow.
capabilities: [research, discovery]
context: Fintech · sign-up and activation of new users
role: UX Researcher · I designed and led generative and evaluative research
methods:
  - { icon: funnel, label: "Funnel analysis" }
  - { icon: interview, label: "Interviews" }
  - { icon: test, label: "Moderated think-aloud tests" }
  - { icon: benchmark, label: "Benchmark" }
status_type: decision
status_label: "Improvements prioritized · tracking metrics defined"
summary:
  problem: The sign-up funnel showed drop-offs at key steps, especially identity verification, with no explanation of their causes.
  decision: Which onboarding changes to prioritize and how to measure whether they worked.
  contribution: I designed and led the research, combined quantitative and qualitative data, formulated improvement hypotheses and defined metrics and tracking dashboards.
  method: Funnel analysis to find where sign-up broke down, interviews to understand why, moderated think-aloud tests to observe behavior, and a benchmark to separate regulation from product choices. None of them explained drop-off on its own.
  outcome: The team prioritized improvements in clarity, trust, error recovery and progress, with a measurement framework in Tableau and Looker Studio. The retention result will be published once verified.
toc:
  - { id: context, label: Context and problem }
  - { id: decision, label: The decision at stake }
  - { id: role, label: My role and scope }
  - { id: method, label: Research design }
  - { id: triangulation, label: Triangulation }
  - { id: market, label: Benchmark and experience map }
  - { id: findings, label: Findings }
  - { id: design, label: From findings to design }
  - { id: measurement, label: Hypotheses and measurement }
  - { id: results, label: Results and status }
  - { id: reflection, label: Limitations and reflection }
related: [back-office-validacion, research-ops, app-productores]
og_image: /assets/og/en/onboarding-fintech.png
---
<section id="context" markdown="1">
## Context and problem

Completing sign-up is a precondition for accessing the product. The process includes **identity verification** with regulatory requirements the team couldn't simplify on its own.

The product team had funnel metrics and knew where users dropped, but not why. Without that, it was hard to decide what to change without touching mandatory controls.
</section>

<section id="decision" markdown="1">
## The decision at stake

<p class="pull">Which sign-up friction comes from design and which from regulatory control, and which should be tackled first?</p>

We also needed to know **what could be changed**. For each difficult step, we worked out whether the problem was the requirement, how it was explained, or an interface error.
</section>

<section id="role" markdown="1">
## My role and scope

<div class="role-split">
<div><h3>My contribution</h3><ul><li>I designed and led generative and evaluative research.</li><li>I combined funnel analysis with qualitative findings.</li><li>I formulated improvement hypotheses and criteria for copy, feedback and flow states.</li><li>I defined success metrics and built tracking dashboards in Tableau and Looker Studio.</li><li>I presented findings to stakeholders and facilitated the definition of hypotheses and metrics.</li></ul></div>
<div><h3>With whom</h3><ul><li>Product prioritized the changes.</li><li>Design and engineering implemented the improvements. The wireframes on this page are illustrations, not the final screens.</li></ul></div>
</div>
</section>

<section id="method" markdown="1">
## Research design

Each method covered one part of the problem. First I used the data to find where sign-up broke down, then I talked to people to understand why, and finally I watched how they used the flow.

<figure class="artifact" aria-labelledby="o1-t">
{% include artifact-head.html id="o1" kind="reconstruction" title="Research plan: segments, methods and questions" question="Who did we need to hear from, and with which method, to explain drop-off?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Research plan" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Segment or source</th><th scope="col">Method</th><th scope="col">What we wanted to understand</th><th scope="col">Why this method</th></tr></thead>
<tbody>
<tr><th scope="row">Funnel data</th><td data-label="Method">Funnel analysis by stage</td><td data-label="What">Where drop-offs concentrated.</td><td data-label="Why">Locates the problem with data from the whole population.</td></tr>
<tr><th scope="row">People who completed sign-up</th><td data-label="Method">Semi-structured interviews</td><td data-label="What">Which doubts they overcame and how.</td><td data-label="Why">Shows resolution strategies, not only pain points.</td></tr>
<tr><th scope="row">People who abandoned</th><td data-label="Method">Semi-structured interviews</td><td data-label="What">What happened at the moment they stopped.</td><td data-label="Why">Explains causes the funnel doesn't record.</td></tr>
<tr><th scope="row">Market</th><td data-label="Method">Benchmark of seven local wallet and fintech onboardings</td><td data-label="What">What they ask for, what they show and what they allow before identity is verified.</td><td data-label="Why">Separates what regulation requires from what is a product choice.</td></tr>
<tr><th scope="row">Verification team</th><td data-label="Method">Task observation in the back office</td><td data-label="What">What happens on the other side while the person waits.</td><td data-label="Why">Explains delays the user experiences as silence.</td></tr>
<tr><th scope="row">Public conversation</th><td data-label="Method">Voice of the user on social media and industry reports</td><td data-label="What">Complaints and expectations about sign-up in financial apps.</td><td data-label="Why">Widens the range of experiences beyond the sample.</td></tr>
<tr><th scope="row">Full flow</th><td data-label="Method">Moderated think-aloud tests</td><td data-label="What">How each screen and each error was interpreted.</td><td data-label="Why">Observes understanding in the moment rather than reconstructing it later.</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> comparing people who completed with people who abandoned, not just describing one group's problems. Reconstruction of the plan; participant counts and funnel rates are not published.</figcaption>
</figure>
</section>

<section id="triangulation" markdown="1">
## Triangulation

The study's value was in **crossing sources**. A funnel signal became a finding when interviews and tests explained it consistently.

<figure class="artifact" aria-labelledby="o2-t">
{% include artifact-head.html id="o2" kind="reconstruction" title="Triangulation matrix: from data to hypothesis" question="Which explanation did the data, interviews and observation support together?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Triangulation matrix" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Sign-up stage</th><th scope="col">Funnel signal</th><th scope="col">Interviews</th><th scope="col">Think-aloud tests</th><th scope="col">Hypothesis</th></tr></thead>
<tbody>
<tr><th scope="row">Identity verification</th><td data-label="Funnel">Concentrated drop-off</td><td data-label="Interviews">People didn't understand why certain data was requested or what would happen to it</td><td data-label="Tests">Hesitation before submitting documents</td><td data-label="Hypothesis">Explaining the purpose and use of data increases confidence to continue</td></tr>
<tr><th scope="row">Upload errors</th><td data-label="Funnel">Retries and exits</td><td data-label="Interviews">Messages that didn't say how to fix the problem</td><td data-label="Tests">The same error repeated</td><td data-label="Hypothesis">Actionable errors reduce frustration loops</td></tr>
<tr><th scope="row">Whole journey</th><td data-label="Funnel">Drop-off at middle steps</td><td data-label="Interviews">A feeling that the process never ended</td><td data-label="Tests">Questions about how much was left</td><td data-label="Hypothesis">Showing progress and what's pending reduces perceived effort</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> prioritizing friction with converging evidence and discarding explanations that showed up in only one source. The text summarizes patterns; these are not participant quotes.</figcaption>
</figure>
</section>

<section id="market" markdown="1">
## Benchmark and experience map

The research started from four hypotheses: that unclear information caused drop-off, that the length of the flow and verification delays increased it, that the lack of visible help prevented people from recovering from errors, and that the experience had nothing that set it apart from other wallets. The benchmark and the experience map were used to test them.

<figure class="artifact" aria-labelledby="o2b-t">
{% include artifact-head.html id="o2b" kind="anonymized" title="Onboarding benchmark: what was compared" question="Which market practices could reduce friction without touching mandatory controls?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Benchmark dimensions" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Dimension compared</th><th scope="col">What we saw in the market</th><th scope="col">Implication for the product</th></tr></thead>
<tbody>
<tr><th scope="row">Data requested</th><td data-label="Market">Regulatory requirements are similar; how they're explained differs</td><td data-label="Implication">The room to improve is in the explanation, not in removing steps</td></tr>
<tr><th scope="row">Physical card delivery</th><td data-label="Market">Several apps make it optional or let people postpone it</td><td data-label="Implication">Consider making it non-mandatory at sign-up</td></tr>
<tr><th scope="row">Access before verification</th><td data-label="Market">Some apps enable limited features while people wait</td><td data-label="Implication">Reduce the "locked app" feeling</td></tr>
<tr><th scope="row">Progress indicator</th><td data-label="Market">Steppers with named steps</td><td data-label="Implication">Replace a progress bar that barely moves</td></tr>
<tr><th scope="row">In-context help</th><td data-label="Market">Tooltips, glossaries and tips for the ID photo</td><td data-label="Implication">Explain regulatory concepts and prevent upload errors</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> showing that other market options handled the same requirement with less friction. Anonymized: the apps compared are not named and their screens are not published.</figcaption>
</figure>

<figure class="artifact" aria-labelledby="o2c-t">
{% include artifact-head.html id="o2c" kind="reconstruction" title="Experience map: pain points and opportunities by stage" question="Where did friction pile up, and which change answered each pain point?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Experience map" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Stage</th><th scope="col">Observed pain point</th><th scope="col">Opportunity</th></tr></thead>
<tbody>
<tr><th scope="row">Welcome</th><td data-label="Pain point">The intro carousel moves too fast to read</td><td data-label="Opportunity">A user-controlled, stories-style carousel</td></tr>
<tr><th scope="row">Personal data</th><td data-label="Pain point">The age requirement only appears when asking for the date of birth</td><td data-label="Opportunity">State requirements before starting</td></tr>
<tr><th scope="row">Regulatory data</th><td data-label="Pain point">Concepts such as "politically exposed person" are not understood</td><td data-label="Opportunity">Plain-language tooltips and a glossary</td></tr>
<tr><th scope="row">Form</th><td data-label="Pain point">Several screens in a row with no feedback; the address is asked more than once</td><td data-label="Opportunity">Stepper, autocomplete and no repeated data</td></tr>
<tr><th scope="row">Card</th><td data-label="Pain point">The physical card is mandatory to move forward</td><td data-label="Opportunity">Make it optional or let people postpone it</td></tr>
<tr><th scope="row">ID photo</th><td data-label="Pain point">No tips beforehand and no explanation of errors</td><td data-label="Opportunity">Tips before the photo and errors that say how to fix them</td></tr>
<tr><th scope="row">Waiting for verification</th><td data-label="Pain point">A waiting screen with no status or timeframe</td><td data-label="Opportunity">Visible status and limited app access during verification</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> organizing improvements around two principles that came out of the map: <em>guide people through the process</em> and <em>give them more control and flexibility</em>. Reconstruction of the map; drop-off percentages by stage are internal and not published.</figcaption>
</figure>
</section>

<section id="findings" markdown="1">
## Findings

1. **Identity verification created distrust.** People didn't know why the data was requested or what would happen to it.
2. **Errors weren't actionable.** Messages said something had failed, but not how to fix it, which led to retries and drop-off.
3. **Progress was invisible.** Without an indication of steps and what was pending, sign-up felt longer than it was.

All three were problems of **understanding and trust** in a process with mandatory controls. Since those steps couldn't be removed, the proposal was to explain them better.

<figure class="artifact" aria-labelledby="o2d-t">
{% include artifact-head.html id="o2d" kind="illustrative" title="From signals to findings: how the sources were grouped" question="Which explanation repeated across the funnel, interviews and tests?" %}
<div class="artifact__body">
<div class="fj" data-fj data-label="Grouping onboarding signals">
<div class="fj__canvas">
<section class="fj__group" style="--g:var(--d-1)" aria-label="Identity verification creates distrust"><h4 class="fj__label">Identity verification creates distrust</h4><ul class="fj__notes">
<li class="fj__note"><span class="fj__src">Funnel</span>Drop-offs concentrated in identity verification</li>
<li class="fj__note fj__note--b"><span class="fj__src">Interview</span>People didn't understand why certain data was requested</li>
<li class="fj__note fj__note--c"><span class="fj__src">Test</span>Hesitation before submitting documents</li>
</ul><p class="fj__insight">→ Explain the purpose and use of the data</p></section>
<section class="fj__group" style="--g:var(--d-2)" aria-label="Errors aren't actionable"><h4 class="fj__label">Errors aren't actionable</h4><ul class="fj__notes">
<li class="fj__note"><span class="fj__src">Funnel</span>Retries and exits after an error</li>
<li class="fj__note fj__note--b"><span class="fj__src">Interview</span>Messages that didn't say how to fix the problem</li>
<li class="fj__note fj__note--c"><span class="fj__src">Test</span>The same error repeated several times</li>
</ul><p class="fj__insight">→ Errors with cause, fix and action</p></section>
<section class="fj__group" style="--g:var(--d-3)" aria-label="Progress is invisible"><h4 class="fj__label">Progress is invisible</h4><ul class="fj__notes">
<li class="fj__note"><span class="fj__src">Funnel</span>Drop-off in intermediate steps</li>
<li class="fj__note fj__note--b"><span class="fj__src">Interview</span>A sense that the process never ended</li>
<li class="fj__note fj__note--c"><span class="fj__src">Test</span>Questions about how much was left</li>
</ul><p class="fj__insight">→ Show steps and what's pending</p></section>
</div>
<ul class="fj__legend" aria-hidden="true"><li><i class=""></i>Funnel</li><li><i class="b"></i>Interviews</li><li><i class="c"></i>Tests</li></ul>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> treating as a finding only what repeated across all three sources, and moving straight to a design hypothesis. Illustrative: notes summarize study patterns and are not participant quotes.</figcaption>
</figure>
</section>

<section id="design" markdown="1">
## From findings to design

I translated the findings into design criteria for copy, feedback and flow states. The sequence compares the observed pattern with the proposed design direction.

<figure class="artifact" aria-labelledby="o3-t">
{% include artifact-head.html id="o3" kind="illustrative" title="Sign-up journey: observed pattern and design direction" question="How does each finding translate into an interface decision?" %}
<div class="artifact__body">
<div class="seq" data-seq data-label="Sign-up journey">
<ol class="seq__steps">
<li class="seq__step" data-title="Identity request">
<h4 class="seq__title"><span class="n">1</span> Identity request</h4>
<p class="seq__text">Criterion: explain why the data is needed before asking for it.</p>
<div class="wf-row">
<div class="wf" aria-label="Before: observed pattern"><div class="wf__bar"><span>Before · observed pattern</span><span>Step 2</span></div><h5>Upload a photo of your ID</h5><div class="wf__block">Front and back</div><div class="wf__btn">Continue</div></div>
<div class="wf" aria-label="After: design direction"><div class="wf__bar"><span>After · hypothesis</span><span>Step 2 of 4</span></div><div class="wf__progress"><span class="on"></span><span class="on"></span><span></span><span></span></div><h5>Verify your identity</h5><p>Regulation requires it to protect your account. We only use your data to confirm it's you.</p><div class="wf__block">Front and back of your ID</div><p class="wf__note">Purpose and data use made explicit</p><div class="wf__btn">Continue</div></div>
</div>
</li>
<li class="seq__step" data-title="Upload error">
<h4 class="seq__title"><span class="n">2</span> Upload error</h4>
<p class="seq__text">Criterion: every error says what happened, how to fix it, and offers an action.</p>
<div class="wf-row">
<div class="wf" aria-label="Before: observed pattern"><div class="wf__bar"><span>Before · observed pattern</span><span>Step 2</span></div><div class="wf__alert">An error occurred. Please try again.</div><div class="wf__btn">Retry</div></div>
<div class="wf" aria-label="After: design direction"><div class="wf__bar"><span>After · hypothesis</span><span>Step 2 of 4</span></div><div class="wf__alert"><strong>We couldn't read the photo.</strong> This often happens with glare or low light.</div><ul><li>Place it on a plain background</li><li>Avoid shadows and glare</li><li>Check that the details are readable</li></ul><p class="wf__note">Cause + fix + action</p><div class="wf__btn">Take another photo</div></div>
</div>
</li>
<li class="seq__step" data-title="Review in progress">
<h4 class="seq__title"><span class="n">3</span> Review in progress</h4>
<p class="seq__text">Criterion: show status and what's left, even when the process doesn't depend on the person.</p>
<div class="wf-row">
<div class="wf" aria-label="Before: observed pattern"><div class="wf__bar"><span>Before · observed pattern</span><span></span></div><h5>We're processing your request</h5><p>We'll let you know.</p></div>
<div class="wf" aria-label="After: design direction"><div class="wf__bar"><span>After · hypothesis</span><span>Step 3 of 4</span></div><div class="wf__progress"><span class="on"></span><span class="on"></span><span class="on"></span><span></span></div><h5>We're verifying your details</h5><div class="wf__ok">ID received</div><div class="wf__block">Next: identity confirmation</div><p class="wf__note">Status, what's pending and next step</p><div class="wf__btn wf__btn--2">See status</div></div>
</div>
</li>
</ol>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> giving each finding a concrete, testable translation in the interface. Illustrative wireframes built for this portfolio: they don't reproduce product screens or prove authorship of the final interface.</figcaption>
</figure>
</section>

<section id="measurement" markdown="1">
## Hypotheses and measurement

So the improvements could be evaluated, each hypothesis was tied to a primary metric and a guardrail metric. Dashboards made it possible to track the funnel after each change.

<figure class="artifact" aria-labelledby="o4-t">
{% include artifact-head.html id="o4" kind="reconstruction" title="Hypotheses and metrics matrix" question="How would we know each change worked, without looking at a single metric?" %}
<div class="artifact__body">
<div class="table-scroll" role="region" aria-label="Hypotheses and metrics matrix" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Hypothesis</th><th scope="col">Change</th><th scope="col">Primary metric</th><th scope="col">Guardrail metric</th></tr></thead>
<tbody>
<tr><th scope="row">Explaining the purpose of data increases continuation</th><td data-label="Change">Purpose and data-use copy</td><td data-label="Primary">Progress past identity verification</td><td data-label="Guardrail">Support contacts during sign-up</td></tr>
<tr><th scope="row">Actionable errors reduce retries</th><td data-label="Change">Messages with cause, fix and action</td><td data-label="Primary">Continuation after an error</td><td data-label="Guardrail">Retries per session</td></tr>
<tr><th scope="row">Showing progress reduces mid-flow drop-off</th><td data-label="Change">Step and pending indicator</td><td data-label="Primary">Sign-up completion (completed / started)</td><td data-label="Guardrail">Total sign-up time</td></tr>
<tr><th scope="row">An understood sign-up improves activation</th><td data-label="Change">Set of improvements</td><td data-label="Primary">Activation (first use as defined by the team)</td><td data-label="Guardrail">Retention by cohort</td></tr>
</tbody>
</table>
</div>
</div>
<figcaption class="artifact__cap"><strong>What it enabled:</strong> evaluating each improvement against criteria agreed before implementation. Reconstructed structure; exact metrics, windows and product values are not published.</figcaption>
</figure>
</section>

<section id="results" markdown="1">
## Results and status

<ul class="outcomes">
<li>{% include status.html type="decision" %}<p>The team prioritized improvements in clarity, trust, error recovery and progress visibility during sign-up.</p></li>
<li>{% include status.html type="delivered" %}<p>Triangulated findings, benchmark and experience map, improvement hypotheses, copy and state criteria, success metrics and tracking dashboards in Tableau and Looker Studio.</p></li>
<li>{% include status.html type="pending" %}<p>A retention result was reported after the improvements. It will be published once its definition, cohort, period, source and the share attributable to this research are verified.</p></li>
</ul>
</section>

<section id="reflection" markdown="1">
## Limitations and reflection

Qualitative findings explain mechanisms, but they can't estimate how much each friction point contributes to total drop-off. That's why the study closed with hypotheses to measure after each change.
</section>
