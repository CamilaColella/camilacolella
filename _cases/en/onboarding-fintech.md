---
lang: en
ref: onboarding-fintech
order: 4
featured: true
featured_order: 4
permalink: /en/cases/fintech-onboarding/
short_title: "Onboarding and activation at a fintech"
title: "Fintech onboarding: understanding drop-off to guide activation"
description: "UX Research and Product Analytics case at a fintech. I triangulated funnel data, interviews, usability tests and a market benchmark to explain drop-off during identity verification and define hypotheses and tracking metrics."
dek: "Onboarding is one of the first moments of interaction between a person and a digital financial product. Besides creating an account, it has to meet identification and verification requirements that can add effort, uncertainty and friction. The organization needed to understand why some people abandoned sign-up and what opportunities there were to improve how new users were brought in."
card: "Research on a critical user sign-up flow. I combined behavioral analysis, interviews and usability tests to understand drop-off and guide improvements related to trust, understanding and progress."
why: it combines qualitative research, funnel analysis and interface design criteria in a critical, regulated flow.
capabilities: [research, discovery]
context: "Fintech · work with Product and Design"
tags: [UX Research, Mixed Methods, Product Analytics, Usability Testing, Product Strategy]
period: "2023–2024"
role: "UX Researcher · generative and evaluative research, funnel analysis and metric definition"
methods:
  - { icon: funnel, label: "Funnel analysis" }
  - { icon: interview, label: "Interviews" }
  - { icon: test, label: "Moderated think-aloud tests" }
  - { icon: benchmark, label: "Benchmark" }
status_type: measured
status_label: "+59% post-onboarding retention after the improvements"
summary:
  problem: The sign-up funnel showed drop-offs at key steps, especially identity verification, with no explanation of their causes.
  decision: Which onboarding changes to prioritize and how to measure whether they worked.
  contribution: I designed and led the research, combined quantitative and qualitative data, formulated improvement hypotheses and defined metrics and tracking dashboards.
  method: Funnel analysis to find where sign-up broke down, interviews to understand why, moderated think-aloud tests to observe behavior, and a benchmark to separate regulation from product choices. None of them explained drop-off on its own.
  outcome: "Improvements prioritized in how requirements are communicated, how errors are handled and how progress is shown, with tracking metrics defined. After they were implemented, post-onboarding retention increased by 59%."
arc:
  start: "Understand why some people dropped out of sign-up, based on visible breaks in the funnel."
  question: "Which conditions of the flow affect whether people complete it, and which changes should be prioritized?"
  deliverable: "Triangulated findings, improvement hypotheses, copy and state criteria, success metrics and tracking dashboards."
  recommendation: "Prioritize improvements to how requirements are explained, how errors are handled and how progress is shown, and measure each change."
contribution:
  mine:
    - "I designed and ran the research: funnel analysis, interviews and moderated usability tests."
    - "I cross-checked funnel signals against qualitative evidence and built the benchmark and the experience map."
    - "I wrote improvement hypotheses and tied each one to a primary metric and a guardrail metric."
    - "I built tracking dashboards in Tableau and Looker Studio."
  team:
    - "With Product and Design, the friction points were turned into prioritization criteria."
    - "Design and Engineering implemented the improvements. The wireframes on this page are illustrations, not the final screens."
  decided: "Product, which prioritized the changes."
deliverables:
  - "Sign-up funnel analysis"
  - "Benchmark and experience map"
  - "Findings triangulated in three dimensions: trust, recovery and progress"
  - "Improvement hypotheses with primary and guardrail metrics"
  - "Copy and state criteria for errors and progress"
  - "Tracking dashboards in Tableau and Looker Studio"
recommendations:
  - "Explain the purpose and context of every request for personal data."
  - "Add specific error messages with recovery options."
  - "Make progress visible and set expectations about the remaining effort."
  - "Prioritize interventions by their relationship with observed drop-off."
  - "Measure each change with a primary metric and a guardrail metric."
toc:
  - { id: context, label: "Context and challenge" }
  - { id: role, label: "My contribution" }
  - { id: method, label: "Methodological approach" }
  - { id: triangulation, label: "Triangulation" }
  - { id: market, label: "Benchmark and experience map" }
  - { id: findings, label: "Findings" }
  - { id: design, label: "From findings to design" }
  - { id: measurement, label: "Hypotheses and measurement" }
  - { id: delivery, label: "Deliverables and recommendations" }
  - { id: results, label: "Results and status" }
  - { id: reflection, label: "Professional reflection" }
related: [back-office-validacion, research-ops, app-productores]
og_image: /assets/og/en/onboarding-fintech.png
---
<section id="context" markdown="1">
## Context and challenge

Onboarding is one of the first moments of interaction between a person and a digital financial product.

Besides allowing people to create an account, it has to meet identification and verification requirements that can add effort, uncertainty and friction to the experience.

In this context, the organization needed to understand why some people abandoned sign-up and what opportunities there were to improve how new users were brought in.

Funnel data showed the critical moments of the journey, but it needed to be complemented with evidence about the experience of the people trying to complete the process.

</section>

<section id="role" markdown="1">
## My contribution

I designed and led research that combined qualitative and quantitative methods to understand behavior during onboarding.

{% include contribution.html %}

</section>

<section id="method" markdown="1">
## Methodological approach

1. **Behavioral analysis.** Review of the onboarding funnel to identify drop-off points and stages that needed further research.
2. **Generative research.** Interviews to explore expectations, perceptions of security and difficulties experienced during sign-up.
3. **Evaluative research.** Moderated usability tests to observe interactions, doubts, errors and recovery strategies.
4. **Triangulation.** Contrasting behavioral patterns with qualitative evidence to formulate improvement hypotheses.
5. **Handover to Product.** Definition of design recommendations and criteria to monitor how the flow evolved.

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
## Key findings

The analysis identified three dimensions of the experience that could contribute to drop-off:

- **Trust:** understanding why personal information is requested and what happens to it.
- **Recovery:** understanding what happened when an error occurred and how to continue.
- **Progress:** knowing how far one has come and what is left to complete.

These dimensions showed that the difficulty of onboarding depended on more than the number of steps. It was also related to people’s ability to anticipate what would happen, interpret the system’s requests and regain control when something went wrong.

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
## From findings to design opportunities

<div class="table-scroll" role="region" aria-label="Evidence and opportunities" tabindex="0">
<table class="matrix matrix--stack">
<thead><tr><th scope="col">Evidence identified</th><th scope="col">Opportunity</th></tr></thead>
<tbody>
<tr><th scope="row">Doubts about the request for personal data.</th><td data-label="Opportunity">Explain the purpose and context of verification.</td></tr>
<tr><th scope="row">Error messages that did not offer enough guidance.</th><td data-label="Opportunity">Add specific feedback and recovery options.</td></tr>
<tr><th scope="row">Difficulty anticipating how long the process would take.</th><td data-label="Opportunity">Make progress and expected effort more visible.</td></tr>
<tr><th scope="row">Friction during critical stages of sign-up.</th><td data-label="Opportunity">Prioritize interventions by their relation to observed drop-off.</td></tr>
</tbody>
</table>
</div>

The sequence compares the observed pattern with the proposed design direction.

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

<section id="delivery" markdown="1">
## Deliverables and recommendations

{% include delivery.html %}
</section>

<section id="results" markdown="1">
## Results

The research guided the prioritization of improvements related to how requirements were communicated, how errors were handled and how progress through the flow was shown.

It also helped set criteria to monitor user behavior and evaluate how the changes performed through product metrics.

<ul class="outcomes">
<li>{% include status.html type="measured" %}<p>Post-onboarding retention increased by 59% after the prioritized improvements were implemented. It is a product result involving Product, Design and Engineering; the research guided what to improve and how to measure it.</p></li>
<li>{% include status.html type="decision" %}<p>The team prioritized improvements in clarity, trust, error recovery and progress visibility during sign-up.</p></li>
<li>{% include status.html type="delivered" %}<p>Triangulated findings, benchmark and experience map, improvement hypotheses, copy and state criteria, success metrics and tracking dashboards in Tableau and Looker Studio.</p></li>
</ul>
<h3 class="next-steps">What remains to be validated</h3>
<ul>
<li>The increase reflects the set of improvements as a whole: the contribution of each individual change was not isolated.</li>
</ul>

</section>

<section id="reflection" markdown="1">
## Professional reflection

In regulated products, improving the experience doesn’t always mean removing steps. Sometimes the opportunity lies in reducing the uncertainty around requirements that cannot be removed.

Qualitative findings explain mechanisms but cannot estimate how much each friction point contributes to total drop-off, which is why the study closed with hypotheses to measure after each change.

</section>
