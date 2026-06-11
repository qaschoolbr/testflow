# QA Interview Prep — Question Bank (English)

> **TestFlow** (QA School) — 500 questions for QA interview preparation (Manual, Automation, API, CI/CD, Performance, Security, Agile, and Behavioral).
> Mirrors the interactive portal [`/interviews/?lang=en`](/interviews/?lang=en) · [Portuguese version](QA-INTERVIEW-PREP.md).
> Generated on **2026-06-11** via `scripts/interviews/generate-interviews-markdown.mjs`.

## How to use

- Study by **category** or **level** using the index below.
- Each question includes an expected answer, key points, and an interview tip.
- On the web portal, use deep-links like `?q=fund-1`, `?category=automation`, `?level=senior`, or `?lang=pt`.

## Index by category

- [Fundamentals (102)](#fundamentals)
- [Manual & Exploratory (67)](#manual-exploratory)
- [Automation (102)](#automation)
- [API & Backend (56)](#api-backend)
- [CI/CD (36)](#ci-cd)
- [Performance (32)](#performance)
- [Security (35)](#security)
- [Agile & Process (30)](#agile-process)
- [Behavioral (40)](#behavioral)

## Summary by level

| Level | Count |
| --- | ---: |
| Junior | 108 |
| Mid-level | 292 |
| Senior | 100 |

---

## Fundamentals

<a id="fund-1"></a>
### 1. What is the difference between QA and QC?

| Field | Value |
| --- | --- |
| **ID** | `fund-1` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-1`](/interviews/?lang=en&q=fund-1) |

**Expected answer**

QA (Quality Assurance) focuses on process and prevention — ensuring quality is built throughout the lifecycle. QC (Quality Control) focuses on product verification — inspection, testing, and validation of what was delivered.

**Key points**

- QA: processes, standards, training, metrics, continuous improvement
- QC: test execution, finding defects, validating requirements
- In practice, many companies use "QA" as a role that does both

**Interview tip**

Mention that QA acts before and during development; QC validates the outcome.

---

<a id="fund-2"></a>
### 2. What is the difference between verification and validation?

| Field | Value |
| --- | --- |
| **ID** | `fund-2` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-2`](/interviews/?lang=en&q=fund-2) |

**Expected answer**

Verification answers "Are we building the product correctly?" — conformance with specs and requirements. Validation answers "Are we building the right product?" — meeting real user and business needs.

**Key points**

- Verification: reviews, walkthroughs, tests against documented requirements
- Validation: UAT, beta, user feedback, value-driven exploratory testing

**Interview tip**

Use a concrete example: a form that passes all tests but does not solve the user problem is verified, not validated.

---

<a id="fund-3"></a>
### 3. Explain smoke, sanity, and regression testing.

| Field | Value |
| --- | --- |
| **ID** | `fund-3` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-3`](/interviews/?lang=en&q=fund-3) |

**Expected answer**

Smoke testing is a quick check that the build is testable — critical functionality comes up. Sanity testing validates a specific area after a small fix. Regression ensures changes did not break existing behavior.

**Key points**

- Smoke: short, blocks the build if it fails, runs on every deploy
- Sanity: focused, after a hotfix or patch
- Regression: broad suite — manual or automated — before release

**Interview tip**

Relate smoke to the CI pipeline and regression to a nightly or pre-release suite.

---

<a id="fund-4"></a>
### 4. What is a bug and how do you report a quality defect?

| Field | Value |
| --- | --- |
| **ID** | `fund-4` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-4`](/interviews/?lang=en&q=fund-4) |

**Expected answer**

A bug is behavior that diverges from what is expected (requirement, spec, or accepted behavior). A good report includes a clear title, reproduction steps, expected vs. actual result, evidence, environment, severity/priority, and business impact.

**Key points**

- Severity: technical impact (crash, data loss)
- Priority: urgency of the fix for the business
- Attach logs, screenshots, video, request/response when applicable

**Interview tip**

Show that you separate severity from priority — a visual typo may be low severity but high priority on a marketing landing page.

---

<a id="fund-5"></a>
### 5. Functional vs. non-functional testing — examples?

| Field | Value |
| --- | --- |
| **ID** | `fund-5` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-5`](/interviews/?lang=en&q=fund-5) |

**Expected answer**

Functional tests validate what the system does (login, checkout, CRUD). Non-functional tests validate how the system behaves (performance, security, accessibility, usability, reliability).

**Key points**

- Functional: "Can the user reset their password?"
- Non-functional: "Does the page load in < 2s with 500 users?"
- Both are essential; non-functional often requires specialized tools

**Interview tip**

Cite sandbox portals: /perf/ for performance, /a11y/ for accessibility.

---

<a id="fund-6"></a>
### 6. How do you define a test strategy for a new product?

| Field | Value |
| --- | --- |
| **ID** | `fund-6` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-6`](/interviews/?lang=en&q=fund-6) |

**Expected answer**

I start by understanding risks, personas, architecture, and timeline. I define scope by layer (unit, integration, API, E2E), entry/exit criteria, environments, test data, automation vs. manual, and quality metrics aligned with the business.

**Key points**

- Risk analysis: what must not fail?
- Test pyramid: many fast tests at the base, few E2E at the top
- Definition of Done includes measurable quality criteria
- Continuous review as the product matures

**Interview tip**

Reference risk-based testing and link to /pyramid/ and /roadmap/.

---

<a id="a11y-1"></a>
### 7. What is accessibility testing and why should QA care?

| Field | Value |
| --- | --- |
| **ID** | `a11y-1` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=a11y-1`](/interviews/?lang=en&q=a11y-1) |

**Expected answer**

It ensures people with disabilities can use the product — screen readers, keyboard, contrast, focus. It is a legal requirement in many markets, improves UX for everyone, and reduces exclusion and litigation risk.

**Key points**

- WCAG 2.x levels A, AA as a common baseline
- Tools: axe, Lighthouse, keyboard-only manual testing
- Automation detects ~30–50% — manual is essential

**Interview tip**

Practice /a11y/lab.html vs /a11y/fixed.html.

---

<a id="fund-7"></a>
### 8. What is a positive and negative test case?

| Field | Value |
| --- | --- |
| **ID** | `fund-7` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-7`](/interviews/?lang=en&q=fund-7) |

**Expected answer**

If so, it validates the expected behavior with valid data (happy path). If not, it validates how the system reacts to invalid inputs, limits or error conditions — messages, codes and data integrity.

**Key points**

- Positive: login with correct credentials
- Negative: wrong password, empty fields, SQL injection
- Both are mandatory for real coverage

**Interview tip**

Give an example of boundary: age 0, -1, 150 for numeric field.

---

<a id="fund-8"></a>
### 9. What does SDLC mean and where does QA fit in?

| Field | Value |
| --- | --- |
| **ID** | `fund-8` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-8`](/interviews/?lang=en&q=fund-8) |

**Expected answer**

SDLC (Software Development Life Cycle) describes software phases: requirements, design, implementation, testing, deployment, maintenance. QA participates in all — not just the testing phase — with shift-left and continuous validation.

**Key points**

- Shift-left: QA in refinement and design reviews
- Testing in every sprint, not just at the end
- Feedback loop with production and incidents

**Interview tip**

Mention that modern QA is quality engineer, not final gatekeeper.

---

<a id="fund-9"></a>
### 10. What is the difference between defect, bug and incident?

| Field | Value |
| --- | --- |
| **ID** | `fund-9` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-9`](/interviews/?lang=en&q=fund-9) |

**Expected answer**

Defect/bug is a software flaw detected before or during testing. Incident is an event in production that impacts users — it can be caused by an undetected bug or by configuration/infrastructure.

**Key points**

- Bug: deviation from expectations in a controlled environment
- Incident: outage, degradation, partial loss in product
- Post-mortem links incidents to test gaps

**Interview tip**

Use escape rate metric: bugs in prod vs. captured in QA.

---

<a id="fund-10"></a>
### 11. Explain equivalence partitioning and boundary value analysis.

| Field | Value |
| --- | --- |
| **ID** | `fund-10` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-10`](/interviews/?lang=en&q=fund-10) |

**Expected answer**

Equivalence partitioning divides inputs into classes that the system treats equally — test one representative per class. Boundary value analysis focuses on the edges (min, max, min-1, max+1) where bugs frequently appear.

**Key points**

- Field 1–100: invalid (<1), valid (1–100), invalid (>100) classes
- Limits: 0, 1, 100, 101
- Reduces combos without losing critical coverage

**Interview tip**

Combine with decision table for complex rules.

---

<a id="fund-11"></a>
### 12. What is requirements traceability (traceability matrix)?

| Field | Value |
| --- | --- |
| **ID** | `fund-11` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-11`](/interviews/?lang=en&q=fund-11) |

**Expected answer**

Matrix that links requirements/user stories to test cases and results. Ensures that every requirement has been tested and that each test has purpose — essential for audits and regulated releases.

**Key points**

- Columns: req ID, test case, status, evidence
- Identifies uncovered requirements
- Facilitates impact analysis when req changes

**Interview tip**

Tools: Jira + Zephyr, TestRail, Xray — or spreadsheet in small teams.

---

<a id="fund-12"></a>
### 13. Static vs. dynamic testing — examples?

| Field | Value |
| --- | --- |
| **ID** | `fund-12` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-12`](/interviews/?lang=en&q=fund-12) |

**Expected answer**

Static analyzes artifacts without executing code: requirements reviews, design, code, checklists. Dynamic runs the software: manual, automation, performance. Both complement each other — static is cheap and early.

**Key points**

- Static: user story walkthrough, code review
- Dynamic: E2E, API, unit with execution
- Static finds ambiguity before coding

**Interview tip**

Mention Three Amigos as a form of collaborative static testing.

---

<a id="fund-13"></a>
### 14. What is test data management and why does it matter?

| Field | Value |
| --- | --- |
| **ID** | `fund-13` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-13`](/interviews/?lang=en&q=fund-13) |

**Expected answer**

Test data management ensures consistent, repeatable, and secure data environments — without real PII. Includes factories, seed scripts, anonymization and environment refresh.

**Key points**

- Deterministic data avoids flaky tests
- Never copy prod without masking PII
- Fixtures per scenario: admin user, blocked user, empty cart

**Interview tip**

Mention /shop/ and factories in the sandbox for checkout flows.

---

<a id="fund-14"></a>
### 15. How do you measure test quality (not just code coverage)?

| Field | Value |
| --- | --- |
| **ID** | `fund-14` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-14`](/interviews/?lang=en&q=fund-14) |

**Expected answer**

Code coverage measures lines executed, not quality. Useful metrics: defect escape rate, flakiness, feedback time, coverage of critical requirements, mutation score, and testing effectiveness (bugs found by area).

**Key points**

- Coverage ≠ confidence — 100% lines may not test edge cases
- Mutation testing evaluates whether asserts are weak
- Escape rate by severity guides investment

**Interview tip**

Avoid optimizing just for % coverage — interviewers value critical thinking.

---

<a id="fund-15"></a>
### 16. Shift-left vs. shift-right — what are they?

| Field | Value |
| --- | --- |
| **ID** | `fund-15` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-15`](/interviews/?lang=en&q=fund-15) |

**Expected answer**

Shift-left moves testing and quality to earlier phases (design, PR, local unit). Shift-right extends validation in production: monitoring, feature flags, canary, chaos engineering, synthetic checks.

**Key points**

- Left: Prevent defects early — cheaper
- Right: observability and controlled product testing
- Modern QA operates at both extremes

**Interview tip**

Example shift-right: post-deploy synthetic smoke every 5 min.

---

<a id="fund-16"></a>
### 17. What is a test environment and what types are there?

| Field | Value |
| --- | --- |
| **ID** | `fund-16` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-16`](/interviews/?lang=en&q=fund-16) |

**Expected answer**

Isolated environment where the software runs for validation. Common types: dev (unstable), QA/staging (mirror prod), UAT (business users), pre-prod, prod (limited smoke). Each has a different purpose and data.

**Key points**

- Staging should be as close to production as possible
- Synthetic data in QA; never product secrets
- Config via env vars — same build, different configs

**Interview tip**

Explain that a bug "only in prod" is often a difference in environment/data.

---

<a id="fund-17"></a>
### 18. What is regression testing and when to run it?

| Field | Value |
| --- | --- |
| **ID** | `fund-17` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-17`](/interviews/?lang=en&q=fund-17) |

**Expected answer**

Regression verifies that changes did not break existing functionality. Runs after bugfix, refactor, dependency upgrade, merge to main and before release. It can be targeted manual or automated suite.

**Key points**

- Full regression: before major release
- Partial: areas impacted by diff
- Automate the core; manual for new areas

**Interview tip**

Link with test impact analysis to optimize time.

---

<a id="fund-18"></a>
### 19. How do you evaluate build vs. buy for testing tools?

| Field | Value |
| --- | --- |
| **ID** | `fund-18` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-18`](/interviews/?lang=en&q=fund-18) |

**Expected answer**

Criteria: total cost (license + maintenance), team learning curve, CI integration, stack support (web, mobile, API), vendor lock-in, community and compliance requirements. POC with objective criteria before deciding.

**Key points**

- Playwright vs. Cypress vs. Cypress Selenium — fit by context
- Open source vs. SaaS (BrowserStack, Sauce Labs)
- ROI: time saved vs. ownership cost

**Interview tip**

Show that you have already compared tools in practice, not just read blog posts.

---

<a id="fund-19"></a>
### 20. What is WCAG and what levels are there?

| Field | Value |
| --- | --- |
| **ID** | `fund-19` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-19`](/interviews/?lang=en&q=fund-19) |

**Expected answer**

Web Content Accessibility Guidelines — international standard. Levels A (minimum), AA (common legal standard), AAA (most stringent). AA is a typical target in contracts.

**Key points**

- Four principles: Perceivable, Operable, Understandable, Robust
- AA includes 4.5:1 contrast normal text
- Legislation: ADA, EAA, Brazilian LBI

**Interview tip**

Don't confuse WCAG with Section 508 — related but distinct.

---

<a id="fund-20"></a>
### 21. How to test keyboard-only navigation?

| Field | Value |
| --- | --- |
| **ID** | `fund-20` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-20`](/interviews/?lang=en&q=fund-20) |

**Expected answer**

Tab/Shift+Tab cycles through logical focus, Enter/Space activates, Esc closes modals. Always visible focus. No keyboard trap. Skip links to main content.

**Key points**

- Tab matches visual order
- Modals return focus to the trigger
- Practice /a11y/lab.html keyboard-only

**Interview tip**

Disconnect mouse during test — force real focus.

---

<a id="fund-21"></a>
### 22. What to check with screen reader (NVDA/VoiceOver)?

| Field | Value |
| --- | --- |
| **ID** | `fund-21` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-21`](/interviews/?lang=en&q=fund-21) |

**Expected answer**

Advertised labels, headings hierarchy, meaningful alt text, live regions, states (expanded/checked), landmarks. Coherent reading order.

**Key points**

- Decorative img: alt=""
- Button only icon needs aria-label
- Tables: associated headers

**Interview tip**

5 minutes with VoiceOver on the Mac is already impressive in an interview.

---

<a id="fund-22"></a>
### 23. What is color contrast and how to measure it?

| Field | Value |
| --- | --- |
| **ID** | `fund-22` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-22`](/interviews/?lang=en&q=fund-22) |

**Expected answer**

Foreground to background ratio — WCAG AA requires 4.5:1 normal text, 3:1 large text. Tools: axe, Color Contrast Analyzer, DevTools.

**Key points**

- Don't just trust your eyes
- Hover/focus/disabled states too
- Dark mode needs to be revalidated

**Interview tip**

Brand colors often fail AA — QA flag early.

---

<a id="fund-23"></a>
### 24. How to integrate a11y into Definition of Done?

| Field | Value |
| --- | --- |
| **ID** | `fund-23` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-23`](/interviews/?lang=en&q=fund-23) |

**Expected answer**

Criteria: ax 0 critical, keyboard nav OK, contrast AA, screen reader spot check. Automate ax in CI; checklist manual for releases.

**Key points**

- Training devs in ARIA basics
- Design system with accessible components
- a11y regression as functional regression

**Interview tip**

Shift-left a11y on design review, not just final QA.

---

<a id="fund-24"></a>
### 25. What is ARIA and when to use it?

| Field | Value |
| --- | --- |
| **ID** | `fund-24` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-24`](/interviews/?lang=en&q=fund-24) |

**Expected answer**

Accessible Rich Internet Applications — attributes that complement semantic HTML when custom components (tabs, modals) do not have a native element. First rule: use native HTML when possible.

**Key points**

- role, aria-label, aria-expanded, aria-live
- ARIA misuse makes a11y worse
- Test with real AT

**Interview tip**

div with role=button is plan B — <button> is plan A.

---

<a id="fund-25"></a>
### 26. Automated a11y vs manual — what does each one get?

| Field | Value |
| --- | --- |
| **ID** | `fund-25` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-25`](/interviews/?lang=en&q=fund-25) |

**Expected answer**

Automated (axe): ~30–50% issues — contrast, missing labels, duplicate IDs. Manual: focus order, screen reader UX, alt text quality, keyboard traps.

**Key points**

- CI with axe-core in component tests
- Manual checklist per release
- Real users with disabilities = gold standard

**Interview tip**

Never say "axe passed, a11y done".

---

<a id="fund-26"></a>
### 27. How to test accessible forms?

| Field | Value |
| --- | --- |
| **ID** | `fund-26` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-26`](/interviews/?lang=en&q=fund-26) |

**Expected answer**

Associated labels (for/id), errors announced (aria-describedby, aria-invalid), required indicated textually, focus on the first error, validation not only by color.

**Key points**

- Placeholder ≠ label
- Error summary at top optional
- Correct autocomplete attributes

**Interview tip**

Visually beautiful form can be a nightmare with NVDA.

---

<a id="fund-27"></a>
### 28. How to prioritize a11y issue remediation?

| Field | Value |
| --- | --- |
| **ID** | `fund-27` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-27`](/interviews/?lang=en&q=fund-27) |

**Expected answer**

WCAG severity + user impact + fix effort. Blockers: inaccessible core flow content. Incremental roadmap — do not stop release by typo alt, but by modal trap.

**Key points**

- VPAT/ACR for enterprise sales
- Bug severity aligned with legal risk
- Celebrate fixes that unblock users

**Interview tip**

Balance legal pragmatism vs perfectionism.

---

<a id="fund-28"></a>
### 29. What is alpha testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-28` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-28`](/interviews/?lang=en&q=fund-28) |

**Expected answer**

Alpha testing is conducted internally before public release — dev/QA team in a controlled environment. Goal: Find obvious bugs before beta.

**Key points**

- Environment close to dev/staging
- Can be guided or exploratory
- Precedes beta testing

**Interview tip**

Alpha = internal; beta = selected external users.

---

<a id="fund-29"></a>
### 30. What is beta testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-29` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-29`](/interviews/?lang=en&q=fund-29) |

**Expected answer**

Release limited to real users (closed/open beta) for feedback under real use conditions. QA monitors crashes, feedback and prepares regression for GA.

**Key points**

- Closed beta: invitation; open beta: public
- Feature flags control rollout
- Essential crash analytics

**Interview tip**

Beta does not replace internal QA — it complements it.

---

<a id="fund-30"></a>
### 31. What is happy path vs. sad path?

| Field | Value |
| --- | --- |
| **ID** | `fund-30` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-30`](/interviews/?lang=en&q=fund-30) |

**Expected answer**

Happy path is ideal flow without errors — user does everything right. Sad path (unhappy) includes errors, cancellations, timeouts, invalid data.

**Key points**

- Automate happy path first
- Sad path often forgotten
- Both in acceptance criteria

**Interview tip**

Checkout: happy = payment OK; sad = card declined.

---

<a id="fund-31"></a>
### 32. What is precondition and postcondition?

| Field | Value |
| --- | --- |
| **ID** | `fund-31` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-31`](/interviews/?lang=en&q=fund-31) |

**Expected answer**

Precondition: required state before testing (user logged in, product in stock). Postcondition: expected state after (order created, stock decremented).

**Key points**

- Document in the test case
- Automated setup creates preconditions
- Teardown restores state

**Interview tip**

Testing without clear precondition generates false negative.

---

<a id="fund-32"></a>
### 33. What is black box testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-32` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-32`](/interviews/?lang=en&q=fund-32) |

**Expected answer**

Testing without knowledge of internal implementation — focus on inputs/outputs and observable behavior. Typical functional QA is black box.

**Key points**

- Based on requirements and specs
- Complements dev's white-box testing
- Exploratory is a black box

**Interview tip**

Interview: Most manual QA is black box.

---

<a id="fund-33"></a>
### 34. What is white box testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-33` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-33`](/interviews/?lang=en&q=fund-33) |

**Expected answer**

Test with knowledge of the code — paths, branches, conditions. Made by devs (unit) or technical QA. Coverage of branches and mutation testing.

**Key points**

- Statement vs branch coverage
- QA SDET can read code to create cases
- Complements black box

**Interview tip**

Not to be confused with "physical black box testing".

---

<a id="fund-34"></a>
### 35. What is gray box testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-34` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-34`](/interviews/?lang=en&q=fund-34) |

**Expected answer**

Hybrid: partial knowledge of the implementation (DB schema, API internals) to design more effective tests without testing every line of code.

**Key points**

- API + DB integration is common gray
- QA with SQL skills practices gray
- Architectural documentation helps

**Interview tip**

SDETs often operate in the gray.

---

<a id="fund-35"></a>
### 36. What is Defect Removal Efficiency (DRE)?

| Field | Value |
| --- | --- |
| **ID** | `fund-35` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-35`](/interviews/?lang=en&q=fund-35) |

**Expected answer**

Metric: defects found before release ÷ total defects (pre + post release). High DRE = effective detection process.

**Key points**

- DRE = (pre-release defects / total) × 100
- Low exhaust rate → high DRE
- Use with caution — distorted incentives

**Interview tip**

Shows thinking in process metrics.

---

<a id="fund-36"></a>
### 37. What is defect density?

| Field | Value |
| --- | --- |
| **ID** | `fund-36` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-36`](/interviews/?lang=en&q=fund-36) |

**Expected answer**

Number of defects per unit (KLOC, story points, module). Compares relative quality between modules — high density indicates problem area.

**Key points**

- Normalize by module size
- History tells you where to test further
- Don’t punish teams — use for improvement

**Interview tip**

Module with high density deserves refactoring + testing.

---

<a id="fund-37"></a>
### 38. What are test entry and exit criteria?

| Field | Value |
| --- | --- |
| **ID** | `fund-37` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-37`](/interviews/?lang=en&q=fund-37) |

**Expected answer**

Entry: conditions to start (stable build, ready environment, cases reviewed). Exit: conditions for stopping (coverage criteria, 0 blockers, sign-off).

**Key points**

- Avoid testing broken builds
- DoD-aligned exit
- Document exceptions

**Interview tip**

Entry criteria block wasted time.

---

<a id="fund-38"></a>
### 39. What is test plan vs. test strategy?

| Field | Value |
| --- | --- |
| **ID** | `fund-38` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-38`](/interviews/?lang=en&q=fund-38) |

**Expected answer**

Strategy: high-level document — approach, tools, pyramid, environments, risks. Plan: detail by release/feature — scope, schedule, resources.

**Key points**

- Strategy rarely changes
- Plan by release or milestone
- Agile: light plan, live strategy

**Interview tip**

Startups can only have strategy + testing backlog.

---

<a id="fund-39"></a>
### 40. What is monkey testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-39` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-39`](/interviews/?lang=en&q=fund-39) |

**Expected answer**

Random test without pre-defined cases — randomized inputs to crash app. Tools: Android Monkey, gremlins.js. Complementary, not main.

**Key points**

- Finds unexpected crashes
- Difficult to reproduce without log
- Chaos-lite for mobile

**Interview tip**

Differentiate from exploratory testing (has a charter).

---

<a id="fund-40"></a>
### 41. What is gorilla testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-40` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-40`](/interviews/?lang=en&q=fund-40) |

**Expected answer**

Tester focuses intensely on a module/feature — repeatedly, with variations — until edge cases are exhausted. Useful for new or refactored module.

**Key points**

- One tester, one area, depth
- Complements regression breadth
- Timebox to avoid tunnel vision

**Interview tip**

Memorable name impresses in an interview.

---

<a id="fund-41"></a>
### 42. What is ad hoc testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-41` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-41`](/interviews/?lang=en&q=fund-41) |

**Expected answer**

Informal testing without prior documentation — no structured charter. Useful for quick check but does not replace disciplined planned or exploratory tests.

**Key points**

- Other than exploratory (no charter/timebox)
- OK for quick hotfix
- Document findings later

**Interview tip**

Ad hoc ≠ "QA doesn't know what it's doing".

---

<a id="fund-42"></a>
### 43. What is risk-based testing (RBT)?

| Field | Value |
| --- | --- |
| **ID** | `fund-42` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-42`](/interviews/?lang=en&q=fund-42) |

**Expected answer**

Allocates effort proportional to risk: impact × probability. Matrix prioritizes critical areas. Basis for scope decisions when time is limited.

**Key points**

- Risk = impact × probability × detectability
- Review matrix with each release
- Stakeholders align acceptable risk

**Interview tip**

RBT is senior answer to "how to test everything in time?".

---

<a id="fund-43"></a>
### 44. What is test oracle?

| Field | Value |
| --- | --- |
| **ID** | `fund-43` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-43`](/interviews/?lang=en&q=fund-43) |

**Expected answer**

Mechanism for determining correct result — spec, competing product, mathematical model, human expert. Without an oracle, there is no way to know if it passed.

**Key points**

- Missing Oracle = inconclusive test
- Metamorphic testing when partial oracle
- AI outputs with difficult oracle

**Interview tip**

Shows theoretical depth valued in seniors.

---

<a id="fund-44"></a>
### 45. How to apply ISTQB in agile teams?

| Field | Value |
| --- | --- |
| **ID** | `fund-44` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-44`](/interviews/?lang=en&q=fund-44) |

**Expected answer**

ISTQB provides vocabulary and techniques — adapt to the agile context, not rigid waterfall process. Certification helps baseline; Agile practice requires flexibility.

**Key points**

- Foundation = universal concepts
- Don't use "ISTQB says" as dogma
- Combine with exploratory and automation

**Interview tip**

Certification is a plus, not a substitute for experience.

---

<a id="fund-45"></a>
### 46. What is severity vs. priority?

| Field | Value |
| --- | --- |
| **ID** | `fund-45` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-45`](/interviews/?lang=en&q=fund-45) |

**Expected answer**

Severity: technical impact (critical, major, minor). Priority: correction order for business (P1, P2). High severity can have low priority and vice versa.

**Key points**

- Crash = high severity
- Type in admin = low severity, maybe high priority
- PO defines priority; QA proposes severity

**Interview tip**

Classic example — dominate for junior interview.

---

<a id="fund-46"></a>
### 47. What is blocker bug?

| Field | Value |
| --- | --- |
| **ID** | `fund-46` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-46`](/interviews/?lang=en&q=fund-46) |

**Expected answer**

Defect that prevents progress — build does not go up, login broken, feature core inaccessible. Block testing or release until fixed.

**Key points**

- Smoke failure = blocker candidate
- Report immediately
- Priority retest after fix

**Interview tip**

Differentiate blocker from critical — not all critical blocks.

---

<a id="fund-47"></a>
### 48. What is test closure report?

| Field | Value |
| --- | --- |
| **ID** | `fund-47` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-47`](/interviews/?lang=en&q=fund-47) |

**Expected answer**

Post-cycle document: what was tested, coverage, open/closed bugs, residual risks, go/no-go recommendation. Take agile — it could be a dashboard.

**Key points**

- Explicit residual risks
- Objective metrics
- Sign-off stakeholders

**Interview tip**

No-go with data > no-go by feeling.

---

<a id="fund-48"></a>
### 49. What is mutation testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-48` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-48`](/interviews/?lang=en&q=fund-48) |

**Expected answer**

Tool changes code (mutants) — if tests pass, asserts are weak. Measures suite quality, not just coverage.

**Key points**

- Stryker, PIT, mutmut
- Computationally expensive — run nightly
- Complements coverage

**Interview tip**

Senior answer about "100% coverage".

---

<a id="fund-49"></a>
### 50. What is soak testing in a general context?

| Field | Value |
| --- | --- |
| **ID** | `fund-49` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-49`](/interviews/?lang=en&q=fund-49) |

**Expected answer**

Long-term sustained load or operation — detects leaks and gradual degradation. Applies to performance and also mobile apps (battery drain).

**Key points**

- Hours to days
- Monitor resources continuously
- Different from spike (sudden)

**Interview tip**

Link with performance and mobile.

---

<a id="fund-50"></a>
### 51. What is build and release?

| Field | Value |
| --- | --- |
| **ID** | `fund-50` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-50`](/interviews/?lang=en&q=fund-50) |

**Expected answer**

Build: binary/artifact compiled from a version of the code. Release: build promoted to environment (staging/prod) for users. QA validates build before release.

**Key points**

- Build unique traceable ID
- Release notes for QA
- Rollback = previous release

**Interview tip**

Bug report must include build version.

---

<a id="fund-51"></a>
### 52. What is a hotfix and how to test it?

| Field | Value |
| --- | --- |
| **ID** | `fund-51` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-51`](/interviews/?lang=en&q=fund-51) |

**Expected answer**

Urgent fix in production — minimum scope, quick deployment. QA: sanity focused on fixing + smoke regression adjacent areas + post-deploy monitor.

**Key points**

- Separate hotfix branch
- Risk acceptance documented
- Full retest later if necessary

**Interview tip**

Poorly tested hotfix causes second incident.

---

<a id="fund-52"></a>
### 53. What is compatibility testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-52` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-52`](/interviews/?lang=en&q=fund-52) |

**Expected answer**

Validates software in combinations of OS, browser, device, resolution, dependency versions. Array defines supported scope.

**Key points**

- Documented and versioned matrix
- Virtualization + device farm
- Practice /mobile/ responsive

**Interview tip**

"We support X" statement needs to be tested.

---

<a id="fund-53"></a>
### 54. What is usability testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-53` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-53`](/interviews/?lang=en&q=fund-53) |

**Expected answer**

Evaluates ease of use with real users or heuristics (Nielsen). QA can apply basic heuristics; formal studies involve UX researchers.

**Key points**

- 5 users find 85% issues (Nielsen)
- Heuristics: visibility, consistency, error prevention
- Different from functional

**Interview tip**

QA UX flag confusing even if it "works".

---

<a id="fund-54"></a>
### 55. What is recovery testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-54` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-54`](/interviews/?lang=en&q=fund-54) |

**Expected answer**

Validates that the system recovers from failures — crash restart, DB restore, failover, backup. Resilience beyond a happy path.

**Key points**

- Chaos engineering in mature companies
- Simulate kill pod, network partition
- Business RTO/RPO

**Interview tip**

Related to disaster recovery.

---

<a id="fund-55"></a>
### 56. What is model-based testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-55` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-55`](/interviews/?lang=en&q=fund-55) |

**Expected answer**

Formal models (state machine, decision table) generate cases automatically. Useful for complex systems with many states — high learning curve.

**Key points**

- State transition diagrams
- Tools: Spec Explorer, GraphWalker
- ROI in critical domains (telecom, finance)

**Interview tip**

Shows advanced knowledge without having to use it.

---

<a id="fund-56"></a>
### 57. How to define test coverage of requirements?

| Field | Value |
| --- | --- |
| **ID** | `fund-56` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-56`](/interviews/?lang=en&q=fund-56) |

**Expected answer**

Map each req/story to ≥1 test; measure % reqs with test passing. Different from code coverage — focus on business value.

**Key points**

- Automated traceability matrix
- Gap analysis before release
- Deprecated reqs removed from the matrix

**Interview tip**

100% req coverage > 100% line coverage for business.

---

<a id="fund-57"></a>
### 58. What is test double (mock, stub, fake, spy)?

| Field | Value |
| --- | --- |
| **ID** | `fund-57` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-57`](/interviews/?lang=en&q=fund-57) |

**Expected answer**

Objects that replace dependencies in tests. Mock: programmed behavior + verification. Stub: returns fixed data. Fake: simplified implementation. Spy: records calls.

**Key points**

- Unit tests use doubles heavily
- E2E prefers real or contract
- Martin Fowler Terminology

**Interview tip**

Dev asks this — technical QA should know.

---

<a id="fund-58"></a>
### 59. What is configuration testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-58` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-58`](/interviews/?lang=en&q=fund-58) |

**Expected answer**

Validates software with different configs — env vars, feature flags, locales, permissions. Same build, different behaviors.

**Key points**

- Matrix: config × feature
- 12-factor app: config in the environment
- Practice env switching in the sandbox

**Interview tip**

Bug "works on my machine" = config drift.

---

<a id="fund-59"></a>
### 60. What is install/uninstall testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-59` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-59`](/interviews/?lang=en&q=fund-59) |

**Expected answer**

Clean install, upgrade, downgrade, clean uninstall, permissions requested, data persisted or removed correctly.

**Key points**

- Version upgrade N-1 → N
- Silent install on enterprise
- Mobile: store vs sideload

**Interview tip**

Broken upgrade path affects retention.

---

<a id="fund-60"></a>
### 61. What is compliance testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-60` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-60`](/interviews/?lang=en&q=fund-60) |

**Expected answer**

Validates adherence to regulations — LGPD, HIPAA, PCI-DSS, SOX. Auditable checklists, formal evidence, controlled environments.

**Key points**

- QA + legal/compliance collaborate
- Audit test trail
- Synthetic data only

**Interview tip**

Finance/healthcare are highly valued.

---

<a id="fund-61"></a>
### 62. What is chaos engineering for QA?

| Field | Value |
| --- | --- |
| **ID** | `fund-61` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-61`](/interviews/?lang=en&q=fund-61) |

**Expected answer**

Inject controlled failures into prod/staging — kill instances, latency, packet loss — to validate resilience. QA defines experiments and success criteria.

**Key points**

- Netflix Chaos Monkey Principles
- Hypothesis-driven experiments
- Limited blast radius

**Interview tip**

Advanced shift-right — senior differential.

---

<a id="fund-62"></a>
### 63. How to prioritize automation with effort vs. effort matrix value?

| Field | Value |
| --- | --- |
| **ID** | `fund-62` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-62`](/interviews/?lang=en&q=fund-62) |

**Expected answer**

Value axis: frequency × risk × stability. Effort axis: complexity × potential flakiness. Automate the high value, low effort quadrant first.

**Key points**

- Quick wins quadrant first
- Manual for low value even if easy
- Review quarterly

**Interview tip**

Practical framework for “what to automate?”.

---

<a id="fund-63"></a>
### 64. What is a sandbox environment?

| Field | Value |
| --- | --- |
| **ID** | `fund-63` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-63`](/interviews/?lang=en&q=fund-63) |

**Expected answer**

Isolated environment for experimentation — fictitious data, with no impact on production. TestFlow is an example for QA practice.

**Key points**

- Resettable and reproducible
- Partial parity with prod OK
- Separate test secrets

**Interview tip**

Mention portals you practiced.

---

<a id="fund-64"></a>
### 65. What is test harness?

| Field | Value |
| --- | --- |
| **ID** | `fund-64` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-64`](/interviews/?lang=en&q=fund-64) |

**Expected answer**

Infrastructure that runs tests — runners, fixtures, reporting, CI integration. Framework + harness = reliable execution.

**Key points**

- JUnit, pytest, Mocha are harnesses
- Custom harness for specific needs
- Badly configured harness = flaky suite

**Interview tip**

Differentiate framework from harness.

---

<a id="fund-65"></a>
### 66. What is negative testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-65` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-65`](/interviews/?lang=en&q=fund-65) |

**Expected answer**

Validate that the system correctly rejects invalid inputs — clear errors, no crashes, no data corruption.

**Key points**

- Every input field deserves negatives
- User-friendly error messages
- Security: negatives = attack vectors

**Interview tip**

Positive-only suite is illusory coverage.

---

<a id="fund-66"></a>
### 67. What is end-to-end testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-66` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-66`](/interviews/?lang=en&q=fund-66) |

**Expected answer**

Validates complete flow through all layers — UI, API, DB, integrations — simulating real user journey.

**Key points**

- Few, stable, critical
- Top of the pyramid
- Practice E2E in the web/shop sandbox

**Interview tip**

Slow E2E — do not duplicate unit coverage.

---

<a id="fund-67"></a>
### 68. What is observability-driven testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-67` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-67`](/interviews/?lang=en&q=fund-67) |

**Expected answer**

Use logs, metrics, product traces to inform test cases and detect gaps. QA analyzes dashboards before planning regression.

**Key points**

- Datadog, Grafana, OpenTelemetry
- Synthetic + RUM complement
- Post-incident tests added

**Interview tip**

Shift-right with real data.

---

<a id="fund-68"></a>
### 69. What is QA engineer vs. SDET?

| Field | Value |
| --- | --- |
| **ID** | `fund-68` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-68`](/interviews/?lang=en&q=fund-68) |

**Expected answer**

QA Engineer: focus on strategy, manual, E2E automation, process. SDET: more code — frameworks, tools, CI, test infrastructure. Spectrum, not binary.

**Key points**

- Titles vary by company
- Both need to think about quality
- Roadmap in /roadmap/

**Interview tip**

Adapt response to the vacancy.

---

<a id="fund-69"></a>
### 70. What is test environment parity?

| Field | Value |
| --- | --- |
| **ID** | `fund-69` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-69`](/interviews/?lang=en&q=fund-69) |

**Expected answer**

How much staging mirrors prod — infrastructure, data, configs, integrations. High parity reduces "works in staging, fails in prod".

**Key points**

- 100% parity is expensive
- Document known differences
- Contract tests compensate for gaps

**Interview tip**

Communicate parity limitations honestly.

---

<a id="fund-70"></a>
### 71. What is canary release from a QA perspective?

| Field | Value |
| --- | --- |
| **ID** | `fund-70` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-70`](/interviews/?lang=en&q=fund-70) |

**Expected answer**

Deploy to subset of users/traffic — monitor errors, latency, business metrics before full rollout. QA defines smoke canary and thresholds.

**Key points**

- Automatic rollback if SLO violated
- Feature flag + canary combined
- Observe 30–60 min before 100%

**Interview tip**

QA in canary = active monitoring.

---

<a id="fund-71"></a>
### 72. How to build quality metrics dashboard?

| Field | Value |
| --- | --- |
| **ID** | `fund-71` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-71`](/interviews/?lang=en&q=fund-71) |

**Expected answer**

Metrics: escape rate, test pass rate, flakiness %, pipeline duration, coverage req, MTTR bugs. Visible to squad — not hidden.

**Key points**

- Leading vs lagging indicators
- Avoid metrics that gamify poorly
- Monthly review with squad

**Interview tip**

Concrete dashboard > buzzwords.

---

<a id="fund-72"></a>
### 73. What is pairwise vs. pairwise? orthogonal array testing?

| Field | Value |
| --- | --- |
| **ID** | `fund-72` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-72`](/interviews/?lang=en&q=fund-72) |

**Expected answer**

Both reduce combinations. Pairwise: all pairs of values ​​tested. Orthogonal arrays: systematic statistical design for N factors.

**Key points**

- Pairwise covers most interactions
- OA for factors > 5 with fixed budget
- Tools automatically generate cases

**Interview tip**

Combinatorial technique for complex configurations.

---

<a id="fund-73"></a>
### 74. What is retesting vs. retesting? regression?

| Field | Value |
| --- | --- |
| **ID** | `fund-73` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-73`](/interviews/?lang=en&q=fund-73) |

**Expected answer**

Retesting: rerun test that failed after fix — confirms fix. Regression: verify that the fix did not break other areas.

**Key points**

- Retest = narrow scope
- Regression = broad scope
- Both after bugfix

**Interview tip**

Confusing the two is a common mistake in juniors.

---

<a id="fund-74"></a>
### 75. What is test basis?

| Field | Value |
| --- | --- |
| **ID** | `fund-74` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-74`](/interviews/?lang=en&q=fund-74) |

**Expected answer**

Artifact used as a basis for deriving tests — requirements, user stories, design docs, code, regulations. The better the basis, the better the tests.

**Key points**

- Incomplete Basis = test gaps
- QA questions weak basis early
- Aligned versioning

**Interview tip**

Shift-left on the basis, not just execution.

---

<a id="fund-75"></a>
### 76. How do you evaluate a QA maturity model (TMMi, TMMI)?

| Field | Value |
| --- | --- |
| **ID** | `fund-75` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-75`](/interviews/?lang=en&q=fund-75) |

**Expected answer**

Models define maturity levels — ad hoc → managed → measured → optimized. A QA lead uses them to build an improvement roadmap with objective gaps.

**Key points**

- Do not seek level 5 overnight
- Honest assessment with squad
- Quick wins on current level

**Interview tip**

For lead/main vacancies.

---

<a id="fund-76"></a>
### 77. What is exploratory test charter template?

| Field | Value |
| --- | --- |
| **ID** | `fund-76` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-76`](/interviews/?lang=en&q=fund-76) |

**Expected answer**

Template: Explore [target] with [resources] to discover [risks] — timebox, notes, findings. Standardize exploration across QAs.

**Key points**

- Charter on ticket or session sheet
- Debrief checklist
- Metrics per charter

**Interview tip**

Template shows mature process.

---

<a id="fund-77"></a>
### 78. What is sign-off in QA?

| Field | Value |
| --- | --- |
| **ID** | `fund-77` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-77`](/interviews/?lang=en&q=fund-77) |

**Expected answer**

Formal approval that quality criteria were met for release. In agile, it can be checkbox in DoD + PO approval — not necessarily a heavy document.

**Key points**

- Documented residual risks
- Sign-off ≠ zero bugs
- Shared responsibility

**Interview tip**

QA recommends; stakeholder decides go/no-go.

---

<a id="fund-78"></a>
### 79. How does QA use TestRail in everyday life?

| Field | Value |
| --- | --- |
| **ID** | `fund-78` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-78`](/interviews/?lang=en&q=fund-78) |

**Expected answer**

Test case management — suites, runs, milestones, reports. Two-way Jira integration.

**Key points**

- Traceability to requirements
- Import/export cases
- Metrics: pass rate per run

**Interview tip**

Please cite real experience with TestRail if possible.

---

<a id="fund-79"></a>
### 80. What is TDD and what is its relevance to QA?

| Field | Value |
| --- | --- |
| **ID** | `fund-79` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-79`](/interviews/?lang=en&q=fund-79) |

**Expected answer**

Test-Driven Development — write failing test first, minimal code to pass, refactor. Dev practices; QA understands for collaboration.

**Key points**

- Red-Green-Refactor
- Unit level primarily
- QA reviews testability

**Interview tip**

Relate TDD to your workflow.

---

<a id="fund-80"></a>
### 81. What is BDD and what is its relevance to QA?

| Field | Value |
| --- | --- |
| **ID** | `fund-80` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-80`](/interviews/?lang=en&q=fund-80) |

**Expected answer**

Behavior-Driven Development — examples in Gherkin drive dev and test. Collaboration PO/Dev/QA.

**Key points**

- Practice /bdd/
- Not silver bullet
- Living documentation

**Interview tip**

Relate BDD to your workflow.

---

<a id="fund-81"></a>
### 82. Explain root cause analysis in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-81` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-81`](/interviews/?lang=en&q=fund-81) |

**Expected answer**

5 Whys technique, fishbone diagram — find systemic cause, not symptom.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-82"></a>
### 83. Explain test maturity in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-82` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-82`](/interviews/?lang=en&q=fund-82) |

**Expected answer**

Ad hoc → reactive → proactive → optimized levels — evaluate where the team is.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-83"></a>
### 84. Explain quality gatekeeper myth in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-83` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-83`](/interviews/?lang=en&q=fund-83) |

**Expected answer**

QA doesn’t block — it enables quality. Whole team responsible.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-84"></a>
### 85. Explain exploratory vs scripted ratio in QA context.

| Field | Value |
| --- | --- |
| **ID** | `fund-84` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-84`](/interviews/?lang=en&q=fund-84) |

**Expected answer**

Balance depends on risk, release cadence, automation coverage — not fixed formula.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-85"></a>
### 86. Explain test oracle problem in QA context.

| Field | Value |
| --- | --- |
| **ID** | `fund-85` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-85`](/interviews/?lang=en&q=fund-85) |

**Expected answer**

When expected output is difficult to define — metamorphic, sampling, human judgment.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-86"></a>
### 87. Explain ORacles heuristic in QA context.

| Field | Value |
| --- | --- |
| **ID** | `fund-86` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-86`](/interviews/?lang=en&q=fund-86) |

**Expected answer**

Consistency: compare versions. Reference: spec. Statistical: sample audit.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-87"></a>
### 88. Explain testing quadrants in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-87` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-87`](/interviews/?lang=en&q=fund-87) |

**Expected answer**

Agile testing quadrants — business facing, technology facing, support team vs critique product.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-88"></a>
### 89. Explain testing trophy in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-88` |
| **Category** | Fundamentals |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=fund-88`](/interviews/?lang=en&q=fund-88) |

**Expected answer**

Kent C. Dodds — static + unit + integration > E2E heavy for frontend.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-89"></a>
### 90. Explain ice cream cone anti-pattern in QA context.

| Field | Value |
| --- | --- |
| **ID** | `fund-89` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-89`](/interviews/?lang=en&q=fund-89) |

**Expected answer**

Too many E2E, too few units — slow fragile suite.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-90"></a>
### 91. Explain testing iceberg in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-90` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-90`](/interviews/?lang=en&q=fund-90) |

**Expected answer**

Visible tests vs hidden — monitoring, logs, analytics also validate quality.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-91"></a>
### 92. Explain pre-mortem in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-91` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-91`](/interviews/?lang=en&q=fund-91) |

**Expected answer**

Before release: imagine failure and list causes — generates preventive tests.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-92"></a>
### 93. Explain quality narrative in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-92` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-92`](/interviews/?lang=en&q=fund-92) |

**Expected answer**

Communicate quality for execs at risk/revenue terms — not just bug count.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-93"></a>
### 94. Explain defect clustering in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-93` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-93`](/interviews/?lang=en&q=fund-93) |

**Expected answer**

Bugs cluster in modules — Pareto 80/20 guide test allocation.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-94"></a>
### 95. Explain pesticide paradox in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-94` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-94`](/interviews/?lang=en&q=fund-94) |

**Expected answer**

Same tests repeated stop finding bugs — rotate, mutate, explore.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-95"></a>
### 96. Explain absence of errors fallacy in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-95` |
| **Category** | Fundamentals |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=fund-95`](/interviews/?lang=en&q=fund-95) |

**Expected answer**

No bugs found ≠ quality — wrong product possible.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-96"></a>
### 97. Explain early testing saves costs in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-96` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-96`](/interviews/?lang=en&q=fund-96) |

**Expected answer**

1-10-100 rule — fix in dev vs staging vs prod cost escalation.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-97"></a>
### 98. Explain independent testing in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-97` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-97`](/interviews/?lang=en&q=fund-97) |

**Expected answer**

Tester independent from dev team reduces bias — but placement also has value.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-98"></a>
### 99. Explain crowdtesting in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-98` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-98`](/interviews/?lang=en&q=fund-98) |

**Expected answer**

External testers at scale — complement internal QA for devices/locales.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-99"></a>
### 100. Explain beta feedback loop in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-99` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-99`](/interviews/?lang=en&q=fund-99) |

**Expected answer**

Channel beta user feedback to test cases — close the loop.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-100"></a>
### 101. Explain quality coaching in the context of QA.

| Field | Value |
| --- | --- |
| **ID** | `fund-100` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-100`](/interviews/?lang=en&q=fund-100) |

**Expected answer**

QA coaches team on quality practices — not only executes tests.

**Key points**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Interview tip**

Concept + practical application = strong response.

---

<a id="fund-101"></a>
### 102. How does QA contribute to observability?

| Field | Value |
| --- | --- |
| **ID** | `fund-101` |
| **Category** | Fundamentals |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=fund-101`](/interviews/?lang=en&q=fund-101) |

**Expected answer**

Defines synthetic checks, validates SLI dashboards, analyzes staging traces, proposes post-incident logs/assertions.

**Key points**

- Structured logs make debugging easier
- End-to-end ID correlation
- Runbooks for common alerts

**Interview tip**

Shift-right with QA ownership.

---

## Manual & Exploratory

<a id="manual-1"></a>
### 1. How do you write a test case?

| Field | Value |
| --- | --- |
| **ID** | `manual-1` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-1`](/interviews/?lang=en&q=manual-1) |

**Expected answer**

A test case documents preconditions, steps, input data, expected result, and postconditions. It should be clear, repeatable, and traceable to a requirement or user story.

**Key points**

- Unique ID, descriptive title, priority
- Atomic steps — one verb per action
- Objective, verifiable expected result
- Avoid reliance on tribal knowledge

**Interview tip**

Mention that overly detailed cases can limit exploration; balance with exploratory charters.

---

<a id="manual-2"></a>
### 2. What is exploratory testing and how does it differ from ad hoc testing?

| Field | Value |
| --- | --- |
| **ID** | `manual-2` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-2`](/interviews/?lang=en&q=manual-2) |

**Expected answer**

Exploratory testing simultaneously learns, designs, and executes tests — with a charter, timebox, and notes. Ad hoc is informal and unstructured. Exploratory is disciplined and produces a findings report.

**Key points**

- Charter: mission, scope, risks to investigate
- Session-based: timebox (e.g., 90 min) with debrief
- Heuristics: CRUD, SFDPOT, tours

**Interview tip**

Explain that exploratory complements automation — it finds edge cases scripts do not cover.

---

<a id="manual-3"></a>
### 3. How do you prioritize what to test with limited time?

| Field | Value |
| --- | --- |
| **ID** | `manual-3` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-3`](/interviews/?lang=en&q=manual-3) |

**Expected answer**

I use risk-based testing: business impact × probability of failure × usage frequency. Focus on critical flows, recently changed areas, fragile integrations, and defect history.

**Key points**

- Risk matrix: high impact + high probability first
- Smoke on critical happy paths
- Targeted regression on diff areas, not a blind full suite

**Interview tip**

Give an example: near Black Friday, prioritize checkout and payment over secondary settings.

---

<a id="manual-4"></a>
### 4. What is a testing checklist?

| Field | Value |
| --- | --- |
| **ID** | `manual-4` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-4`](/interviews/?lang=en&q=manual-4) |

**Expected answer**

Quick checklist for a feature or release — less detailed than a test case, more agile. Useful for smoke, sanity and guided exploration.

**Key points**

- Short, verifiable items
- Good for frequent releases
- Complements formal cases, does not replace critical regression

**Interview tip**

Example: login checklist — fields, validation, lockout, redirect.

---

<a id="manual-5"></a>
### 5. How do you document test evidence?

| Field | Value |
| --- | --- |
| **ID** | `manual-5` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-5`](/interviews/?lang=en&q=manual-5) |

**Expected answer**

Screenshots, recordings, logs, HAR files, request/response, timestamps and build version. Evidence must allow someone else to reproduce or understand the result without you present.

**Key points**

- Attach to Jira/Azure DevOps ticket
- Name files with date + scenario
- Short video > dozens of screenshots

**Interview tip**

Mention tools: Loom, ShareX, DevTools browser.

---

<a id="manual-6"></a>
### 6. What are testing heuristics (e.g. SFDPOT, CRUD)?

| Field | Value |
| --- | --- |
| **ID** | `manual-6` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-6`](/interviews/?lang=en&q=manual-6) |

**Expected answer**

Mnemonics that guide systematic exploration. SFDPOT: Structure, Function, Data, Platform, Operations, Time. CRUD: Create, Read, Update, Delete. Tours (FedEx, landmark) explore specific areas of the UI.

**Key points**

- Heuristics are not scripts — they are lenses
- James Bach and Cem Kaner popularized in the agile context
- Combine 2–3 heuristics per session

**Interview tip**

Show that exploration has a method, it is not "random clicking".

---

<a id="manual-7"></a>
### 7. How to conduct an exploratory testing session?

| Field | Value |
| --- | --- |
| **ID** | `manual-7` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-7`](/interviews/?lang=en&q=manual-7) |

**Expected answer**

Define charter (mission, scope, risks), timebox (60–90 min), execute with continuous notes, debrief at the end with findings, coverage achieved and follow-ups.

**Key points**

- Charter: "Explore checkout with invalid coupon and shipping edge cases"
- Notes: what you tested, what you didn’t test, suspicions
- Debrief with PO/dev if critical findings

**Interview tip**

Session-based test management (SBTM) is an internationally recognized term.

---

<a id="manual-8"></a>
### 8. What is pairwise testing?

| Field | Value |
| --- | --- |
| **ID** | `manual-8` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-8`](/interviews/?lang=en&q=manual-8) |

**Expected answer**

Combinatorial technique that tests pairs of variables rather than all combinations — reduces combinatorial explosion while maintaining good detection of interaction bugs.

**Key points**

- Ex.: browser × OS × language — tools generate pairs
- Does not replace specific business rules testing
- PICT, AllPairs are common generators

**Interview tip**

Use when many independent configurations exist.

---

<a id="manual-9"></a>
### 9. How to test location (i18n) manually?

| Field | Value |
| --- | --- |
| **ID** | `manual-9` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-9`](/interviews/?lang=en&q=manual-9) |

**Expected answer**

Validate translated strings, date/currency/number formats, layout with long texts (German), RTL if applicable, pluralization and language fallback.

**Key points**

- Change locale in the app or Accept-Language header
- Pseudo-localization detects hardcoded strings
- Practice on sandbox /i18n/

**Interview tip**

Common bug: "Hello " + name concatenation breaks in languages ​​with different order.

---

<a id="manual-10"></a>
### 10. How to put together an exploratory testing strategy for release?

| Field | Value |
| --- | --- |
| **ID** | `manual-10` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-10`](/interviews/?lang=en&q=manual-10) |

**Expected answer**

Map diff risk areas, allocate charters per tester, parallel timebox, consolidate findings in triage, prioritize retesting of fixes. Complements automation — not competes.

**Key points**

- Risk × recent change × bug history
- Rotating charters to avoid bias
- Metrics: findings per hour, severity, uncovered areas

**Interview tip**

For critical release, combine guided tour + free exploration.

---

<a id="manual-11"></a>
### 11. What is UAT and what is the role of QA?

| Field | Value |
| --- | --- |
| **ID** | `manual-11` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-11`](/interviews/?lang=en&q=manual-11) |

**Expected answer**

User Acceptance Testing validates that the system meets business needs — conducted by end users or POs. QA facilitates environment, data, supporting scripts, feedback triage, and regression post-adjustments.

**Key points**

- UAT ≠ Functional QA — different perspective
- QA prepares realistic business scenarios
- Document formal sign-off

**Interview tip**

QA does not "sign off" on UAT alone — business user signs off.

---

<a id="manual-12"></a>
### 12. How to test cross-browser compatibility?

| Field | Value |
| --- | --- |
| **ID** | `manual-12` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-12`](/interviews/?lang=en&q=manual-12) |

**Expected answer**

Set supported matrix (Chrome, Firefox, Safari, Edge × versions). Prioritize critical flows. Use BrowserStack/Sauce for coverage; manual for real Safari/iOS when possible.

**Key points**

- CSS/JS differences, date pickers, file upload
- Mobile viewport + desktop
- Multi-browser automation: Playwright projects

**Interview tip**

Don't test every browser for every scenario — risk-based matrix.

---

<a id="manual-13"></a>
### 13. What is error guessing?

| Field | Value |
| --- | --- |
| **ID** | `manual-13` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-13`](/interviews/?lang=en&q=manual-13) |

**Expected answer**

Experience-based technique to anticipate where software fails — null fields, division by zero, concurrency, timeout, double submit. Complements formal techniques.

**Key points**

- Bug history in the area informs guesses
- List of "things that always break": pagination, sort, upload
- Experienced ≠ ad hoc — document discovered scenarios

**Interview tip**

Convert good hunches into automated cases later.

---

<a id="manual-14"></a>
### 14. How to validate requirements before testing?

| Field | Value |
| --- | --- |
| **ID** | `manual-14` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-14`](/interviews/?lang=en&q=manual-14) |

**Expected answer**

User stories review: testable criteria, completeness, consistency, dependencies, NFRs. Question ambiguities in refinement — cheaper than a late bug.

**Key points**

- INVEST for stories
- Questions: "What happens if…?", "What error message?"
- Prototype negative cases early

**Interview tip**

Proactive QA in refinement makes a difference in interviews.

---

<a id="manual-15"></a>
### 15. How to balance documentation vs. speed in Agile?

| Field | Value |
| --- | --- |
| **ID** | `manual-15` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-15`](/interviews/?lang=en&q=manual-15) |

**Expected answer**

Document the minimum value: acceptance criteria, critical cases, summary exploratory charters, automation as living documentation. Avoid 100-page test plans that no one reads.

**Key points**

- Living documentation: BDD features, tests README
- Confluence/wiki for quality decisions
- Retrospective adjusts doc level

**Interview tip**

Well-appointed automation replaces hundreds of repetitive manual cases.

---

<a id="manual-16"></a>
### 16. How to test offline/intermittently on mobile?

| Field | Value |
| --- | --- |
| **ID** | `manual-16` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-16`](/interviews/?lang=en&q=manual-16) |

**Expected answer**

Airplane mode, network throttling, sync when reconnecting, conflict resolution, user messages, cache integrity.

**Key points**

- Charles Proxy to simulate 3G/loss
- Background/foreground transitions
- Offline PWA on /mobile/

**Interview tip**

User on the subway is a real scenario — not edge case.

---

<a id="manual-17"></a>
### 17. What to check in the app release (App Store/Play Store)?

| Field | Value |
| --- | --- |
| **ID** | `manual-17` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-17`](/interviews/?lang=en&q=manual-17) |

**Expected answer**

Metadata, screenshots, permissions, privacy policy, version code, release notes, staged rollout, crash-free rate monitor post-launch.

**Key points**

- TestFlight/Internal testing before prod
- Phased rollout 10% → 100%
- Hotfix path prepared

**Interview tip**

Store rejection due to undeclared permission is avoidable.

---

<a id="manual-18"></a>
### 18. How to test push notifications?

| Field | Value |
| --- | --- |
| **ID** | `manual-18` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-18`](/interviews/?lang=en&q=manual-18) |

**Expected answer**

Foreground/background/killed reception, tap action, deep link, permission prompt, opt-out, custom payload, rate limit.

**Key points**

- FCM/APNs sandbox environment
- Don't spam in testing — use test segment
- Badge count iOS

**Interview tip**

Notification can be single link with promo — test journey.

---

<a id="manual-19"></a>
### 19. How to test biometrics (Face ID / fingerprint)?

| Field | Value |
| --- | --- |
| **ID** | `manual-19` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-19`](/interviews/?lang=en&q=manual-19) |

**Expected answer**

Simulators have biometric toggle; validate PIN fallback, lockout, change biometric mid-flow, error states.

**Key points**

- Never real biometric in CI
- Secure enclave behavior device-only
- Accessibility: alternative authentication

**Interview tip**

Regulated apps (bank) require extensive scenarios.

---

<a id="manual-20"></a>
### 20. How to test cookies and consent (LGPD/GDPR)?

| Field | Value |
| --- | --- |
| **ID** | `manual-20` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-20`](/interviews/?lang=en&q=manual-20) |

**Expected answer**

Banner appears, opt-in/out works, non-essential cookies blocked before consent, preference persistence, analytics respecting choice.

**Key points**

- EU region vs BR behavior
- Re-open preferences link
- No pre-checked boxes

**Interview tip**

Compliance bug can generate a fine — high severity.

---

<a id="manual-21"></a>
### 21. What to test in transactional email?

| Field | Value |
| --- | --- |
| **ID** | `manual-21` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-21`](/interviews/?lang=en&q=manual-21) |

**Expected answer**

Receipt, subject, links work, correct personalization, unsubscribe, spam score, mobile rendering, language. Mailhog/Mailtrap in test env.

**Key points**

- Reset password flow end-to-end
- Do not send real email in automated test
- Timing: email within SLA

**Interview tip**

Expired link in email = support ticket guaranteed.

---

<a id="manual-22"></a>
### 22. How to test registration form?

| Field | Value |
| --- | --- |
| **ID** | `manual-22` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-22`](/interviews/?lang=en&q=manual-22) |

**Expected answer**

Validate mandatory fields, formats (email, CPF), password confirmation, error messages, double submit, persistence, email confirmation if applicable.

**Key points**

- Boundary: password min/max length
- SQL injection in text fields
- Tab order and a11y

**Interview tip**

Form is classic junior interview.

---

<a id="manual-23"></a>
### 23. How to test login flow?

| Field | Value |
| --- | --- |
| **ID** | `manual-23` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-23`](/interviews/?lang=en&q=manual-23) |

**Expected answer**

Valid/invalid credentials, lockout after N attempts, remember me, logout, session expired, post-login redirect, OAuth social login.

**Key points**

- Sandbox web portals
- Cookie/session inspection
- Concurrent sessions

**Interview tip**

Broken login = total blocker.

---

<a id="manual-24"></a>
### 24. How to test search/search?

| Field | Value |
| --- | --- |
| **ID** | `manual-24` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-24`](/interviews/?lang=en&q=manual-24) |

**Expected answer**

Valid term, empty, special chars, SQL injection, no results, pagination results, sort, combined filters, performance with many results.

**Key points**

- Unicode and emoji in search
- Autocomplete suggestions
- Case sensitivity

**Interview tip**

Poorly tested search frustrates users.

---

<a id="manual-25"></a>
### 25. How to test shopping cart?

| Field | Value |
| --- | --- |
| **ID** | `manual-25` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-25`](/interviews/?lang=en&q=manual-25) |

**Expected answer**

Add/remove items, quantity, session persistence, coupon, shipping, taxes, out of stock mid-checkout, abandon cart.

**Key points**

- Practice /shop/ sandbox
- Race: last item in stock
- Price changes during checkout

**Interview tip**

Classic e-commerce — master scenarios.

---

<a id="manual-26"></a>
### 26. How to test payment (without real card)?

| Field | Value |
| --- | --- |
| **ID** | `manual-26` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-26`](/interviews/?lang=en&q=manual-26) |

**Expected answer**

Sandbox gateways (Stripe test mode), test cards, 3DS flow, declined card, refund, webhook confirmation, idempotency.

**Key points**

- Never real card in test env
- Webhook delay and retry
- Currency and rounding

**Interview tip**

PCI: never log full PAN.

---

<a id="manual-27"></a>
### 27. How to test file uploads?

| Field | Value |
| --- | --- |
| **ID** | `manual-27` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-27`](/interviews/?lang=en&q=manual-27) |

**Expected answer**

Allowed/blocked types, max size, multiple files, cancel upload, virus scan, preview, filename special chars.

**Key points**

- Sandbox /files/
- Empty file, corrupted file
- Concurrent uploads

**Interview tip**

Upload is attack surface — negative tests.

---

<a id="manual-28"></a>
### 28. How to test pagination?

| Field | Value |
| --- | --- |
| **ID** | `manual-28` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-28`](/interviews/?lang=en&q=manual-28) |

**Expected answer**

First/prev/next/last page, page size change, total count accuracy, empty page, page beyond max, URL params persistence.

**Key points**

- Classic off-by-one
- Sort + pagination interaction
- Performance page 1000

**Interview tip**

Pagination breaks in edge cases constantly.

---

<a id="manual-29"></a>
### 29. How to test sorting?

| Field | Value |
| --- | --- |
| **ID** | `manual-29` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-29`](/interviews/?lang=en&q=manual-29) |

**Expected answer**

Sort asc/desc by column, multi-column sort, sort + filter, null position values, stable sort, default sort.

**Key points**

- Numeric vs alphabetic sort
- Locale-aware sort
- Sort indicator UI

**Interview tip**

Wrong sort = "wrong" data for user.

---

<a id="manual-30"></a>
### 30. How to test filters?

| Field | Value |
| --- | --- |
| **ID** | `manual-30` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-30`](/interviews/?lang=en&q=manual-30) |

**Expected answer**

Single filter, combined filters, clear filters, no results, filter persistence URL/state, filter + pagination.

**Key points**

- Filter overlap edge cases
- Date range filters timezone
- Performance many filters

**Interview tip**

Complex filters = combinatorial matrix.

---

<a id="manual-31"></a>
### 31. How to test in-app notifications?

| Field | Value |
| --- | --- |
| **ID** | `manual-31` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-31`](/interviews/?lang=en&q=manual-31) |

**Expected answer**

Trigger conditions, dismiss, mark read, badge count, real-time vs poll, permission prompt, history page.

**Key points**

- WebSocket vs polling
- Notification overflow
- Cross-tab sync

**Interview tip**

Related to /ws/ sandbox.

---

<a id="manual-32"></a>
### 32. How to test drag and drop?

| Field | Value |
| --- | --- |
| **ID** | `manual-32` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-32`](/interviews/?lang=en&q=manual-32) |

**Expected answer**

Valid drag, drop zones, cancel drag, touch devices, keyboard alternative (a11y), reorder lists.

**Key points**

- HTML5 DnD vs library
- Mobile drag gestures
- Undo after reorder

**Interview tip**

DnD is often a11y problem.

---

<a id="manual-33"></a>
### 33. How to test date/time pickers?

| Field | Value |
| --- | --- |
| **ID** | `manual-33` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-33`](/interviews/?lang=en&q=manual-33) |

**Expected answer**

Timezone handling, DST transition, min/max date, invalid manual input, locale format, keyboard entry.

**Key points**

- UTC storage vs local display
- Leap year Feb 29
- Past date blocked for booking

**Interview tip**

Datetime bugs are subtle — always test TZ.

---

<a id="manual-34"></a>
### 34. How to test competition manually?

| Field | Value |
| --- | --- |
| **ID** | `manual-34` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-34`](/interviews/?lang=en&q=manual-34) |

**Expected answer**

Two tabs/users editing the same resource, double submit, race on last inventory item. Reproduce timing-sensitive bugs.

**Key points**

- Two incognito browser sessions
- Network throttling increases race window
- Document exact steps

**Interview tip**

Tough competition — combine manual + load test.

---

<a id="manual-35"></a>
### 35. How to test links and navigation?

| Field | Value |
| --- | --- |
| **ID** | `manual-35` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-35`](/interviews/?lang=en&q=manual-35) |

**Expected answer**

Internal/external links, broken links, back button, breadcrumbs, deep links, 404 page, redirect chains.

**Key points**

- Link checker tools
- target=_blank security
- Navigation state preserved

**Interview tip**

404 in critical flow = bad UX.

---

<a id="manual-36"></a>
### 36. How to test responsiveness?

| Field | Value |
| --- | --- |
| **ID** | `manual-36` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-36`](/interviews/?lang=en&q=manual-36) |

**Expected answer**

Mobile/tablet/desktop breakpoints, orientation, touch targets, hamburger menu, unwanted horizontal scrolling.

**Key points**

- DevTools device mode + real device
- Sandbox /mobile/
- Content reflow

**Interview tip**

Responsive ≠ mobile app testing.

---

<a id="manual-37"></a>
### 37. How to test data tables?

| Field | Value |
| --- | --- |
| **ID** | `manual-37` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-37`](/interviews/?lang=en&q=manual-37) |

**Expected answer**

Column headers, sort, filter, row selection, bulk actions, empty state, loading state, export CSV.

**Key points**

- Large dataset performance
- Sticky header scroll
- Accessibility table markup

**Interview tip**

Data grids are complex — focus on edge cases.

---

<a id="manual-38"></a>
### 38. How to test modals and dialogs?

| Field | Value |
| --- | --- |
| **ID** | `manual-38` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-38`](/interviews/?lang=en&q=manual-38) |

**Expected answer**

Open/close ESC, click outside, focus trap, scroll lock, nested modals, confirm/cancel actions.

**Key points**

- Focus returns to trigger
- Screen reader announcement
- Z-index stacking

**Interview tip**

Modal trap is common a11y bug.

---

<a id="manual-39"></a>
### 39. How to test tooltips and popovers?

| Field | Value |
| --- | --- |
| **ID** | `manual-39` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-39`](/interviews/?lang=en&q=manual-39) |

**Expected answer**

Hover trigger, keyboard focus, content accuracy, position viewport edge, dismiss behavior.

**Key points**

- Touch devices: tap instead hover
- Long content truncation
- Dynamic content update

**Interview tip**

Hover-only = inaccessible on mobile.

---

<a id="manual-40"></a>
### 40. How to test autocomplete/typeahead?

| Field | Value |
| --- | --- |
| **ID** | `manual-40` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-40`](/interviews/?lang=en&q=manual-40) |

**Expected answer**

Debounce, min chars, no results, special chars, select item, keyboard nav, API error handling.

**Key points**

- XSS in suggestions
- Performance large dataset
- Recent searches

**Interview tip**

Slow autocomplete frustrates users.

---

<a id="manual-41"></a>
### 41. How to conduct bug bash/testathon?

| Field | Value |
| --- | --- |
| **ID** | `manual-41` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-41`](/interviews/?lang=en&q=manual-41) |

**Expected answer**

Organize timeboxed session with everyone on the team testing area — diversity of perspectives finds unique bugs. QA makes it easier, triage findings later.

**Key points**

- Optional gamification prize
- Charter per participant
- Consolidate duplicates

**Interview tip**

Bug bash before major release.

---

<a id="manual-42"></a>
### 42. How to test without formal requirements?

| Field | Value |
| --- | --- |
| **ID** | `manual-42` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-42`](/interviews/?lang=en&q=manual-42) |

**Expected answer**

Exploratory charter, reverse engineer competitor prod, talk to CS/support, analyze analytics, infer from code/API docs.

**Key points**

- Document assumptions
- Validate with PO later
- Greater risk — communicate

**Interview tip**

Startup reality — Adaptive QA.

---

<a id="manual-43"></a>
### 43. How to test data export/import?

| Field | Value |
| --- | --- |
| **ID** | `manual-43` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-43`](/interviews/?lang=en&q=manual-43) |

**Expected answer**

Correct format, UTF-8 encoding, large files, invalid import, partial import rollback, column mapping.

**Key points**

- Excel CSV delimiter locale
- PII in export audit
- Import duplicate handling

**Interview tip**

Import corrupts DB if poorly tested.

---

<a id="manual-44"></a>
### 44. How to test permissions/roles (manual)?

| Field | Value |
| --- | --- |
| **ID** | `manual-44` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-44`](/interviews/?lang=en&q=manual-44) |

**Expected answer**

Role × action matrix — admin can, regular user cannot, guest read-only. UI hiding ≠ security — test API too.

**Key points**

- Horizontal privilege escalation
- Role change mid-session
- Default least privilege

**Interview tip**

UI hides button but exposed API = bug.

---

<a id="manual-45"></a>
### 45. How to test error messages?

| Field | Value |
| --- | --- |
| **ID** | `manual-45` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-45`](/interviews/?lang=en&q=manual-45) |

**Expected answer**

Clarity, actionable, no user stack trace, i18n, consistent tone, error code for support.

**Key points**

- Generic vs specific errors
- Security: do not reveal whether email exists
- Retry guidance

**Interview tip**

Bad error messages generate support tickets.

---

<a id="manual-46"></a>
### 46. How to test infinite scroll?

| Field | Value |
| --- | --- |
| **ID** | `manual-46` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-46`](/interviews/?lang=en&q=manual-46) |

**Expected answer**

Load more on scroll, end of list, performance many items, scroll position restore back nav, empty state.

**Key points**

- Memory leak long session
- Duplicate items on reload
- Scroll jump on insert

**Interview tip**

Infinite scroll = performance + UX test.

---

<a id="manual-47"></a>
### 47. How to test multi-step wizard?

| Field | Value |
| --- | --- |
| **ID** | `manual-47` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-47`](/interviews/?lang=en&q=manual-47) |

**Expected answer**

Next/back navigation, data persistence between steps, validation per step, skip optional steps, abandon mid-flow.

**Key points**

- Browser refresh mid-wizard
- Edit previous step
- Summary review step

**Interview tip**

Wizard state loss = abandonment.

---

<a id="manual-48"></a>
### 48. How to test preview mode?

| Field | Value |
| --- | --- |
| **ID** | `manual-48` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-48`](/interviews/?lang=en&q=manual-48) |

**Expected answer**

Draft vs published content, preview URL token, permissions who can preview, changes not visible until published.

**Key points**

- Share preview link expiration
- SEO: noindex preview
- Cache invalidation on publish

**Interview tip**

Poorly tested CMS preview leaks content.

---

<a id="manual-49"></a>
### 49. How to create test ideas from a user journey map?

| Field | Value |
| --- | --- |
| **ID** | `manual-49` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-49`](/interviews/?lang=en&q=manual-49) |

**Expected answer**

Map touchpoints, emotions, pain points — each pain point becomes an exploratory charter. Connects QA to UX/business.

**Key points**

- Journey map workshop with PO/UX
- Prioritize critical pain points
- Metrics: task success rate

**Interview tip**

Shows a holistic view of quality.

---

<a id="manual-50"></a>
### 50. How to test copy to clipboard?

| Field | Value |
| --- | --- |
| **ID** | `manual-50` |
| **Category** | Manual & Exploratory |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=manual-50`](/interviews/?lang=en&q=manual-50) |

**Expected answer**

Copy action, pasted content correct, permission prompt browser, fallback if unsupported, feedback toast.

**Key points**

- Secure context HTTPS required
- Format preserved plain vs rich
- Accessibility announcement

**Interview tip**

It seems trivial — edge cases exist.

---

<a id="manual-51"></a>
### 51. How to test dark mode/theme toggle?

| Field | Value |
| --- | --- |
| **ID** | `manual-51` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-51`](/interviews/?lang=en&q=manual-51) |

**Expected answer**

Toggle persistence, all components styled, contrast ratios, images/icons, system preference sync, flash on load.

**Key points**

- FOUC theme switch
- Charts and third-party widgets
- Email templates separate

**Interview tip**

Dark mode incomplete = visual bugs.

---

<a id="manual-52"></a>
### 52. How to test rich text editor?

| Field | Value |
| --- | --- |
| **ID** | `manual-52` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-52`](/interviews/?lang=en&q=manual-52) |

**Expected answer**

Formatting, paste from Word, embed images, XSS in content, undo/redo, maxlength, save/load HTML.

**Key points**

- Sanitization on display
- Collaborative editing conflicts
- Accessibility toolbar

**Interview tip**

WYSIWYG = XSS surface.

---

<a id="manual-53"></a>
### 53. How to apply tours heuristics (FCUBED, etc.)?

| Field | Value |
| --- | --- |
| **ID** | `manual-53` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-53`](/interviews/?lang=en&q=manual-53) |

**Expected answer**

Tours: config tour, landmark tour, menu tour — each explores a different dimension of the app systematically.

**Key points**

- FedEx tour: complete CRUD
- Landmark: browse only by logos/icons
- Document coverage per tour

**Interview tip**

Named heuristics show exploratory expertise.

---

<a id="manual-54"></a>
### 54. How to test maps and geolocation?

| Field | Value |
| --- | --- |
| **ID** | `manual-54` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-54`](/interviews/?lang=en&q=manual-54) |

**Expected answer**

Permission prompt, location accuracy, mock GPS, offline maps, marker clustering, geofencing.

**Key points**

- Mock location dev tools
- Privacy: location not stored excess
- Different map providers

**Interview tip**

LGPD: consent for location.

---

<a id="manual-55"></a>
### 55. How to test chat/messaging features?

| Field | Value |
| --- | --- |
| **ID** | `manual-55` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-55`](/interviews/?lang=en&q=manual-55) |

**Expected answer**

Send/receive, typing indicator, read receipts, attachments, offline queue, notification, history pagination.

**Key points**

- Real-time delivery order
- Message edit/delete
- End-to-end encryption if claimed

**Interview tip**

Messaging = stateful + real-time complexity.

---

<a id="manual-56"></a>
### 56. How to test e-commerce checkout?

| Field | Value |
| --- | --- |
| **ID** | `manual-56` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-56`](/interviews/?lang=en&q=manual-56) |

**Expected answer**

Validate cart, address, shipping, tax, payment, confirmation and email — including abandonment and retry.

**Key points**

- Practice /shop/
- Promo codes and limits
- Zero inventory mid-checkout

**Interview tip**

Use risk-based approach — happy path + negatives + NFRs.

---

<a id="manual-57"></a>
### 57. Which edge cases are critical in e-commerce checkout?

| Field | Value |
| --- | --- |
| **ID** | `manual-57` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-57`](/interviews/?lang=en&q=manual-57) |

**Expected answer**

Map invalid states, competition, timeout, permissions and specific e-commerce checkout boundary data.

**Key points**

- List 5+ concrete edge cases
- Prioritize by business impact
- Automate critical regression

**Interview tip**

Specific edge cases > generic list.

---

<a id="manual-58"></a>
### 58. How to test SaaS onboarding?

| Field | Value |
| --- | --- |
| **ID** | `manual-58` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-58`](/interviews/?lang=en&q=manual-58) |

**Expected answer**

Wizard signup, trial, feature discovery, upgrade prompt, downgrade — first-run experience critical for retention.

**Key points**

- Empty state UX
- Skip steps and summarize
- Analytics funnel alignment

**Interview tip**

Use risk-based approach — happy path + negatives + NFRs.

---

<a id="manual-59"></a>
### 59. Which edge cases are critical in SaaS onboarding?

| Field | Value |
| --- | --- |
| **ID** | `manual-59` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-59`](/interviews/?lang=en&q=manual-59) |

**Expected answer**

Map invalid states, concurrency, timeout, permissions, and boundary data specific to SaaS onboarding.

**Key points**

- List 5+ concrete edge cases
- Prioritize by business impact
- Automate critical regression

**Interview tip**

Specific edge cases > generic list.

---

<a id="manual-60"></a>
### 60. How to test admin dashboard?

| Field | Value |
| --- | --- |
| **ID** | `manual-60` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-60`](/interviews/?lang=en&q=manual-60) |

**Expected answer**

CRUD entities, bulk actions, audit log, permissions, export — admin area often least tested.

**Key points**

- Admin ≠ superuser always
- Destructive action confirmation
- Pagination large datasets

**Interview tip**

Use risk-based approach — happy path + negatives + NFRs.

---

<a id="manual-61"></a>
### 61. Which edge cases are critical in admin dashboard?

| Field | Value |
| --- | --- |
| **ID** | `manual-61` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-61`](/interviews/?lang=en&q=manual-61) |

**Expected answer**

Map invalid states, concurrency, timeout, permissions and specific boundary data from admin dashboard.

**Key points**

- List 5+ concrete edge cases
- Prioritize by business impact
- Automate critical regression

**Interview tip**

Specific edge cases > generic list.

---

<a id="manual-62"></a>
### 62. How to test reporting module?

| Field | Value |
| --- | --- |
| **ID** | `manual-62` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-62`](/interviews/?lang=en&q=manual-62) |

**Expected answer**

Data filters, aggregations, export PDF/CSV, timezone, empty data, performance with years of history.

**Key points**

- Correct totals vs sum rows
- Drill-down navigation
- Print layout

**Interview tip**

Use risk-based approach — happy path + negatives + NFRs.

---

<a id="manual-63"></a>
### 63. Which edge cases are critical in reporting module?

| Field | Value |
| --- | --- |
| **ID** | `manual-63` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-63`](/interviews/?lang=en&q=manual-63) |

**Expected answer**

Map invalid states, concurrency, timeout, permissions, and reporting module-specific boundary data.

**Key points**

- List 5+ concrete edge cases
- Prioritize by business impact
- Automate critical regression

**Interview tip**

Specific edge cases > generic list.

---

<a id="manual-64"></a>
### 64. How to test notification preferences?

| Field | Value |
| --- | --- |
| **ID** | `manual-64` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-64`](/interviews/?lang=en&q=manual-64) |

**Expected answer**

Opt-in/out by channel (email, SMS, push), frequency, one-click unsubscribe, legal compliance.

**Key points**

- Default preferences GDPR
- Sync across devices
- Immediate effect after save

**Interview tip**

Use risk-based approach — happy path + negatives + NFRs.

---

<a id="manual-65"></a>
### 65. Which edge cases are critical in notification preferences?

| Field | Value |
| --- | --- |
| **ID** | `manual-65` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-65`](/interviews/?lang=en&q=manual-65) |

**Expected answer**

Map invalid states, concurrency, timeout, permissions, and notification preferences specific boundary data.

**Key points**

- List 5+ concrete edge cases
- Prioritize by business impact
- Automate critical regression

**Interview tip**

Specific edge cases > generic list.

---

<a id="manual-66"></a>
### 66. How does QA use Charles Proxy in everyday life?

| Field | Value |
| --- | --- |
| **ID** | `manual-66` |
| **Category** | Manual & Exploratory |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=manual-66`](/interviews/?lang=en&q=manual-66) |

**Expected answer**

HTTP proxy — inspect/modify traffic, throttle, SSL proxy. Debug mobile and web API calls.

**Key points**

- Local/remote map
- Breakpoints on requests
- Export HAR for bug report

**Interview tip**

Please quote real experience with Charles Proxy if possible.

---

<a id="manual-67"></a>
### 67. How to test cancellation/refund flow?

| Field | Value |
| --- | --- |
| **ID** | `manual-67` |
| **Category** | Manual & Exploratory |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=manual-67`](/interviews/?lang=en&q=manual-67) |

**Expected answer**

Cancel order, refund payment, inventory restore, email notification, partial refund, idempotency double-click cancel.

**Key points**

- Financial reconciliation
- Webhook payment provider
- Practice /shop/ checkout

**Interview tip**

Reverse financial flows are high risk.

---

## Automation

<a id="auto-1"></a>
### 1. Why automate tests? When should you NOT automate?

| Field | Value |
| --- | --- |
| **ID** | `auto-1` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-1`](/interviews/?lang=en&q=auto-1) |

**Expected answer**

Automation provides fast, repeatable feedback, reduces manual regression, and frees QA for exploration. Do not automate what changes too often, has low ROI, depends on human judgment, or has unstable UI without a wait strategy.

**Key points**

- Automate: stable regression, APIs, critical smoke, contracts
- Avoid: experimental features, one-off tests, subjective visual validation without a baseline
- Automation is code — it requires maintenance

**Interview tip**

Cite the pyramid: do not start by automating only fragile E2E.

---

<a id="auto-2"></a>
### 2. What is the Page Object Model (POM)?

| Field | Value |
| --- | --- |
| **ID** | `auto-2` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-2`](/interviews/?lang=en&q=auto-2) |

**Expected answer**

POM encapsulates page/screen elements and actions in a class or module. Tests call high-level methods ("loginAsUser") instead of scattered selectors — reducing duplication and easing maintenance when the UI changes.

**Key points**

- One page object per screen or significant component
- Stable selectors: data-testid > role > text
- Whether to mix business assertions inside the page object depends on the team

**Interview tip**

Mention Cypress/Playwright support pages at /cypress/ and /playwright/.

---

<a id="auto-3"></a>
### 3. How do you choose stable selectors for web automation?

| Field | Value |
| --- | --- |
| **ID** | `auto-3` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-3`](/interviews/?lang=en&q=auto-3) |

**Expected answer**

Prioritize test-dedicated attributes (data-testid), ARIA roles, and accessible labels. Avoid fragile XPath, generated CSS classes, and indexes. Selectors should survive minor visual refactors.

**Key points**

- data-testid: explicit, stable, recommended by the sandbox
- getByRole + name: aligns with a11y
- Avoid: nth-child, dynamic IDs, text that changes with i18n

**Interview tip**

Practice on /web/ and /stability/ — the Flaky Lab shows the opposite of what you want.

---

<a id="auto-4"></a>
### 4. What is a flaky test and how do you handle it?

| Field | Value |
| --- | --- |
| **ID** | `auto-4` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-4`](/interviews/?lang=en&q=auto-4) |

**Expected answer**

A flaky test passes and fails intermittently without code changes — usually due to timing, data, environment, or external dependencies. Address the root cause: explicit waits, data isolation, retry only as a last resort, quarantine with a ticket.

**Key points**

- Never "just rerun" without investigating
- Reproduce locally, add logs, reduce parallelism
- Flakiness metrics in CI; block merge if above threshold

**Interview tip**

Reference /stability/ with 8 intentional instability patterns.

---

<a id="auto-5"></a>
### 5. Explain the test pyramid and trade-offs of each layer.

| Field | Value |
| --- | --- |
| **ID** | `auto-5` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-5`](/interviews/?lang=en&q=auto-5) |

**Expected answer**

Base: many unit tests (fast, cheap, local feedback). Middle: integration/API/component. Top: few E2E (slow, fragile, high confidence value). Inverting the pyramid (ice cream cone) yields a slow, unstable suite.

**Key points**

- Unit: pure logic, mocks, milliseconds of execution
- API/integration: contracts, database, queues — good ROI
- E2E: critical user journeys — smoke + happy path

**Interview tip**

Deep-link /pyramid/?layer=e2e in your answer if you are in a live technical interview.

---

<a id="auto-6"></a>
### 6. How do you structure an automation framework from scratch?

| Field | Value |
| --- | --- |
| **ID** | `auto-6` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-6`](/interviews/?lang=en&q=auto-6) |

**Expected answer**

Define layers (specs, pages, fixtures, helpers, config), naming conventions, data management, reporting, CI integration, and ownership. Choose a stack aligned with the team (Cypress, Playwright, pytest). Document how to run locally and in the pipeline.

**Key points**

- Config per environment via env vars, never secrets in the repo
- Fixtures/factories for deterministic data
- Tags for smoke vs. regression
- Parallelism and artifacts (screenshot, trace) on failure

**Interview tip**

Mention SOLID applied to test code — DRY without over-abstraction.

---

<a id="auto-7"></a>
### 7. What is the difference between Cypress and Selenium?

| Field | Value |
| --- | --- |
| **ID** | `auto-7` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-7`](/interviews/?lang=en&q=auto-7) |

**Expected answer**

Cypress runs in-browser with fluent API, auto-wait, time travel — ideal for modern web apps, but limited to JS and the same origin in some cases. Selenium WebDriver is multi-language, multi-browser, W3C standard — more flexible, more verbose.

**Key points**

- Cypress: Excellent DX, easy debugging, component testing
- Selenium: Grid, mobile via Appium, legacy enterprise
- Playwright competes in both worlds today

**Interview tip**

Sandbox has /cypress/ and /playwright/ — cite real experience.

---

<a id="auto-8"></a>
### 8. What is a fixture in automated testing?

| Field | Value |
| --- | --- |
| **ID** | `auto-8` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-8`](/interviews/?lang=en&q=auto-8) |

**Expected answer**

Data or state prepared before testing — user logged in, product in cart, API mock. Ensures isolation and repeatability. Setup/teardown or beforeEach/afterEach hooks.

**Key points**

- Fixture ≠ hardcode in test
- Factory pattern for creating entities
- Clear state after testing — DB, cache, cookies

**Interview tip**

Cypress cy.fixture() and Playwright test fixtures are examples.

---

<a id="auto-9"></a>
### 9. What does headless browser mean?

| Field | Value |
| --- | --- |
| **ID** | `auto-9` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-9`](/interviews/?lang=en&q=auto-9) |

**Expected answer**

Browser without graphical UI — used in CI for speed and displayless servers. Chromium, Firefox and WebKit have headless mode. Behavior must be the same as headed; exceptions exist (PDF, some codecs).

**Key points**

- CI runs headless by default
- Local debug: headed + slowMo
- Screenshots/traces make up for lack of UI

**Interview tip**

If test passes headed and fails headless, investigate timing/viewport.

---

<a id="auto-10"></a>
### 10. How to mock APIs in E2E tests?

| Field | Value |
| --- | --- |
| **ID** | `auto-10` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-10`](/interviews/?lang=en&q=auto-10) |

**Expected answer**

Intercept requests (cy.intercept, page.route) and return controlled responses — isolates frontend, speeds up tests, simulates errors. Be careful: excessive mocking becomes mock testing, not integration.

**Key points**

- Mock: 500 error scenarios, timeout, payload edge
- Partial stub: only unstable endpoints
- Contract tests validate real API separately

**Interview tip**

Standard: E2E with lightweight mock + API suite without mock.

---

<a id="auto-11"></a>
### 11. What is data-driven testing?

| Field | Value |
| --- | --- |
| **ID** | `auto-11` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-11`](/interviews/?lang=en&q=auto-11) |

**Expected answer**

Same test run with multiple datasets — CSV, JSON, parameterized tests. Reduces duplication and increases combination coverage.

**Key points**

- pytest.mark.parametrize, JUnit @Parameterized
- Separate data from test code
- Tag negative scenarios explicitly

**Interview tip**

Example: valid login, wrong password, user locked, empty fields — one test, 4 rows.

---

<a id="auto-12"></a>
### 12. Explicit wait vs. implicit wait vs. fluent wait?

| Field | Value |
| --- | --- |
| **ID** | `auto-12` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-12`](/interviews/?lang=en&q=auto-12) |

**Expected answer**

Implicit: global driver timeout to find element. Explicit: expects specific condition (clickable, visible). Fluent: interval polling and ignore exceptions. Prefer explicit/auto-wait modern frameworks.

**Key points**

- Selenium: WebDriverWait + ExpectedConditions
- Playwright/Cypress: built-in auto-retry
- Avoid Thread.sleep — causes flaky or slow suite

**Interview tip**

Flaky Lab in /stability/ demonstrates erroneous waits.

---

<a id="auto-13"></a>
### 13. How to organize tags/annotations for suites?

| Field | Value |
| --- | --- |
| **ID** | `auto-13` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-13`](/interviews/?lang=en&q=auto-13) |

**Expected answer**

Tags categorize tests: @smoke, @regression, @api, @slow. CI filters by tag — smoke in PR, nightly regression. Convention documented and enforced in code review.

**Key points**

- Smoke: < 10 min, critical paths
- Regression: complete, parallelized
- Quarantine tag for flaky under investigation

**Interview tip**

Cypress grep, Playwright grep, pytest markers — same concept.

---

<a id="auto-14"></a>
### 14. What is visual regression testing?

| Field | Value |
| --- | --- |
| **ID** | `auto-14` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-14`](/interviews/?lang=en&q=auto-14) |

**Expected answer**

Compare baseline vs. baseline screenshots current — detects unintended visual changes. Tools: Percy, Applitools, BackstopJS, Playwright snapshot.

**Key points**

- Baseline approved manually in the first run
- False positives: fonts, animations, ads — stabilize
- Practice in /visual/ of the sandbox

**Interview tip**

Does not replace functional testing — complements stable UI.

---

<a id="auto-15"></a>
### 15. How to do component testing?

| Field | Value |
| --- | --- |
| **ID** | `auto-15` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-15`](/interviews/?lang=en&q=auto-15) |

**Expected answer**

Tests isolated component with controlled props/state — faster than E2E, more real than pure unit. Cypress Component Testing, Playwright CT, Storybook + testing.

**Key points**

- Ideal for design systems and complex forms
- Context/providers mock in assembly
- A11y check per component

**Interview tip**

Pyramid: component tests in the middle, between unit and E2E.

---

<a id="auto-16"></a>
### 16. What is test parallelization and sharding?

| Field | Value |
| --- | --- |
| **ID** | `auto-16` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-16`](/interviews/?lang=en&q=auto-16) |

**Expected answer**

Run tests in parallel on multiple workers/machines. Sharding divides suite into chunks by time or count — reduces pipeline from 40 min to 8 min.

**Key points**

- Mandatory data isolation — otherwise race conditions
- Cypress Cloud, Playwright sharding, pytest-xdist
- Balance shards by duration, not just count

**Interview tip**

Metric: slowest shard time defines pipeline.

---

<a id="auto-17"></a>
### 17. How to implement smart retry in CI?

| Field | Value |
| --- | --- |
| **ID** | `auto-17` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-17`](/interviews/?lang=en&q=auto-17) |

**Expected answer**

Retry only on CI, limited (1–2x), with log and quarantine if persists. Never infinite silent retry — masks flakiness. Separate infra flake from test flake.

**Key points**

- pytest-rerunfailures, Cypress retries
- After N consecutive failures → quarantine issue
- Retry does not replace fix

**Interview tip**

Interviewers penalize "I only increased retry to 5".

---

<a id="auto-18"></a>
### 18. Design patterns beyond Page Object?

| Field | Value |
| --- | --- |
| **ID** | `auto-18` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-18`](/interviews/?lang=en&q=auto-18) |

**Expected answer**

Facade (high-level flows), Factory (data/users), Singleton (config), Strategy (different drivers), Screenplay (tasks/questions — Serenity BDD). Choose according to complexity.

**Key points**

- Screenplay scales better in large suites
- Avoid God Object page with 500 lines
- Composition over inheritance

**Interview tip**

Mention when POM got too small and you evolved.

---

<a id="auto-19"></a>
### 19. How to test applications with feature flags?

| Field | Value |
| --- | --- |
| **ID** | `auto-19` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-19`](/interviews/?lang=en&q=auto-19) |

**Expected answer**

Parameterize tests by flag on/off, use API flags or env vars, validate both paths, transition and rollback testing. Document critical combinations.

**Key points**

- LaunchDarkly, Unleash — override in test env
- Matrix: flag A × flag B for interactions
- Smoke in prod with canary flag

**Interview tip**

Flag off forgotten in test causes false green.

---

<a id="auto-20"></a>
### 20. What is assert/expectation in testing?

| Field | Value |
| --- | --- |
| **ID** | `auto-20` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-20`](/interviews/?lang=en&q=auto-20) |

**Expected answer**

Result check — assert.equal, expect(x).toBe(y). Assert fails = test fails. Good practices: one concept per test, clear messages, specific assert (not just truthy).

**Key points**

- Arrange-Act-Assert (AAA) pattern
- Soft assertions in long reports (with caution)
- Avoid assert without message in large suites

**Interview tip**

Explain AAA with login example.

---

<a id="auto-21"></a>
### 21. How to integrate automation with BDD (Cucumber/Gherkin)?

| Field | Value |
| --- | --- |
| **ID** | `auto-21` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-21`](/interviews/?lang=en&q=auto-21) |

**Expected answer**

Natural language features, step definitions link to automated steps. Living documentation if Gherkin is maintained. Risk: very UI-detailed scenarios become fragile.

**Key points**

- Given/When/Then collaboration with PO
- Step reuse without duplication
- Practice in /bdd/ of the sandbox

**Interview tip**

BDD is collaboration, not just a Cucumber tool.

---

<a id="auto-22"></a>
### 22. Playwright vs. Cypress — when to choose each one?

| Field | Value |
| --- | --- |
| **ID** | `auto-22` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-22`](/interviews/?lang=en&q=auto-22) |

**Expected answer**

Playwright: multi-tab, multi-browser, native API, mobile emulation, parallel free. Cypress: DX, time travel, ecosystem — excellent for SPAs. Both are valid; choose by stack and needs.

**Key points**

- Playwright: cross-browser CI at no extra cost
- Cypress: real-time reload, mature Component Testing
- 1 sprint POC before standardizing

**Interview tip**

Show that you know trade-offs, not a fanboy of a tool.

---

<a id="auto-23"></a>
### 23. How to version and maintain tests as production code?

| Field | Value |
| --- | --- |
| **ID** | `auto-23` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-23`](/interviews/?lang=en&q=auto-23) |

**Expected answer**

PR review, lint, naming conventions, mandatory CI, ownership by squad, delete obsolete tests, regular refactor. Test debt accumulates as tech debt.

**Key points**

- Tests in the same repo (monorepo) or dedicated repo
- CODEOWNERS for critical area
- Metrics: skipped tests, TODO count

**Interview tip**

Give an example where you deleted redundant tests and the suite became faster.

---

<a id="auto-24"></a>
### 24. What is test impact analysis?

| Field | Value |
| --- | --- |
| **ID** | `auto-24` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-24`](/interviews/?lang=en&q=auto-24) |

**Expected answer**

Maps code changes (diff) to relevant tests — runs subset on PR instead of entire suite. Tools: Launchable, pytest-testmon, custom with coverage map.

**Key points**

- Requires mapping code ↔ reliable tests
- Fallback: smoke full if mapping uncertain
- Huge gain in monorepos

**Interview tip**

Complements sharding — does not replace full periodic regression.

---

<a id="auto-25"></a>
### 25. How to test file upload and download?

| Field | Value |
| --- | --- |
| **ID** | `auto-25` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-25`](/interviews/?lang=en&q=auto-25) |

**Expected answer**

Upload: input file or setInputFiles (Playwright). Download: wait for download event, validate name/size/content. Test for invalid types, limit size, virus scan if applicable.

**Key points**

- Clear dir temp with each test
- Practice on sandbox /files/
- Headless supports tmp download

**Interview tip**

Edge case: simultaneous upload, cancel mid-upload.

---

<a id="auto-26"></a>
### 26. What is CI in relation to test automation?

| Field | Value |
| --- | --- |
| **ID** | `auto-26` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-26`](/interviews/?lang=en&q=auto-26) |

**Expected answer**

Continuous Integration runs automated tests with each commit/PR — fast feedback, prevents broken code merges. Automation without CI loses half its value.

**Key points**

- GitHub Actions, GitLab CI, Jenkins, CircleCI
- Pipeline as code: versioned YAML
- Artifacts: report, screenshot, video on failure

**Interview tip**

Templates in /cicd/ of the sandbox.

---

<a id="auto-27"></a>
### 27. How to test mobile applications — differences for the web?

| Field | Value |
| --- | --- |
| **ID** | `auto-27` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-27`](/interviews/?lang=en&q=auto-27) |

**Expected answer**

Real devices vs emulators, gestures, orientation, push notifications, offline, app store builds, OS fragmentation. Appium/Detox/Espresso/XCUITest.

**Key points**

- Sandbox /mobile/ for responsive
- Cloud device farms for coverage
- Performance and battery on mobile

**Interview tip**

Responsive web ≠ native app — different experiences.

---

<a id="auto-28"></a>
### 28. What is testing deep links and app links?

| Field | Value |
| --- | --- |
| **ID** | `auto-28` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-28`](/interviews/?lang=en&q=auto-28) |

**Expected answer**

URLs that open the app on a specific screen. Validate cold/warm start, web fallback, correct params, auth state.

**Key points**

- Universal Links iOS vs App Links Android
- Broken deep link = marketing campaign failure
- Automate with Appium deep link API

**Interview tip**

Edge case: app not installed → store or web.

---

<a id="auto-29"></a>
### 29. Mobile automation strategy in CI?

| Field | Value |
| --- | --- |
| **ID** | `auto-29` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-29`](/interviews/?lang=en&q=auto-29) |

**Expected answer**

Espresso/XCUITest native for speed; Appium for cross-platform. Device farm parallel, app upload per build, screenshot compare, crash logs.

**Key points**

- Fast simulators in PR; real nightly devices
- App binary versioned with SHA commit
- Flaky mobile: animation, timing

**Interview tip**

Mobile CI is more expensive — prioritize automated smoke.

---

<a id="auto-30"></a>
### 30. Appium vs Espresso/XCUITest — trade-offs?

| Field | Value |
| --- | --- |
| **ID** | `auto-30` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-30`](/interviews/?lang=en&q=auto-30) |

**Expected answer**

Appium: cross-platform, WebDriver protocol, slower. Native: faster, stable, but per platform. Common hybrid: native smoke + Appium regression.

**Key points**

- Appium 2 plugin architecture
- Flutter/React Native need specific drivers
- Page Object applies equal

**Interview tip**

Choice depends on team skills and app stack.

---

<a id="auto-31"></a>
### 31. How to test WebSockets?

| Field | Value |
| --- | --- |
| **ID** | `auto-31` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-31`](/interviews/?lang=en&q=auto-31) |

**Expected answer**

Connect, send/receive messages, reconnection after drop, auth in handshake, rate limit. Playwright/Cypress with WS stub or real server.

**Key points**

- Sandbox /ws/ portal
- Chaos: kill connection mid-message
- Load: many concurrent connections

**Interview tip**

WS stateful — careful setup/teardown.

---

<a id="auto-32"></a>
### 32. How to deal with iframes and shadow DOM?

| Field | Value |
| --- | --- |
| **ID** | `auto-32` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-32`](/interviews/?lang=en&q=auto-32) |

**Expected answer**

Playwright frameLocator, Cypress inside cy.iframe (limited). Shadow DOM: pierce selectors or data-testid in the component. Prefer to expose testable hooks in the design system.

**Key points**

- Cross-origin iframe: stub or contract
- Shadow closed not accessible — design issue
- Component tests reduce pain

**Interview tip**

Fragile Shadow DOM = ask dev for data-testid.

---

<a id="auto-33"></a>
### 33. How to use cy.intercept() in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-33` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-33`](/interviews/?lang=en&q=auto-33) |

**Expected answer**

Intercepts network requests — stub, spy, wait. cy.intercept("GET", "/api/users").as("users") + cy.wait("@users").

**Key points**

- Replace response with fixture
- Validate request body/headers
- Alias ​​for deterministic wait

**Interview tip**

Core skill Cypress — practice /cypress/.

---

<a id="auto-34"></a>
### 34. How to use cy.session() in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-34` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-34`](/interviews/?lang=en&q=auto-34) |

**Expected answer**

Cache login state between tests — speeds up the suite by avoiding repeated logins. cy.session("user", () => { cy.login() }).

**Key points**

- Restore cookies/localStorage
- Validate session still valid
- Cypress 12+ feature

**Interview tip**

Reduces E2E suite runtime significantly.

---

<a id="auto-35"></a>
### 35. How to use Custom commands in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-35` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-35`](/interviews/?lang=en&q=auto-35) |

**Expected answer**

Cypress.Commands.add() encapsulates reusable actions — cy.login(), cy.dataCy(). Keeps specs clean.

**Key points**

- TypeScript augmentation for autocomplete
- Avoid too generic commands
- Document in support/commands.js

**Interview tip**

DRY in Cypress via custom commands.

---

<a id="auto-36"></a>
### 36. How to use cy.fixture() in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-36` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-36`](/interviews/?lang=en&q=auto-36) |

**Expected answer**

Loads static JSON from cypress/fixtures — versioned test data. cy.fixture("users").then(...).

**Key points**

- Do not commit PII
- Dynamic data via API preferable for E2E
- Combine with intercept

**Interview tip**

Fixtures for stable data; API for dynamic.

---

<a id="auto-37"></a>
### 37. How to use Test isolation in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-37` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-37`](/interviews/?lang=en&q=auto-37) |

**Expected answer**

Each test must be independent — reset state via API, cy.session clear, or fresh DB seed. Avoid order dependency.

**Key points**

- beforeEach cleanup
- Database reset strategies
- Parallel run requires isolation

**Interview tip**

Isolation failure = flaky when parallelized.

---

<a id="auto-38"></a>
### 38. How to use Component Testing in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-38` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-38`](/interviews/?lang=en&q=auto-38) |

**Expected answer**

Cypress CT mounts isolated React/Vue component — cy.mount(<Button />). Fast, real browser.

**Key points**

- Providers wrapper required
- Compare vs unit (Jest) vs E2E
- Storybook integration

**Interview tip**

Middle of the pyramid for design systems.

---

<a id="auto-39"></a>
### 39. How to use cy.origin() in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-39` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-39`](/interviews/?lang=en&q=auto-39) |

**Expected answer**

Cross-origin testing in Cypress — multiple domains in one test. cy.origin("https://other.com", () => {...}).

**Key points**

- Browser security limitations
- Prefer same-origin when possible
- Best multi-origin playwright

**Interview tip**

Known Cypress limitation — cite workaround.

---

<a id="auto-40"></a>
### 40. How to use Grep plugin in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-40` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-40`](/interviews/?lang=en&q=auto-40) |

**Expected answer**

Filter tests by @smoke tag — cypress run --env grepTags=smoke. Integrates CI with subsets.

**Key points**

- grepTags vs grep
- Invert grep to exclude
- Document tags in README

**Interview tip**

Essential for pipeline staging.

---

<a id="auto-41"></a>
### 41. How to use cy.task() in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-41` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-41`](/interviews/?lang=en&q=auto-41) |

**Expected answer**

Runs Node code from test — DB seed, file ops, email check. cy.task("db:seed", data).

**Key points**

- Registered in setupNodeEvents
- Security: validate task inputs
- Alternative to cy.exec

**Interview tip**

Bridge browser ↔ Node in Cypress.

---

<a id="auto-42"></a>
### 42. How to use Screenshot and video in Cypress?

| Field | Value |
| --- | --- |
| **ID** | `auto-42` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-42`](/interviews/?lang=en&q=auto-42) |

**Expected answer**

Cypress records video on failure, screenshot on demand cy.screenshot(). CI artifacts for debugging.

**Key points**

- screenshotOnRunFailure config
- Full page vs viewport
- Artifact retention policy

**Interview tip**

Evidence in CI is non-negotiable.

---

<a id="auto-43"></a>
### 43. How does Auto-wait work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-43` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-43`](/interviews/?lang=en&q=auto-43) |

**Expected answer**

Playwright automatically expects actionability — visible, stable, enabled. Reduces flaky vs raw Selenium.

**Key points**

- Locator actions retry until timeout
- Prefer locators over selectors
- web-first assertions

**Interview tip**

Explain why Playwright is less flaky.

---

<a id="auto-44"></a>
### 44. How does Trace viewer work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-44` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-44`](/interviews/?lang=en&q=auto-44) |

**Expected answer**

playwright show-trace trace.zip — timeline, snapshots, network, console. Debug CI failures.

**Key points**

- trace: on-first-retry config
- Share trace in PR comment
- Better than video alone

**Interview tip**

Trace is a killer feature Playwright.

---

<a id="auto-45"></a>
### 45. How do Fixtures work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-45` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-45`](/interviews/?lang=en&q=auto-45) |

**Expected answer**

test.extend() creates custom fixtures — page with login, API context. Composable and typed.

**Key points**

- Worker-scoped vs test-scoped
- Auto cleanup
- Practice /playwright/

**Interview tip**

Playwright fixtures > beforeEach chains.

---

<a id="auto-46"></a>
### 46. How does API testing work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-46` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-46`](/interviews/?lang=en&q=auto-46) |

**Expected answer**

request fixture for browserless API calls — apiRequestContext.get/post. Same config baseURL.

**Key points**

- Setup auth once in fixture
- Validate schema with expect
- Combine API setup + UI assert

**Interview tip**

API + UI in the same framework.

---

<a id="auto-47"></a>
### 47. How does Multi-browser projects work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-47` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-47`](/interviews/?lang=en&q=auto-47) |

**Expected answer**

playwright.config projects: chromium, firefox, webkit. Native CI matrix.

**Key points**

- Mobile emulation projects
- Shared tests across browsers
- Browser-specific skip if needed

**Interview tip**

Cross-browser at no extra cost SaaS.

---

<a id="auto-48"></a>
### 48. How does Codegen work on Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-48` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-48`](/interviews/?lang=en&q=auto-48) |

**Expected answer**

npx playwright codegen generates code by recording actions — starting point, not final suite.

**Key points**

- Edit generated code
- Add assertions manually
- Teach locators best practices

**Interview tip**

Codegen accelerates onboarding, does not replace design.

---

<a id="auto-49"></a>
### 49. How does Visual comparisons work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-49` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-49`](/interviews/?lang=en&q=auto-49) |

**Expected answer**

expect(page).toHaveScreenshot() — snapshot testing built-in. Update with --update-snapshots.

**Key points**

- Mask dynamic regions
- Platform font differences
- Docker for consistent snapshots

**Interview tip**

Practice /visual/ concepts.

---

<a id="auto-50"></a>
### 50. How does Parallel workers work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-50` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-50`](/interviews/?lang=en&q=auto-50) |

**Expected answer**

workers: N in config — parallel local and CI. fullyParallel: true per file.

**Key points**

- Shard for distributed CI
- Data isolation per worker
- workerIndex for unique data

**Interview tip**

Playwright parallel is first-class.

---

<a id="auto-51"></a>
### 51. How do Locators work in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-51` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-51`](/interviews/?lang=en&q=auto-51) |

**Expected answer**

getByRole, getByTestId, getByLabel — resilient locators. page.getByRole("button", { name: "Submit" }).

**Key points**

- User-facing attributes
- Avoid CSS/XPath brittle
- Strict mode catches ambiguity

**Interview tip**

Aligns with Testing Library philosophy.

---

<a id="auto-52"></a>
### 52. How does Network mocking work on Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-52` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-52`](/interviews/?lang=en&q=auto-52) |

**Expected answer**

page.route() intercept — fulfill, abort, continue. Mock API in E2E.

**Key points**

- HAR recording replay
- HMock partial APIs
- Validate request in route handler

**Interview tip**

Similar cy.intercept — know both.

---

<a id="auto-53"></a>
### 53. Explain Fixtures in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-53` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-53`](/interviews/?lang=en&q=auto-53) |

**Expected answer**

pytest fixtures via @pytest.fixture — setup/teardown with yield. conftest.py shared.

**Key points**

- Scope: function, class, module, session
- Fixture dependency injection
- Practice /pytest/

**Interview tip**

pytest fixtures are elegant.

---

<a id="auto-54"></a>
### 54. Explain Parameterize in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-54` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-54`](/interviews/?lang=en&q=auto-54) |

**Expected answer**

@pytest.mark.parametrize("input,expected", [(1,2),(2,4)]) — native data-driven.

**Key points**

- Readable IDs with ids=
- Combine with fixtures
- CSV/external data source

**Interview tip**

Parameterize reduces duplication massively.

---

<a id="auto-55"></a>
### 55. Explain Markers in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-55` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-55`](/interviews/?lang=en&q=auto-55) |

**Expected answer**

@pytest.mark.smoke — filter pytest -m smoke. Register markers in pytest.ini.

**Key points**

- skip, xfail, slow markers
- CI runs different markers per stage
- Custom markers documented

**Interview tip**

Same concept as Cypress grep.

---

<a id="auto-56"></a>
### 56. Explain conftest.py in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-56` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-56`](/interviews/?lang=en&q=auto-56) |

**Expected answer**

Shared fixtures and hooks across test package — hierarchy by directory.

**Key points**

- autouse fixtures cautiously
- pytest_plugins for modular conftest
- Root conflict for global setup

**Interview tip**

Idiomatic pytest organization.

---

<a id="auto-57"></a>
### 57. Explain Mocking in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-57` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-57`](/interviews/?lang=en&q=auto-57) |

**Expected answer**

unittest.mock, pytest-mock mocker fixture — patch dependencies in unit tests.

**Key points**

- patch at correct import path
- Mock vs MagicMock
- Check call count

**Interview tip**

Python technical QA needs mock.

---

<a id="auto-58"></a>
### 58. Explain Allure reports in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-58` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-58`](/interviews/?lang=en&q=auto-58) |

**Expected answer**

allure-pytest generates rich HTML reports — steps, attachments, history.

**Key points**

- Integrate CI artifact
- Screenshot attach on failure
- Trend analysis

**Interview tip**

Reporting impresses stakeholders.

---

<a id="auto-59"></a>
### 59. Explain pytest-xdist in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-59` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-59`](/interviews/?lang=en&q=auto-59) |

**Expected answer**

pytest -n auto parallelizes across cores. Requires test isolation.

**Key points**

- Load scope balancing
- Combine with markers
- CI cost vs speed tradeoff

**Interview tip**

Parallel pytest for API suites.

---

<a id="auto-60"></a>
### 60. Explain API testing requests in pytest.

| Field | Value |
| --- | --- |
| **ID** | `auto-60` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-60`](/interviews/?lang=en&q=auto-60) |

**Expected answer**

requests library + pytest — assert status, json, schema. Fast API regression.

**Key points**

- Session for auth reuse
- pytest-httpserver for local mock
- Practice /api/

**Interview tip**

Python API stack common in backend teams.

---

<a id="auto-61"></a>
### 61. What is Selenium Grid?

| Field | Value |
| --- | --- |
| **ID** | `auto-61` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-61`](/interviews/?lang=en&q=auto-61) |

**Expected answer**

Distributes tests across nodes/browsers — Hub receives, Node executes. Legacy but still enterprise.

**Key points**

- Docker Selenium Grid
- Playwright Grid alternative
- maintenance overhead

**Interview tip**

Mention if you used or migrated away.

---

<a id="auto-62"></a>
### 62. What is REST Assured?

| Field | Value |
| --- | --- |
| **ID** | `auto-62` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-62`](/interviews/?lang=en&q=auto-62) |

**Expected answer**

Java DSL for API testing — given().when().get().then().statusCode(200). Fluent BDD-style.

**Key points**

- Practice /restassured/
- Built-in schema validation
- Integrates TestNG/JUnit

**Interview tip**

Common in enterprise Java stacks.

---

<a id="auto-63"></a>
### 63. What is Supertest?

| Field | Value |
| --- | --- |
| **ID** | `auto-63` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-63`](/interviews/?lang=en&q=auto-63) |

**Expected answer**

Node.js HTTP assertion library — request(app).get("/").expect(200). Combined with Jest/Mocha.

**Key points**

- Test Express apps directly
- No server start needed
- Fast API tests

**Interview tip**

Stack Node API testing standard.

---

<a id="auto-64"></a>
### 64. What is contract testing with Pact?

| Field | Value |
| --- | --- |
| **ID** | `auto-64` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-64`](/interviews/?lang=en&q=auto-64) |

**Expected answer**

Consumer-driven contracts — consumer defines expected interaction, provider verifies. Pact Broker stores versions.

**Key points**

- Practice /contracts/
- Can I deploy? check
- Breaking change detection

**Interview tip**

Microservices essential.

---

<a id="auto-65"></a>
### 65. How to test micro-frontends?

| Field | Value |
| --- | --- |
| **ID** | `auto-65` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-65`](/interviews/?lang=en&q=auto-65) |

**Expected answer**

Module federation, independent deployments — contract tests between shells, integration E2E critical paths, shared design system tests.

**Key points**

- Cross-team ownership
- Version compatibility matrix
- Isolated component tests per MFE

**Interview tip**

Architecture trend — awareness valued.

---

<a id="auto-66"></a>
### 66. What is testcontainers?

| Field | Value |
| --- | --- |
| **ID** | `auto-66` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-66`](/interviews/?lang=en&q=auto-66) |

**Expected answer**

Spin real DB/broker in Docker during tests — ephemeral, isolated. Java, Node, Python support.

**Key points**

- PostgreSQL, Kafka, Redis containers
- CI needs Docker
- Slower than mocks, more realistic

**Interview tip**

Integration tests with real deps.

---

<a id="auto-67"></a>
### 67. What is Mailhog/Mailtrap?

| Field | Value |
| --- | --- |
| **ID** | `auto-67` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-67`](/interviews/?lang=en&q=auto-67) |

**Expected answer**

Fake SMTP to capture emails in test — validate reset password, notifications without sending real ones.

**Key points**

- API to fetch messages
- HTML content validation
- Parallel test isolation

**Interview tip**

Email testing essential pattern.

---

<a id="auto-68"></a>
### 68. How to implement customized reporting?

| Field | Value |
| --- | --- |
| **ID** | `auto-68` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-68`](/interviews/?lang=en&q=auto-68) |

**Expected answer**

Allure, ReportPortal, Mochawesome — aggregate results, trends, flaky detection, Slack/Jira integrations.

**Key points**

- Historical trends
- Flaky auto-detection
- Stakeholder-friendly dashboard

**Interview tip**

Reporting sells quality to management.

---

<a id="auto-69"></a>
### 69. What is clock mocking?

| Field | Value |
| --- | --- |
| **ID** | `auto-69` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-69`](/interviews/?lang=en&q=auto-69) |

**Expected answer**

Fake timers in tests — jest.useFakeTimers(), cy.clock() — test debounce, setTimeout, expiration without real wait.

**Key points**

- Advance time programmatically
- Restore real timers after
- Flaky without clock control

**Interview tip**

Timing tests need clock control.

---

<a id="auto-70"></a>
### 70. How to test file download in automation?

| Field | Value |
| --- | --- |
| **ID** | `auto-70` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-70`](/interviews/?lang=en&q=auto-70) |

**Expected answer**

Playwright download event, Cypress cy.readFile from downloads folder. Validate content, filename, MIME.

**Key points**

- Temp directory cleanup
- Headless download support
- Large file timeout

**Interview tip**

Practice /files/ portal.

---

<a id="auto-71"></a>
### 71. What is property-based testing?

| Field | Value |
| --- | --- |
| **ID** | `auto-71` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-71`](/interviews/?lang=en&q=auto-71) |

**Expected answer**

Framework generates randomized inputs — Hypothesis (Python), fast-check (JS). Find unimagined edge cases.

**Key points**

- Shrinking to minimal failing case
- Complement example-based tests
- Higher setup cost

**Interview tip**

Advanced technique — impresses senior interviewers.

---

<a id="auto-72"></a>
### 72. How to deal with CAPTCHA in automation?

| Field | Value |
| --- | --- |
| **ID** | `auto-72` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-72`](/interviews/?lang=en&q=auto-72) |

**Expected answer**

Disable in test env, test bypass key, mock CAPTCHA service, or use approved test endpoint. Never automate CAPTCHA prod.

**Key points**

- Coordinate with dev team
- Never use CAPTCHA farms
- Test CAPTCHA flow manually once

**Interview tip**

Ethical and practical response expected.

---

<a id="auto-73"></a>
### 73. What is accessibility testing automation?

| Field | Value |
| --- | --- |
| **ID** | `auto-73` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-73`](/interviews/?lang=en&q=auto-73) |

**Expected answer**

integrated axe-core — cy.checkA11y(), @axe-core/playwright. Detects ~30-50% violations automatically.

**Key points**

- WCAG rules configurable
- Manual still required
- Practice /a11y/

**Interview tip**

a11y automation is baseline not complete.

---

<a id="auto-74"></a>
### 74. How to structure monorepo test suites?

| Field | Value |
| --- | --- |
| **ID** | `auto-74` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-74`](/interviews/?lang=en&q=auto-74) |

**Expected answer**

Nx affected, Turborepo pipeline — run only changed packages tests. Shared config, per-package overrides.

**Key points**

- Root jest.config vs project
- Shared fixtures package
- CI optimization critical

**Interview tip**

Monorepo testing is architecture topic.

---

<a id="auto-75"></a>
### 75. What is snapshot testing (non-visual)?

| Field | Value |
| --- | --- |
| **ID** | `auto-75` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-75`](/interviews/?lang=en&q=auto-75) |

**Expected answer**

Jest snapshots for JSON/output structure — detect unintended changes. Review snapshot updates carefully.

**Key points**

- Avoid snapshot everything
- Meaningful snapshots only
- Combine with semantic asserts

**Interview tip**

Different from visual screenshot testing.

---

<a id="auto-76"></a>
### 76. How to test OAuth social login (Google/Facebook)?

| Field | Value |
| --- | --- |
| **ID** | `auto-76` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-76`](/interviews/?lang=en&q=auto-76) |

**Expected answer**

Mock OAuth provider in test, use test accounts, validate token exchange, account linking, unlink flow.

**Key points**

- Never automate personal accounts
- State parameter CSRF
- Practice /oauth/

---

<a id="auto-77"></a>
### 77. How to test MFA/2FA in automation?

| Field | Value |
| --- | --- |
| **ID** | `auto-77` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-77`](/interviews/?lang=en&q=auto-77) |

**Expected answer**

TOTP seed in test env, bypass endpoint test-only, or mock SMS provider. Never disable MFA in prod for testing.

**Key points**

- Practice /mfa/
- Backup code flow
- Remember device option

---

<a id="auto-78"></a>
### 78. How to test distributed cache invalidation?

| Field | Value |
| --- | --- |
| **ID** | `auto-78` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-78`](/interviews/?lang=en&q=auto-78) |

**Expected answer**

Update source, verify cache invalidated across nodes, TTL expiry, stampede protection.

**Key points**

- Practice /redis/
- Eventual consistency window
- Concurrent read during write

---

<a id="auto-79"></a>
### 79. How to test GraphQL subscriptions?

| Field | Value |
| --- | --- |
| **ID** | `auto-79` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-79`](/interviews/?lang=en&q=auto-79) |

**Expected answer**

WebSocket connection, subscribe, receive real-time updates, reconnect after drop, auth on connection.

**Key points**

- Practice /graphql/
- Subscription vs query auth
- Load many subscribers

---

<a id="auto-80"></a>
### 80. How to test SSE (Server-Sent Events)?

| Field | Value |
| --- | --- |
| **ID** | `auto-80` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-80`](/interviews/?lang=en&q=auto-80) |

**Expected answer**

EventSource connection, receive stream events, reconnect, Last-Event-ID header on resume.

**Key points**

- Unidirectional server push
- Compare bidirectional WebSocket
- Timeout handling

---

<a id="auto-81"></a>
### 81. How to implement soft assertions?

| Field | Value |
| --- | --- |
| **ID** | `auto-81` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-81`](/interviews/?lang=en&q=auto-81) |

**Expected answer**

Collect multiple failures before failing test — pytest-soft-assertions, expect.soft in Playwright. Useful for long forms.

**Key points**

- Don't overuse — hides root cause
- Good for validation lists
- Report all failures at end

---

<a id="auto-82"></a>
### 82. What is test hook lifecycle?

| Field | Value |
| --- | --- |
| **ID** | `auto-82` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-82`](/interviews/?lang=en&q=auto-82) |

**Expected answer**

beforeAll/afterAll, beforeEach/afterEach — setup/teardown at suite vs test level. Expensive setup once vs isolation per test.

**Key points**

- Balance speed vs isolation
- Leak state between tests = flaky
- Document lifecycle in README

---

<a id="auto-83"></a>
### 83. How to test clipboard in Playwright?

| Field | Value |
| --- | --- |
| **ID** | `auto-83` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-83`](/interviews/?lang=en&q=auto-83) |

**Expected answer**

grantPermissions clipboard-read/write, evaluate navigator.clipboard, validate pasted content.

**Key points**

- Secure context required
- Fallback for unsupported browsers
- User gesture sometimes required

---

<a id="auto-84"></a>
### 84. How to test blue-green deployment?

| Field | Value |
| --- | --- |
| **ID** | `auto-84` |
| **Category** | Automation |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=auto-84`](/interviews/?lang=en&q=auto-84) |

**Expected answer**

Deploy green, run smoke on green, switch traffic, monitor, rollback to blue if issues. QA defines smoke criteria.

**Key points**

- Both envs briefly active
- Database migration compatibility
- Instant rollback validation

---

<a id="auto-85"></a>
### 85. How to test lazy loading images?

| Field | Value |
| --- | --- |
| **ID** | `auto-85` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-85`](/interviews/?lang=en&q=auto-85) |

**Expected answer**

Scroll triggers load, placeholder shown, error state broken URL, network slow 3G simulation.

**Key points**

- Native loading=lazy attribute
- Performance: fewer initial requests
- SEO alt text present

---

<a id="auto-86"></a>
### 86. How does QA use BrowserStack in everyday life?

| Field | Value |
| --- | --- |
| **ID** | `auto-86` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-86`](/interviews/?lang=en&q=auto-86) |

**Expected answer**

Cloud device/browser farm — real devices, automate via Selenium/Playwright remote. Parallel sessions.

**Key points**

- Local testing tunnel
- Cost management
- Compare with emulators

**Interview tip**

Please cite real experience with BrowserStack if possible.

---

<a id="auto-87"></a>
### 87. How does QA use Allure on a daily basis?

| Field | Value |
| --- | --- |
| **ID** | `auto-87` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-87`](/interviews/?lang=en&q=auto-87) |

**Expected answer**

Test report framework — steps, attachments, history, categories. Integrates pytest, JUnit, Cypress.

**Key points**

- Trend graphs
- Owner/category tags
- CI artifact publish

**Interview tip**

Cite real experience with Allure if possible.

---

<a id="auto-88"></a>
### 88. Explain waitForSelector in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-88` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-88`](/interviews/?lang=en&q=auto-88) |

**Expected answer**

Waits for element in DOM — configurable timeout, state visible/attached.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-89"></a>
### 89. Explain networkidle in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-89` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-89`](/interviews/?lang=en&q=auto-89) |

**Expected answer**

Wait idle network — be careful with polling apps; prefer wait for specific response.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-90"></a>
### 90. Explain test.describe parallel in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-90` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-90`](/interviews/?lang=en&q=auto-90) |

**Expected answer**

Group tests — parallel: false when shared state.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-91"></a>
### 91. Explain globalSetup in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-91` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-91`](/interviews/?lang=en&q=auto-91) |

**Expected answer**

Runs once before suite — global auth token, DB seed.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-92"></a>
### 92. Explain storageState in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-92` |
| **Category** | Automation |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=auto-92`](/interviews/?lang=en&q=auto-92) |

**Expected answer**

Save cookies/localStorage — reuse login between Playwright tests.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-93"></a>
### 93. Explain cy.wrap() in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-93` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-93`](/interviews/?lang=en&q=auto-93) |

**Expected answer**

Wrap async values ​​for chain Cypress — promises, jQuery objects.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-94"></a>
### 94. Explain cy.should callback in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-94` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-94`](/interviews/?lang=en&q=auto-94) |

**Expected answer**

Assertion with retry — should(() => expect(...)).

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-95"></a>
### 95. Explain environment variables in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-95` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-95`](/interviews/?lang=en&q=auto-95) |

**Expected answer**

CYPRESS_BASE_URL, config by env — never secrets committed.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-96"></a>
### 96. Explain debug mode in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-96` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-96`](/interviews/?lang=en&q=auto-96) |

**Expected answer**

cy.debug(), page.pause() — investigate failure interactively.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-97"></a>
### 97. Explain test isolation DB in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-97` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-97`](/interviews/?lang=en&q=auto-97) |

**Expected answer**

Transaction rollback or truncate table between tests.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-98"></a>
### 98. Explain API seeding in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-98` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-98`](/interviews/?lang=en&q=auto-98) |

**Expected answer**

Create test data via API faster than UI — setup/teardown.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-99"></a>
### 99. Explain custom reporter in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-99` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-99`](/interviews/?lang=en&q=auto-99) |

**Expected answer**

JUnit XML for CI parsing — standard format.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-100"></a>
### 100. Explain grep invert in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-100` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-100`](/interviews/?lang=en&q=auto-100) |

**Expected answer**

Exclude @slow tests on PR — speed optimization.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-101"></a>
### 101. Explain component providers in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-101` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-101`](/interviews/?lang=en&q=auto-101) |

**Expected answer**

Wrap with Router, Theme, Redux in component tests.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

<a id="auto-102"></a>
### 102. Explain visual ignore region in test automation.

| Field | Value |
| --- | --- |
| **ID** | `auto-102` |
| **Category** | Automation |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=auto-102`](/interviews/?lang=en&q=auto-102) |

**Expected answer**

Mask dynamic content in visual tests — clock, ads.

**Key points**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Interview tip**

Specific technical detail differentiates full/senior candidate.

---

## API & Backend

<a id="api-1"></a>
### 1. How do you test a REST API?

| Field | Value |
| --- | --- |
| **ID** | `api-1` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-1`](/interviews/?lang=en&q=api-1) |

**Expected answer**

I validate status code, headers, schema/body, business rules, authentication, errors, and edge cases. I use Postman/Insomnia for exploration and automation with REST Assured, Supertest, requests, or Playwright API.

**Key points**

- Happy path + expected 4xx/5xx
- Contract: JSON schema, required fields
- Idempotency on PUT/DELETE when applicable
- Rate limit, pagination, filters

**Interview tip**

Practice on the sandbox /api/ and /contracts/.

---

<a id="api-2"></a>
### 2. What is the difference between contract testing and integration testing?

| Field | Value |
| --- | --- |
| **ID** | `api-2` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-2`](/interviews/?lang=en&q=api-2) |

**Expected answer**

Contract testing verifies that consumer and provider agree on the interface (request/response, schema) — can be isolated with mocks/Pact. Integration testing connects real systems (API + DB + queue) validating the technical end-to-end flow.

**Key points**

- Contract: detects breaking changes early, fast
- Integration: validates real wiring, slower, more fragile
- Both complement each other in the pyramid

**Interview tip**

Cite /contracts/ for consumer-driven contracts.

---

<a id="api-3"></a>
### 3. What do you verify beyond a 200 status code?

| Field | Value |
| --- | --- |
| **ID** | `api-3` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-3`](/interviews/?lang=en&q=api-3) |

**Expected answer**

Response body (structure and values), headers (Content-Type, Cache-Control, auth), response time, idempotency, security (no sensitive data leakage), and behavior with invalid payloads.

**Key points**

- Negative testing: missing fields, wrong types, SQL injection
- Boundary values: pagination limits, long strings
- Correlation with database state when needed

**Interview tip**

Show maturity by citing OWASP API Top 10 in security scenarios.

---

<a id="api-4"></a>
### 4. How do you test GraphQL vs REST?

| Field | Value |
| --- | --- |
| **ID** | `api-4` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-4`](/interviews/?lang=en&q=api-4) |

**Expected answer**

GraphQL: validate queries/mutations, partial errors, depth/complexity limits, introspection in non-prod, typed variables. REST: resources, HTTP verbs, standard status codes. GraphQL requires attention to over-fetching and N+1 on the backend.

**Key points**

- GraphQL: test schema, resolver errors, auth per field
- REST: HATEOAS when applicable, versioning
- Tools: Postman, GraphQL Playground, dedicated automation

**Interview tip**

The sandbox has /graphql/ for practice.

---

<a id="api-5"></a>
### 5. What are HTTP methods and when to use each one?

| Field | Value |
| --- | --- |
| **ID** | `api-5` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-5`](/interviews/?lang=en&q=api-5) |

**Expected answer**

GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE (remove). HEAD/OPTIONS for metadata and CORS. Status codes indicate results.

**Key points**

- Idempotent and safe GET
- Non-idempotent POST — be careful with retry
- PUT vs PATCH: replacement vs partial semantics

**Interview tip**

Test method wrong — POST on GET-only endpoint should fail.

---

<a id="api-6"></a>
### 6. What is JSON Schema validation?

| Field | Value |
| --- | --- |
| **ID** | `api-6` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-6`](/interviews/?lang=en&q=api-6) |

**Expected answer**

Schema defines expected structure of JSON — types, required fields, enums. Validating response against schema detects silent breaking changes.

**Key points**

- Tools: ajv, Postman test scripts
- Integrate into CI for contract stability
- Practice in /contracts/

**Interview tip**

Schema versioned along with API.

---

<a id="api-7"></a>
### 7. How to test OAuth 2.0/JWT authentication?

| Field | Value |
| --- | --- |
| **ID** | `api-7` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-7`](/interviews/?lang=en&q=api-7) |

**Expected answer**

Flows: client credentials, authorization code, refresh token. Validate expired token, insufficient scope, tampered signature, alg none attack. Never log full tokens.

**Key points**

- Sandbox /oauth/ for practice
- Test 401 vs 403 correctly
- Clock skew in exp claim

**Interview tip**

Differentiate between auth (who you are) and authz (what you can do).

---

<a id="api-8"></a>
### 8. What is idempotence in APIs and how to test it?

| Field | Value |
| --- | --- |
| **ID** | `api-8` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-8`](/interviews/?lang=en&q=api-8) |

**Expected answer**

The same repeated request produces the same effect — PUT/DELETE must be idempotent. POST generally does not. Double-submit test, network retry, duplicate keys.

**Key points**

- Payment APIs: idempotency-key header
- Second equal POST should not create duplicate
- Logs should show deduplication

**Interview tip**

Classic bug: double charge for retry without idempotency.

---

<a id="api-9"></a>
### 9. How to test pagination, filters and ordering?

| Field | Value |
| --- | --- |
| **ID** | `api-9` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-9`](/interviews/?lang=en&q=api-9) |

**Expected answer**

Validate page/size defaults, max limits, total count, next/prev links, combined filters, sort asc/desc, empty results, invalid params (400).

**Key points**

- Boundary: page=0, size=0, size=99999
- Sort injection if sort field comes from the client
- Consistency between pages — item does not duplicate

**Interview tip**

Performance: large pagination should not timeout.

---

<a id="api-10"></a>
### 10. What is consumer-driven contract testing (Pact)?

| Field | Value |
| --- | --- |
| **ID** | `api-10` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-10`](/interviews/?lang=en&q=api-10) |

**Expected answer**

Consumer sets expectations; provider verifies compliance — detects breaking changes before integration. Runs isolated, fast, versioned.

**Key points**

- Pact Broker centralizes contracts
- Provider verification in the backend CI
- Sandbox /contracts/ demonstrates flow

**Interview tip**

Complements E2E — does not replace periodic real integration testing.

---

<a id="api-11"></a>
### 11. How to test messaging/events (Kafka, RabbitMQ)?

| Field | Value |
| --- | --- |
| **ID** | `api-11` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-11`](/interviews/?lang=en&q=api-11) |

**Expected answer**

Publish event, consume and validate payload, ordering, retry, DLQ, consumer idempotence. Testcontainers for real broker in CI.

**Key points**

- Sandbox /kafka/ for scenarios
- Schema registry for Avro/Protobuf
- Chaos: consumer down, replay

**Interview tip**

Async testing requires waits/polling — not fixed sleep.

---

<a id="api-12"></a>
### 12. Testing strategy for microservices?

| Field | Value |
| --- | --- |
| **ID** | `api-12` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-12`](/interviews/?lang=en&q=api-12) |

**Expected answer**

Unit per service, contract between peers, selective integration, few E2E journeys. Service virtualization for unstable dependencies. Observability correlates trace IDs.

**Key points**

- Test pyramid by service + contract layer
- Ephemeral environment with docker-compose
- Avoid fragile E2E covering 15 services

**Interview tip**

Mention trace ID in logs for E2E failure debugging.

---

<a id="api-13"></a>
### 13. What is Postman Collection and Newman?

| Field | Value |
| --- | --- |
| **ID** | `api-13` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-13`](/interviews/?lang=en&q=api-13) |

**Expected answer**

Collection groups requests, tests and variables. Newman runs collection via CLI — integrates CI. JavaScript test scripts per request.

**Key points**

- Environment variables: dev, staging
- Pre-request scripts for dynamic auth
- HTML report in the pipeline

**Interview tip**

Postman for exploration; code (Supertest) for long maintenance.

---

<a id="api-14"></a>
### 14. How to test rate limiting and throttling?

| Field | Value |
| --- | --- |
| **ID** | `api-14` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-14`](/interviews/?lang=en&q=api-14) |

**Expected answer**

Send requests above the limit, validate 429, Retry-After headers, reset window, behavior by API key vs IP.

**Key points**

- Load tool or script loop
- Check that legit user does not block others
- Graceful degradation

**Interview tip**

Security + performance — OWASP API4 Unrestricted Resource Consumption.

---

<a id="api-15"></a>
### 15. REST vs gRPC — differences for QA?

| Field | Value |
| --- | --- |
| **ID** | `api-15` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-15`](/interviews/?lang=en&q=api-15) |

**Expected answer**

REST: JSON/HTTP, readable, Postman-friendly. gRPC: binary protobuf, streaming, performance — requires specific tools (grpcurl, BloomRPC). Test both: schema, status, deadlines.

**Key points**

- gRPC: strong typing via .proto
- Error codes other than HTTP
- Contract testing also applies

**Interview tip**

Show curiosity if you haven't used gRPC — how would you learn.

---

<a id="api-16"></a>
### 16. How to validate data integrity in API + DB?

| Field | Value |
| --- | --- |
| **ID** | `api-16` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-16`](/interviews/?lang=en&q=api-16) |

**Expected answer**

After POST, DB query confirms registration. Validate transactions, rollback on error, constraints, soft delete vs hard delete, timestamps.

**Key points**

- PostgreSQL Testcontainers in CI
- Sandbox /mongodb/ for NoSQL
- Never test against DB prod

**Interview tip**

API returns 201 but inconsistent DB = trust critical bug.

---

<a id="api-17"></a>
### 17. How does QA validate data in the database without being a DBA?

| Field | Value |
| --- | --- |
| **ID** | `api-17` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-17`](/interviews/?lang=en&q=api-17) |

**Expected answer**

Agreed read-only queries, known fixtures, admin APIs in test env, Testcontainers. Validate API side effects — record created, status correct.

**Key points**

- Sandbox /mongodb/ for NoSQL
- Simple SQL: SELECT after POST
- Never DELETE in shared env without coordination

**Interview tip**

DB Validation catches bugs that API 200 hides.

---

<a id="api-18"></a>
### 18. How to test database migrations?

| Field | Value |
| --- | --- |
| **ID** | `api-18` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-18`](/interviews/?lang=en&q=api-18) |

**Expected answer**

Run up/down migration in staging clone, validate schema, data integrity, rollback plan, performance on large tables. Smoke after migration deploy.

**Key points**

- Backward compatible migrations when possible
- Backup before prod migration
- QA sign-off in post-migration staging

**Interview tip**

Migration failure in prod = severe incident.

---

<a id="api-19"></a>
### 19. What is caching (Redis) from a QA perspective?

| Field | Value |
| --- | --- |
| **ID** | `api-19` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-19`](/interviews/?lang=en&q=api-19) |

**Expected answer**

Cache speeds up reading — incorrect invalidation causes stale data. Test consistency after update/delete, TTL expiry, cache miss, concurrent updates.

**Key points**

- Sandbox /redis/ with auth
- Bug: UI shows old data after edit
- Load test with warm vs cold cache

**Interview tip**

CVE awareness: Redis must require authentication.

---

<a id="api-20"></a>
### 20. How to test event-driven consistency?

| Field | Value |
| --- | --- |
| **ID** | `api-20` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-20`](/interviews/?lang=en&q=api-20) |

**Expected answer**

After action, polling until state converges or timeout. Validate partial order, idempotent duplicates, DLQ for failures.

**Key points**

- Async ≠ broken — document expected delay
- Sandbox /kafka/ patterns
- Avoid sleep(5000) — use retry with backoff

**Interview tip**

Product question: "how much delay is acceptable?"

---

<a id="api-21"></a>
### 21. How to test HTTP 400 response?

| Field | Value |
| --- | --- |
| **ID** | `api-21` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-21`](/interviews/?lang=en&q=api-21) |

**Expected answer**

Bad Request — malformed payload. Test for invalid fields, JSON syntax error, wrong type.

**Key points**

- Payload triggering 400
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — status 400 must be explicit.

---

<a id="api-22"></a>
### 22. How to test HTTP 401 response?

| Field | Value |
| --- | --- |
| **ID** | `api-22` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-22`](/interviews/?lang=en&q=api-22) |

**Expected answer**

Unauthorized — missing or invalid auth. Test no token, expired token, malformed token.

**Key points**

- Payload triggering 401
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — 401 status must be explicit.

---

<a id="api-23"></a>
### 23. How to test HTTP 403 response?

| Field | Value |
| --- | --- |
| **ID** | `api-23` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-23`](/interviews/?lang=en&q=api-23) |

**Expected answer**

Forbidden — authenticated but without permission. Test insufficient role, resource ownership.

**Key points**

- Payload triggering 403
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — 403 status must be explicit.

---

<a id="api-24"></a>
### 24. How to test HTTP 404 response?

| Field | Value |
| --- | --- |
| **ID** | `api-24` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-24`](/interviews/?lang=en&q=api-24) |

**Expected answer**

Not Found — non-existent resource. Test invalid ID, wrong endpoint, soft-deleted resource.

**Key points**

- Payload triggering 404
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — 404 status must be explicit.

---

<a id="api-25"></a>
### 25. How to test HTTP 409 response?

| Field | Value |
| --- | --- |
| **ID** | `api-25` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-25`](/interviews/?lang=en&q=api-25) |

**Expected answer**

Conflict — conflicting state. Test duplicate create, version mismatch, concurrent edit.

**Key points**

- Payload triggering 409
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — 409 status must be explicit.

---

<a id="api-26"></a>
### 26. How to test HTTP 422 response?

| Field | Value |
| --- | --- |
| **ID** | `api-26` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-26`](/interviews/?lang=en&q=api-26) |

**Expected answer**

Unprocessable Entity — Semantic validation failed. Test business rule violations.

**Key points**

- Payload triggering 422
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — status 422 must be explicit.

---

<a id="api-27"></a>
### 27. How to test HTTP 429 response?

| Field | Value |
| --- | --- |
| **ID** | `api-27` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-27`](/interviews/?lang=en&q=api-27) |

**Expected answer**

Too Many Requests — rate limit. Test burst requests, Retry-After header.

**Key points**

- Payload triggering 429
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — status 429 must be explicit.

---

<a id="api-28"></a>
### 28. How to test HTTP 500 response?

| Field | Value |
| --- | --- |
| **ID** | `api-28` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-28`](/interviews/?lang=en&q=api-28) |

**Expected answer**

Internal Server Error — bug server. Test graceful error handling, no stack trace leak.

**Key points**

- Payload triggering 500
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — status 500 must be explicit.

---

<a id="api-29"></a>
### 29. How to test HTTP 502 response?

| Field | Value |
| --- | --- |
| **ID** | `api-29` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-29`](/interviews/?lang=en&q=api-29) |

**Expected answer**

Bad Gateway — upstream down. Fallback test, circuit breaker, user message.

**Key points**

- Payload triggering 502
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — status 502 must be explicit.

---

<a id="api-30"></a>
### 30. How to test HTTP 503 response?

| Field | Value |
| --- | --- |
| **ID** | `api-30` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-30`](/interviews/?lang=en&q=api-30) |

**Expected answer**

Service Unavailable — maintenance/overload. Retry test, health check, queue.

**Key points**

- Payload triggering 503
- Response body structure
- Headers and error format

**Interview tip**

Negative testing essential — status 503 must be explicit.

---

<a id="api-31"></a>
### 31. How to test API versioning?

| Field | Value |
| --- | --- |
| **ID** | `api-31` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-31`](/interviews/?lang=en&q=api-31) |

**Expected answer**

URL path (/v1/), header (Accept-Version), query param — validate backward compatibility, deprecation headers, sunset dates.

**Key points**

- v1 clients still work when v2 ships
- Breaking change = major version
- Contract tests per version

---

<a id="api-32"></a>
### 32. What is HATEOAS?

| Field | Value |
| --- | --- |
| **ID** | `api-32` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-32`](/interviews/?lang=en&q=api-32) |

**Expected answer**

Hypermedia links in response guide client — test links present, correct rel types, navigable API without hardcoded URLs.

**Key points**

- Self-discoverable API
- Link relation validation
- Less common in modern REST

---

<a id="api-33"></a>
### 33. How to test webhooks?

| Field | Value |
| --- | --- |
| **ID** | `api-33` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-33`](/interviews/?lang=en&q=api-33) |

**Expected answer**

Receive endpoint in test, trigger event, validate payload signature, retry on failure, idempotency, ordering.

**Key points**

- ngrok/localtunnel for local dev
- Webhook secret validation
- Timeout and retry behavior

---

<a id="api-34"></a>
### 34. How to test API composition/BFF?

| Field | Value |
| --- | --- |
| **ID** | `api-34` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-34`](/interviews/?lang=en&q=api-34) |

**Expected answer**

Backend-for-Frontend aggregates multiple services — test partial failure, timeout cascade, response aggregation correctness.

**Key points**

- circuit breaker for downstream
- Fallback values
- Latency budget

---

<a id="api-35"></a>
### 35. What is OpenAPI/Swagger in QA?

| Field | Value |
| --- | --- |
| **ID** | `api-35` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-35`](/interviews/?lang=en&q=api-35) |

**Expected answer**

Spec defines API contract — generate tests, mock servers, validate responses against spec automatically.

**Key points**

- Practice /api/ docs
- Spec drift detection in CI
- Mock from OpenAPI

---

<a id="api-36"></a>
### 36. How to test batch/bulk endpoints?

| Field | Value |
| --- | --- |
| **ID** | `api-36` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-36`](/interviews/?lang=en&q=api-36) |

**Expected answer**

Partial success responses, transaction rollback, size limits, duplicate handling, progress tracking.

**Key points**

- 202 Accepted async batch
- Individual item errors in array
- Timeout on large batch

---

<a id="api-37"></a>
### 37. How to test API backward compatibility?

| Field | Value |
| --- | --- |
| **ID** | `api-37` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-37`](/interviews/?lang=en&q=api-37) |

**Expected answer**

Consumer contract tests, schema evolution rules, additive changes only in minor version, regression suite per version.

**Key points**

- Breaking: remove field, change type
- Non-breaking: add optional field
- Deprecation period enforced

---

<a id="api-38"></a>
### 38. How to test CORS?

| Field | Value |
| --- | --- |
| **ID** | `api-38` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-38`](/interviews/?lang=en&q=api-38) |

**Expected answer**

Preflight OPTIONS, allowed origins, credentials, blocked cross-origin requests from untrusted domains.

**Key points**

- Access-Control-Allow-Origin
- Wildcard vs specific origin
- Browser enforces — Postman bypasses

---

<a id="api-39"></a>
### 39. How to test content negotiation?

| Field | Value |
| --- | --- |
| **ID** | `api-39` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-39`](/interviews/?lang=en&q=api-39) |

**Expected answer**

Accept header application/json vs xml, Accept-Language, 406 Not Acceptable for unsupported types.

**Key points**

- Default content type
- UTF-8 Charset
- Error format matches Accept

---

<a id="api-40"></a>
### 40. What is Postman pre-request script?

| Field | Value |
| --- | --- |
| **ID** | `api-40` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-40`](/interviews/?lang=en&q=api-40) |

**Expected answer**

JavaScript runs before request — set dynamic token, timestamp, signature. Enables automated authentication flows.

**Key points**

- pm.environment.set()
- Chain requests in collection
- Newman runs scripts in CI

---

<a id="api-41"></a>
### 41. How to test saga/distributed transactions?

| Field | Value |
| --- | --- |
| **ID** | `api-41` |
| **Category** | API & Backend |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=api-41`](/interviews/?lang=en&q=api-41) |

**Expected answer**

Multi-step distributed flow — compensate on failure, eventual consistency, outbox pattern validation.

**Key points**

- Sandbox /kafka/ events
- Choreography vs orchestration
- Failure injection per step

---

<a id="api-42"></a>
### 42. How to test cursor-based pagination API?

| Field | Value |
| --- | --- |
| **ID** | `api-42` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-42`](/interviews/?lang=en&q=api-42) |

**Expected answer**

Cursor token in response, next page with cursor, expired cursor, empty next cursor at end.

**Key points**

- Stable sort required
- Cursor tamper rejected
- Performance vs offset pagination

---

<a id="api-43"></a>
### 43. How to validate API response time SLA?

| Field | Value |
| --- | --- |
| **ID** | `api-43` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-43`](/interviews/?lang=en&q=api-43) |

**Expected answer**

Assert response.time < threshold in Postman/K6 — p95 budget per endpoint, fail CI on regression.

**Key points**

- Warm up before measuring
- Isolate network variance
- Practice /perf/

---

<a id="api-44"></a>
### 44. What is fuzz testing in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-44` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-44`](/interviews/?lang=en&q=api-44) |

**Expected answer**

Random/malformed inputs look for crashes — AFL, RESTler, Schemathesis. Security + robustness.

**Key points**

- Only in authorized env
- Seed corpus from valid requests
- Find parser edge cases

---

<a id="api-45"></a>
### 45. How to test health check endpoints?

| Field | Value |
| --- | --- |
| **ID** | `api-45` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-45`](/interviews/?lang=en&q=api-45) |

**Expected answer**

/health, /ready, /live — 200 when healthy, 503 when degraded. K8s probes depend on these.

**Key points**

- Liveness vs readiness difference
- Dependency check included or separate
- No authentication on health typically

---

<a id="api-46"></a>
### 46. How does QA use Postman in everyday life?

| Field | Value |
| --- | --- |
| **ID** | `api-46` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-46`](/interviews/?lang=en&q=api-46) |

**Expected answer**

API development/testing — collections, environments, mocks, monitors. Newman for CI.

**Key points**

- Practice /api/
- Collection runner
- Team workspaces

**Interview tip**

Please cite real experience with Postman if possible.

---

<a id="api-47"></a>
### 47. How to test JSON schema validation in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-47` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-47`](/interviews/?lang=en&q=api-47) |

**Expected answer**

Request/response against JSON Schema — required fields, types, enums, nested objects.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-48"></a>
### 48. How to test custom headers in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-48` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-48`](/interviews/?lang=en&q=api-48) |

**Expected answer**

X-Request-ID tracing, X-API-Key, documented and validated custom headers.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-49"></a>
### 49. How to test content-type in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-49` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-49`](/interviews/?lang=en&q=api-49) |

**Expected answer**

application/json, multipart/form-data, application/xml — reject unsupported with 415.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-50"></a>
### 50. How to test UTF-8 encoding in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-50` |
| **Category** | API & Backend |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=api-50`](/interviews/?lang=en&q=api-50) |

**Expected answer**

Special characters, emoji, RTL text in JSON strings — on mojibake.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-51"></a>
### 51. How to test null vs absent in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-51` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-51`](/interviews/?lang=en&q=api-51) |

**Expected answer**

Omitted field vs explicit null — different semantics, document behavior.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-52"></a>
### 52. How to test empty arrays in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-52` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-52`](/interviews/?lang=en&q=api-52) |

**Expected answer**

[] vs null vs missing — API-wide consistency.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-53"></a>
### 53. How to test for invalid UUIDs in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-53` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-53`](/interviews/?lang=en&q=api-53) |

**Expected answer**

Malformed UUID rejected 400, not 500.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-54"></a>
### 54. How to test ISO8601 timestamps in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-54` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-54`](/interviews/?lang=en&q=api-54) |

**Expected answer**

Timezone Z or offset, invalid date rejected, leap seconds awareness.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-55"></a>
### 55. How to test soft delete in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-55` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-55`](/interviews/?lang=en&q=api-55) |

**Expected answer**

Deleted resource returns 404 or 410, not in list, restore if supported.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

<a id="api-56"></a>
### 56. How to test audit fields in APIs?

| Field | Value |
| --- | --- |
| **ID** | `api-56` |
| **Category** | API & Backend |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=api-56`](/interviews/?lang=en&q=api-56) |

**Expected answer**

createdAt, updatedAt, createdBy auto-populated correctly.

**Key points**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Interview tip**

API details impress in vague backend-heavy.

---

## CI/CD

<a id="cicd-1"></a>
### 1. What is QA's role in CI/CD?

| Field | Value |
| --- | --- |
| **ID** | `cicd-1` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-1`](/interviews/?lang=en&q=cicd-1) |

**Expected answer**

QA defines which tests run at each stage (PR, merge, nightly, pre-prod), quality gates, failure artifacts, and monitors suite health. Collaborates with DevOps for fast feedback without unnecessarily blocking delivery.

**Key points**

- PR: lint + unit + fast API/E2E smoke
- Main: full or parallelized regression
- Deploy: post-deploy smoke + canary checks

**Interview tip**

Templates at /cicd/ — mention cache, parallelism, and fail fast.

---

<a id="cicd-2"></a>
### 2. What is a quality gate?

| Field | Value |
| --- | --- |
| **ID** | `cicd-2` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-2`](/interviews/?lang=en&q=cicd-2) |

**Expected answer**

Objective criteria a build/release must meet before advancing — e.g., 0 critical test failures, minimum coverage, 0 high vulnerabilities, performance budget. Automated in the pipeline when possible.

**Key points**

- Avoid subjective gates ("QA approved manually") as the only blocker
- Differentiate PR gate vs. production gate
- Document exceptions with risk acceptance

**Interview tip**

Relate to the squad's Definition of Done.

---

<a id="cicd-3"></a>
### 3. How do you reduce pipeline feedback time without losing coverage?

| Field | Value |
| --- | --- |
| **ID** | `cicd-3` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-3`](/interviews/?lang=en&q=cicd-3) |

**Expected answer**

Parallelize by shard, run smoke on PR and full suite async, test impact analysis (only tests related to the diff), dependency cache, ephemeral environments, and separate suites by tag.

**Key points**

- Fail fast: unit before E2E
- Quarantine flaky tests — do not block 40 min for 1 test
- Metrics: average pipeline time, failure rate per stage

**Interview tip**

Show engineering thinking, not just "run everything always".

---

<a id="cicd-4"></a>
### 4. What is CI pipeline?

| Field | Value |
| --- | --- |
| **ID** | `cicd-4` |
| **Category** | CI/CD |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=cicd-4`](/interviews/?lang=en&q=cicd-4) |

**Expected answer**

Automated push/PR sequence: checkout, install, lint, build, test, artifact. Feedback in minutes. Failure blocks merge if configured.

**Key points**

- Stages: build → test → deploy
- YAML versioned in the repo
- Badges in README show health

**Interview tip**

Explain pipelines you have used (GitHub Actions, etc.).

---

<a id="cicd-5"></a>
### 5. What is test artifact in CI?

| Field | Value |
| --- | --- |
| **ID** | `cicd-5` |
| **Category** | CI/CD |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=cicd-5`](/interviews/?lang=en&q=cicd-5) |

**Expected answer**

Outputs saved when tests run: JUnit XML, HTML report, screenshots, videos, traces, coverage. Essential for debugging intermittent IC failures.

**Key points**

- Upload on failure always
- Retention 7–30 days
- JUnit parser integrates with GitHub Checks

**Interview tip**

Without artifact, CI flake debugging is guesswork.

---

<a id="cicd-6"></a>
### 6. How to configure smoke tests in deployment?

| Field | Value |
| --- | --- |
| **ID** | `cicd-6` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-6`](/interviews/?lang=en&q=cicd-6) |

**Expected answer**

Minimum post-deployment suite in staging/prod: health check, login, critical transaction. Failure triggers rollback or alert. Runs against real URL with test credentials.

**Key points**

- Separate smoke from complete regression
- Synthetic continuous monitoring
- Feature flag off if smoke fails

**Interview tip**

Smoke in prod with isolated test data — never affect customers.

---

<a id="cicd-7"></a>
### 7. What is CD (Continuous Deployment) vs Continuous Delivery?

| Field | Value |
| --- | --- |
| **ID** | `cicd-7` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-7`](/interviews/?lang=en&q=cicd-7) |

**Expected answer**

Continuous Delivery: software that is always deployable, manual or approved deployment. Continuous Deployment: every commit that passes pipeline automatically goes to prod. QA defines trust in gates.

**Key points**

- Delivery: human release button
- Deployment: fully automated
- Feature flags reduce CD risk

**Interview tip**

Mention which model the company uses and how QA adapts.

---

<a id="cicd-8"></a>
### 8. How to deal with secrets in CI?

| Field | Value |
| --- | --- |
| **ID** | `cicd-8` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-8`](/interviews/?lang=en&q=cicd-8) |

**Expected answer**

Secrets in vault/GitHub Secrets — never in code or logs. Rotate regularly. Tests use sandbox credentials. Masking in CI logs.

**Key points**

- OIDC for cloud without static keys
- Separate secrets by environment
- Scan repo with gitleaks/trufflehog

**Interview tip**

QA must report secret exposed — shared responsibility.

---

<a id="cicd-9"></a>
### 9. What is matrix build in GitHub Actions?

| Field | Value |
| --- | --- |
| **ID** | `cicd-9` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-9`](/interviews/?lang=en&q=cicd-9) |

**Expected answer**

Runs job with multiple combinations — e.g.: Node 18/20 × OS ubuntu/windows. Ensures cross-platform compatibility.

**Key points**

- fail-fast: false to see all combinations
- Caching by matrix leg
- Shard tests within each leg

**Interview tip**

Large matrix increases CI cost — be intentional.

---

<a id="cicd-10"></a>
### 10. How to implement deployment gates with tests?

| Field | Value |
| --- | --- |
| **ID** | `cicd-10` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-10`](/interviews/?lang=en&q=cicd-10) |

**Expected answer**

Sequential stages: unit → integration → E2E staging → manual approval (optional) → prod smoke. Quality metrics (coverage delta, vuln scan) as gates.

**Key points**

- Canary: 5% traffic + monitor error rate
- Blue-green: instant rollback switch
- DORA metrics: deployment frequency, MTTR

**Interview tip**

Relate gates to business risk appetite.

---

<a id="cicd-11"></a>
### 11. Monorepo testing strategy?

| Field | Value |
| --- | --- |
| **ID** | `cicd-11` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-11`](/interviews/?lang=en&q=cicd-11) |

**Expected answer**

Affected detection (only tests changed packages), aggressive caching, shared fixtures, contract between packages. Tools: Nx, Turborepo, Bazel.

**Key points**

- Path filters in CI trigger
- Shared lint/test config
- Avoid run all on every PR

**Interview tip**

Monorepo without optimization = 2 hour pipeline.

---

<a id="cicd-12"></a>
### 12. What is flaky test quarantine in the pipeline?

| Field | Value |
| --- | --- |
| **ID** | `cicd-12` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-12`](/interviews/?lang=en&q=cicd-12) |

**Expected answer**

Moved unstable tests to separate job that doesn't block merge — while investigating fix. Mandatory ticket with owner and SLA.

**Key points**

- Quarantine ≠ delete
- Metric: % quarantined trending down
- Re-enable after fix verified

**Interview tip**

Clear policy prevents quarantine from becoming a trash bin.

---

<a id="cicd-13"></a>
### 13. What does a pipeline linter do?

| Field | Value |
| --- | --- |
| **ID** | `cicd-13` |
| **Category** | CI/CD |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=cicd-13`](/interviews/?lang=en&q=cicd-13) |

**Expected answer**

Analyzes code statically — ESLint, Prettier, style violations. Fail fast before expensive testing. Quality shift-left.

**Key points**

- Lint runs in seconds
- Pre-commit hook + CI
- Test code must also have lint

**Interview tip**

Lint failing in PR is faster feedback than E2E.

---

<a id="cicd-14"></a>
### 14. What is GitHub Actions?

| Field | Value |
| --- | --- |
| **ID** | `cicd-14` |
| **Category** | CI/CD |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=cicd-14`](/interviews/?lang=en&q=cicd-14) |

**Expected answer**

Native CI/CD GitHub — YAML workflows triggered on push/PR. Jobs, steps, actions marketplace.

**Key points**

- workflow in .github/workflows/
- Secrets in repo settings
- Templates in /cicd/

---

<a id="cicd-15"></a>
### 15. What is Jenkins?

| Field | Value |
| --- | --- |
| **ID** | `cicd-15` |
| **Category** | CI/CD |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=cicd-15`](/interviews/?lang=en&q=cicd-15) |

**Expected answer**

Self-hosted CI server — Groovy/Jenkinsfile pipelines. Legacy enterprise, highly customizable, maintenance heavy.

**Key points**

- Plugins ecosystem
- Agent nodes for parallel
- Migration to cloud CI trend

---

<a id="cicd-16"></a>
### 16. What is GitLab CI?

| Field | Value |
| --- | --- |
| **ID** | `cicd-16` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-16`](/interviews/?lang=en&q=cicd-16) |

**Expected answer**

Integrated CI/CD in GitLab — .gitlab-ci.yml, stages, runners, container registry built-in.

**Key points**

- Include templates
- Merge request pipelines
- Review apps for preview env

---

<a id="cicd-17"></a>
### 17. What is Docker in CI?

| Field | Value |
| --- | --- |
| **ID** | `cicd-17` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-17`](/interviews/?lang=en&q=cicd-17) |

**Expected answer**

Containerized build/test — reproducible env, services (DB, Redis) as sidecar containers.

**Key points**

- Practice /docker/
- Layer cache for speed
- Testcontainers alternative

---

<a id="cicd-18"></a>
### 18. What is pipeline as code?

| Field | Value |
| --- | --- |
| **ID** | `cicd-18` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-18`](/interviews/?lang=en&q=cicd-18) |

**Expected answer**

CI config versioned in repo — reviewable, auditable, reproducible. YAML/Groovy alongside application code.

**Key points**

- PR changes to pipeline reviewed
- Same branching strategy
- Rollback pipeline versions

---

<a id="cicd-19"></a>
### 19. How do I cache dependencies in CI?

| Field | Value |
| --- | --- |
| **ID** | `cicd-19` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-19`](/interviews/?lang=en&q=cicd-19) |

**Expected answer**

actions/cache, npm ci with cache key on lockfile — reduces install from minutes to seconds.

**Key points**

- Cache invalidation on lock change
- Don't cache node_modules blindly
- Measure cache hit rate

---

<a id="cicd-20"></a>
### 20. What is deployment pipeline vs build pipeline?

| Field | Value |
| --- | --- |
| **ID** | `cicd-20` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-20`](/interviews/?lang=en&q=cicd-20) |

**Expected answer**

Build: compile, test, artifact. Deploy: promote artifact through envs staging→prod with gates.

**Key points**

- Same artifact all envs
- Config per environment
- Immutable infrastructure

---

<a id="cicd-21"></a>
### 21. How to implement preview environments?

| Field | Value |
| --- | --- |
| **ID** | `cicd-21` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-21`](/interviews/?lang=en&q=cicd-21) |

**Expected answer**

PR triggers ephemeral env — test feature branch in isolation. Heroku review apps, Vercel previews, K8s namespaces.

**Key points**

- Auto-delete after merge
- Seed data for preview
- E2E against preview URL

---

<a id="cicd-22"></a>
### 22. What is semantic release?

| Field | Value |
| --- | --- |
| **ID** | `cicd-22` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-22`](/interviews/?lang=en&q=cicd-22) |

**Expected answer**

Automated versioning from commit messages — feat: minor, fix: patch, BREAKING: major. Auto-generated changelog.

**Key points**

- Conventional commits required
- QA validates release notes
- Tag trigger deployment

---

<a id="cicd-23"></a>
### 23. How to run tests in a CI container?

| Field | Value |
| --- | --- |
| **ID** | `cicd-23` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-23`](/interviews/?lang=en&q=cicd-23) |

**Expected answer**

Official Cypress/Playwright Docker images — include pre-installed browsers. Consistent with local Docker.

**Key points**

- Shared memory for Chrome
- Video artifacts from container
- Non-root user security

---

<a id="cicd-24"></a>
### 24. What is trunk-based development for QA?

| Field | Value |
| --- | --- |
| **ID** | `cicd-24` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-24`](/interviews/?lang=en&q=cicd-24) |

**Expected answer**

Short-lived branches, feature flags, continuous integration on main — QA tests on main frequently, not long branches.

**Key points**

- Feature flags decouple deploy/release
- Daily merges reduce merge hell
- Toggles tested on/off

---

<a id="cicd-25"></a>
### 25. How to notify CI failures?

| Field | Value |
| --- | --- |
| **ID** | `cicd-25` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-25`](/interviews/?lang=en&q=cicd-25) |

**Expected answer**

Slack/Teams webhook on failure — include test report link, branch, author. Fix or quarantine quickly.

**Key points**

- Notify on main failures only option
- Flaky alert separate channel
- On-call rotation for CI infrastructure

---

<a id="cicd-26"></a>
### 26. What is build artifact immutability?

| Field | Value |
| --- | --- |
| **ID** | `cicd-26` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-26`](/interviews/?lang=en&q=cicd-26) |

**Expected answer**

Once built, artifact never rebuilt for prod — same binary through staging and prod. Config externalized.

**Key points**

- Hash/tag traceability
- Reproducible builds
- QA signs same artifact tested

---

<a id="cicd-27"></a>
### 27. How to measure DORA metrics?

| Field | Value |
| --- | --- |
| **ID** | `cicd-27` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-27`](/interviews/?lang=en&q=cicd-27) |

**Expected answer**

Deployment frequency, lead time, change failure rate, MTTR — QA impacts change failure rate and MTTR via test quality.

**Key points**

- Four keys book reference
- Improve tests → lower CFR
- Dashboard for leadership

---

<a id="cicd-28"></a>
### 28. What is scheduled pipeline (nightly)?

| Field | Value |
| --- | --- |
| **ID** | `cicd-28` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-28`](/interviews/?lang=en&q=cicd-28) |

**Expected answer**

Cron trigger full regression, perf tests, security scans — catches issues missed in PR smoke.

**Key points**

- Off-hours for long suites
- Alert on failure morning
- Trend flaky over time

---

<a id="cicd-29"></a>
### 29. How does QA use Docker Compose in everyday life?

| Field | Value |
| --- | --- |
| **ID** | `cicd-29` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-29`](/interviews/?lang=en&q=cicd-29) |

**Expected answer**

Multi-container local env — app + DB + redis. QA reproduces prod-like stack locally.

**Key points**

- Practice /docker/
- Health checks in composition
- Seed scripts on startup

**Interview tip**

Please cite real experience with Docker Compose if possible.

---

<a id="cicd-30"></a>
### 30. How does QA use SonarQube in everyday life?

| Field | Value |
| --- | --- |
| **ID** | `cicd-30` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-30`](/interviews/?lang=en&q=cicd-30) |

**Expected answer**

Code quality gate — bugs, vulnerabilities, code smells, coverage. QA reviews quality gate failures.

**Key points**

- Quality gate on PR
- Security hotspots
- Not substitute for functional tests

**Interview tip**

Please cite real experience with SonarQube if possible.

---

<a id="cicd-31"></a>
### 31. What is DevOps and what is its relevance to QA?

| Field | Value |
| --- | --- |
| **ID** | `cicd-31` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-31`](/interviews/?lang=en&q=cicd-31) |

**Expected answer**

Culture + practices unifying dev and ops — CI/CD, IaC, monitoring. QA is part of DevOps, not separate silo.

**Key points**

- Shared responsibility product quality
- You build it you run it
- QA enables fast feedback

**Interview tip**

Relate DevOps to your workflow.

---

<a id="cicd-32"></a>
### 32. What is SRE and what is its relevance to QA?

| Field | Value |
| --- | --- |
| **ID** | `cicd-32` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-32`](/interviews/?lang=en&q=cicd-32) |

**Expected answer**

Site Reliability Engineering — SLI/SLO, error budgets, toil reduction. QA aligns tests with SLO validation.

**Key points**

- Error budget policy
- Blameless postmortems
- Toil vs engineering work

**Interview tip**

Relate SRE to your workflow.

---

<a id="cicd-33"></a>
### 33. What is Platform engineering and what is its relevance for QA?

| Field | Value |
| --- | --- |
| **ID** | `cicd-33` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-33`](/interviews/?lang=en&q=cicd-33) |

**Expected answer**

Internal developer platform — self-service envs, golden paths. QA consumes platform for test envs.

**Key points**

- Ephemeral environments
- Test data as a service
- Developer experience focus

**Interview tip**

Relate Platform engineering with your workflow.

---

<a id="cicd-34"></a>
### 34. What is CircleCI?

| Field | Value |
| --- | --- |
| **ID** | `cicd-34` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-34`](/interviews/?lang=en&q=cicd-34) |

**Expected answer**

Cloud CI — config.yml, reusable orbs, Docker executors. Popular in startups.

**Key points**

- Parallelism by resource class
- SSH debug failed job
- Compare GitHub Actions

---

<a id="cicd-35"></a>
### 35. What is Azure DevOps Pipelines?

| Field | Value |
| --- | --- |
| **ID** | `cicd-35` |
| **Category** | CI/CD |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=cicd-35`](/interviews/?lang=en&q=cicd-35) |

**Expected answer**

Microsoft CI/CD — YAML pipelines, boards integration, test plans. Enterprise .NET common.

**Key points**

- Multi-stage pipelines
- Artifact feeds
- Test plan integration

---

<a id="cicd-36"></a>
### 36. How to implement progressive delivery?

| Field | Value |
| --- | --- |
| **ID** | `cicd-36` |
| **Category** | CI/CD |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=cicd-36`](/interviews/?lang=en&q=cicd-36) |

**Expected answer**

Canary, blue-green, feature flags combined — gradual rollout with automated rollback on metrics.

**Key points**

- Flag + canary together
- Metrics-driven rollback
- QA defines success criteria

---

## Performance

<a id="perf-1"></a>
### 1. Which performance metrics do you monitor?

| Field | Value |
| --- | --- |
| **ID** | `perf-1` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-1`](/interviews/?lang=en&q=perf-1) |

**Expected answer**

Latency (p50, p95, p99), throughput (RPS), error rate, resource utilization (CPU, memory), and UX metrics such as LCP, FID, CLS for web. I define SLAs/SLOs with the business.

**Key points**

- Load test: sustained expected load
- Stress test: breaking point
- Spike/soak: sudden peaks and memory leaks

**Interview tip**

Tools: k6, JMeter, Lighthouse — practice on /perf/.

---

<a id="perf-2"></a>
### 2. How do you plan a load test?

| Field | Value |
| --- | --- |
| **ID** | `perf-2` |
| **Category** | Performance |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=perf-2`](/interviews/?lang=en&q=perf-2) |

**Expected answer**

I define objectives (e.g., 1000 RPS with p95 < 300ms), realistic user profile, test data, representative environment, critical scenarios, ramp-up, success/failure criteria, and APM monitoring during the test.

**Key points**

- Never test only the homepage — model real journeys
- Warm-up before measuring
- Correlate bottlenecks: DB, cache, network, code

**Interview tip**

Mention that perf testing in a tiny environment does not predict production — communicate limitations.

---

<a id="perf-3"></a>
### 3. What is load testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-3` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-3`](/interviews/?lang=en&q=perf-3) |

**Expected answer**

Simulates expected user/request load to validate behavior under normal use. Measures latency, throughput, errors — baseline before large releases.

**Key points**

- k6, JMeter, Gatling
- Practice in /perf/
- Representative environment

**Interview tip**

Differentiate load (expected) from stress (beyond the limit).

---

<a id="perf-4"></a>
### 4. What is stress testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-4` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-4`](/interviews/?lang=en&q=perf-4) |

**Expected answer**

Pushes system beyond normal load until failure — finds breaking point, graceful degradation, recovery. Answer "how many users until it drops?".

**Key points**

- Aggressive ramp-up
- Monitor CPU, memory, connections
- Document behavior on failure

**Interview tip**

Business wants to know maximum capacity for Black Friday.

---

<a id="perf-5"></a>
### 5. What are SLI, SLO and SLA?

| Field | Value |
| --- | --- |
| **ID** | `perf-5` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-5`](/interviews/?lang=en&q=perf-5) |

**Expected answer**

SLI: measured metric (p99 latency). SLO: internal target (p99 < 300ms). SLA: contractual commitment with penalty. QA aligns perf tests with SLOs.

**Key points**

- Error budget: margin before violating SLO
- Perf tests validate SLO in staging
- Synthetic checks monitor SLO in prod

**Interview tip**

Show that you think about business, not just RPS.

---

<a id="perf-6"></a>
### 6. How to identify bottlenecks in performance testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-6` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-6`](/interviews/?lang=en&q=perf-6) |

**Expected answer**

Correlate metrics: if low CPU but high latency → DB or network. APM traces, slow query log, connection pool exhaustion. Test one variable at a time.

**Key points**

- Common bottlenecks: N+1 queries, cache miss, lock
- Flame graphics for CPU
- Network waterfall for frontend

**Interview tip**

Don’t optimize before measuring — profiling first.

---

<a id="perf-7"></a>
### 7. What is soak/endurance testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-7` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-7`](/interviews/?lang=en&q=perf-7) |

**Expected answer**

Sustained load for hours/days — detects memory leaks, connection leaks, disk fill, cache degradation. Complements short duration load.

**Key points**

- Run overnight in staging
- Monitor heap growth
- Especially important for long-running microservices

**Interview tip**

Subtle leak only appears after 8+ hours.

---

<a id="perf-8"></a>
### 8. Core Web Vitals — what should QA validate?

| Field | Value |
| --- | --- |
| **ID** | `perf-8` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-8`](/interviews/?lang=en&q=perf-8) |

**Expected answer**

LCP (loading), INP (interactivity), CLS (visual stability). Lighthouse CI in the pipeline, RUM in prod. Budgets per critical page.

**Key points**

- LCP < 2.5s good threshold
- Test mobile throttling
- Frontend perf regression as functional testing

**Interview tip**

Performance is a testable non-functional requirement.

---

<a id="perf-9"></a>
### 9. How to prevent load testing from causing an incident?

| Field | Value |
| --- | --- |
| **ID** | `perf-9` |
| **Category** | Performance |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=perf-9`](/interviews/?lang=en&q=perf-9) |

**Expected answer**

Only run in a dedicated environment, known rate limit, warn ops, synthetic data, agreed time, kill switch. Never point load tool to prod without authorization.

**Key points**

- Staging with infra parity
- Gradual ramp-up
- Real-time monitoring during testing

**Interview tip**

Real story of accidental prod load makes a bad impression — avoid.

---

<a id="perf-10"></a>
### 10. Capacity planning with performance data?

| Field | Value |
| --- | --- |
| **ID** | `perf-10` |
| **Category** | Performance |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=perf-10`](/interviews/?lang=en&q=perf-10) |

**Expected answer**

Extrapolate: if 100 VUs = 200 RPS with p95 100ms, how many servers for 2000 RPS? Include 30% headroom, cost, auto-scaling triggers.

**Key points**

- Load test results feed into infrastructure
- Re-test after major architecture change
- Document assumptions

**Interview tip**

QA delivers data; infra decides scaling — collaboration.

---

<a id="perf-11"></a>
### 11. What is spike testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-11` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-11`](/interviews/?lang=en&q=perf-11) |

**Expected answer**

Sudden increase in load — simulates viral traffic, flash sale, DDoS-like pattern. Validates auto-scale and recovery.

**Key points**

- 0 → max VUs in seconds
- Observe cold start, queue backlog
- Compare with gradual ramp

**Interview tip**

Black Friday is spike, not gradual load.

---

<a id="perf-12"></a>
### 12. Frontend vs backend performance — difference for QA?

| Field | Value |
| --- | --- |
| **ID** | `perf-12` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-12`](/interviews/?lang=en&q=perf-12) |

**Expected answer**

Frontend: bundle size, render, assets, CDN, CWV. Backend: query time, cache, API latency, throughput. Both affect UX — test at the right layer.

**Key points**

- DevTools Network tab for frontend
- APM for backend
- N+1 is backend; CLS is frontend

**Interview tip**

"Slow" bug needs layer diagnosis before fix.

---

<a id="perf-13"></a>
### 13. What is k6?

| Field | Value |
| --- | --- |
| **ID** | `perf-13` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-13`](/interviews/?lang=en&q=perf-13) |

**Expected answer**

Modern load testing tool — JavaScript scripts, CLI, Grafana integration. Open source core.

**Key points**

- Thresholds in script
- Practice /perf/
- Cloud k6 for distributed load

---

<a id="perf-14"></a>
### 14. What is JMeter?

| Field | Value |
| --- | --- |
| **ID** | `perf-14` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-14`](/interviews/?lang=en&q=perf-14) |

**Expected answer**

Apache JMeter — GUI and CLI load testing. Mature, XML plans, plugins. Common enterprise legacy.

**Key points**

- Thread groups
- Listeners for reports
- Distributed JMeter for scale

---

<a id="perf-15"></a>
### 15. What is Gatling?

| Field | Value |
| --- | --- |
| **ID** | `perf-15` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-15`](/interviews/?lang=en&q=perf-15) |

**Expected answer**

Scala DSL load testing — high performance, elegant HTML reports. Popular in JVM shops.

**Key points**

- Simulation scenarios
- Injection profile ramp
- Open source + enterprise

---

<a id="perf-16"></a>
### 16. How to define workload model?

| Field | Value |
| --- | --- |
| **ID** | `perf-16` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-16`](/interviews/?lang=en&q=perf-16) |

**Expected answer**

Based on analytics prod — % users per scenario, think time, ramp pattern. Realistic > arbitrary.

**Key points**

- Google Analytics → scenario mix
- Seasonal adjustment
- Document assumptions

---

<a id="perf-17"></a>
### 17. What is think time?

| Field | Value |
| --- | --- |
| **ID** | `perf-17` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-17`](/interviews/?lang=en&q=perf-17) |

**Expected answer**

Simulated pause between user actions — realistic vs stress (zero think time). Configurable in k6/JMeter.

**Key points**

- 1-5s typical web think time
- Zero think = stress not load
- Variable random think time

---

<a id="perf-18"></a>
### 18. How to correlate APM with load testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-18` |
| **Category** | Performance |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=perf-18`](/interviews/?lang=en&q=perf-18) |

**Expected answer**

Datadog/New Relic traces during test — identify slow spans, DB queries, external calls under load.

**Key points**

- Compare baseline vs under load
- Saturated resource identification
- Share report with devs

---

<a id="perf-19"></a>
### 19. What is performance budget?

| Field | Value |
| --- | --- |
| **ID** | `perf-19` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-19`](/interviews/?lang=en&q=perf-19) |

**Expected answer**

Limits on metrics — LCP < 2.5s, bundle < 200KB, API p95 < 200ms. CI fails on budget breach.

**Key points**

- Lighthouse CI enforcement
- Webpack bundle analyzer
- Negotiate budget with product

---

<a id="perf-20"></a>
### 20. Frontend vs bottleneck backend?

| Field | Value |
| --- | --- |
| **ID** | `perf-20` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-20`](/interviews/?lang=en&q=perf-20) |

**Expected answer**

Frontend: bundle, render, CWV. Backend: DB, cache, CPU. Profile right layer before optimizing.

**Key points**

- Network tab vs APM
- Don't scale servers for frontend issue
- Full stack ownership QA

---

<a id="perf-21"></a>
### 21. How to test auto-scaling?

| Field | Value |
| --- | --- |
| **ID** | `perf-21` |
| **Category** | Performance |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=perf-21`](/interviews/?lang=en&q=perf-21) |

**Expected answer**

Load increase triggers scale out — validate new instances join, latency stable, scale down after load drops.

**Key points**

- K8s HPA metrics
- Cooldown period
- Cost implications

---

<a id="perf-22"></a>
### 22. What is percentile latency (p95, p99)?

| Field | Value |
| --- | --- |
| **ID** | `perf-22` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-22`](/interviews/?lang=en&q=perf-22) |

**Expected answer**

p95 = 95% requests faster than value. Average hides outliers — p99 critical for SLAs.

**Key points**

- SLO often on p99 not mean
- Tail latency matters UX
- Compare percentiles not just avg

---

<a id="perf-23"></a>
### 23. How to avoid load test affecting other environments?

| Field | Value |
| --- | --- |
| **ID** | `perf-23` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-23`](/interviews/?lang=en&q=perf-23) |

**Expected answer**

Dedicated perf environment, network isolation, notify team, schedule off-hours, rate limit if shared infrastructure.

**Key points**

- Never default product without approval
- Cleanup test data after
- Monitoring during test

---

<a id="perf-24"></a>
### 24. What is chaos load testing?

| Field | Value |
| --- | --- |
| **ID** | `perf-24` |
| **Category** | Performance |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=perf-24`](/interviews/?lang=en&q=perf-24) |

**Expected answer**

Combine load with failure injection — kill pod under load, network partition. Validates resilience under stress.

**Key points**

- Netflix chaos engineering
- Game days
- Controlled blast radius

---

<a id="perf-25"></a>
### 25. Performance scenario 1: how to model user browse?

| Field | Value |
| --- | --- |
| **ID** | `perf-25` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-25`](/interviews/?lang=en&q=perf-25) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-26"></a>
### 26. Performance scenario 2: how to model user search?

| Field | Value |
| --- | --- |
| **ID** | `perf-26` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-26`](/interviews/?lang=en&q=perf-26) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-27"></a>
### 27. Performance scenario 3: how to model purchase user?

| Field | Value |
| --- | --- |
| **ID** | `perf-27` |
| **Category** | Performance |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=perf-27`](/interviews/?lang=en&q=perf-27) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-28"></a>
### 28. Performance scenario 4: how to model user admin report?

| Field | Value |
| --- | --- |
| **ID** | `perf-28` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-28`](/interviews/?lang=en&q=perf-28) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-29"></a>
### 29. Performance scenario 5: how to model bulk import API user?

| Field | Value |
| --- | --- |
| **ID** | `perf-29` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-29`](/interviews/?lang=en&q=perf-29) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-30"></a>
### 30. Performance scenario 6: how to model user file upload?

| Field | Value |
| --- | --- |
| **ID** | `perf-30` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-30`](/interviews/?lang=en&q=perf-30) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-31"></a>
### 31. Performance scenario 7: how to model user dashboard refresh?

| Field | Value |
| --- | --- |
| **ID** | `perf-31` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-31`](/interviews/?lang=en&q=perf-31) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

<a id="perf-32"></a>
### 32. Performance scenario 8: how to model mobile sync user?

| Field | Value |
| --- | --- |
| **ID** | `perf-32` |
| **Category** | Performance |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=perf-32`](/interviews/?lang=en&q=perf-32) |

**Expected answer**

Define think time, payload size, concurrency and SLA for the scenario. Validate p95/p99 and error rate under expected and peak load.

**Key points**

- Baseline before optimization
- Realistic data volume
- Server-side monitor during test

**Interview tip**

Named scenarios show practical experience.

---

## Security

<a id="sec-1"></a>
### 1. How does QA contribute to security (without being a pentester)?

| Field | Value |
| --- | --- |
| **ID** | `sec-1` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-1`](/interviews/?lang=en&q=sec-1) |

**Expected answer**

QA validates auth/authz, input validation, security headers, sensitive data exposure, and integrates SAST/DAST in CI. Knows OWASP Top 10 and tests negative scenarios — IDOR, injection, broken access control.

**Key points**

- Test as a malicious user, not only happy path
- Verify tokens, session, logout, MFA
- Report without exploring beyond what is necessary in prod

**Interview tip**

Practice on /security/playground.html — 8 OWASP scenarios.

---

<a id="sec-2"></a>
### 2. What is IDOR and how do you test for it?

| Field | Value |
| --- | --- |
| **ID** | `sec-2` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-2`](/interviews/?lang=en&q=sec-2) |

**Expected answer**

Insecure Direct Object Reference — a user accesses another user's resource by changing the ID in the URL/body. Test by swapping IDs, tokens, and accounts; expect 403/404, never someone else's data.

**Key points**

- Create user A and user B; A tries B's resource
- GraphQL: IDs in variables, do not rely on obscurity
- Logs must not expose unnecessary PII

**Interview tip**

IDOR scenario in the sandbox Security portal.

---

<a id="sec-3"></a>
### 3. What is OWASP Top 10?

| Field | Value |
| --- | --- |
| **ID** | `sec-3` |
| **Category** | Security |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=sec-3`](/interviews/?lang=en&q=sec-3) |

**Expected answer**

List of the most critical web vulnerabilities — injection, broken auth, XSS, etc. QA must know basic negative tests, even without being a security engineer.

**Key points**

- Updated periodically (2021/2025)
- Sandbox /security/playground.html
- Integrate checks into CI with SAST/DAST

**Interview tip**

Name 2–3 items relevant to the context of the position.

---

<a id="sec-4"></a>
### 4. What is XSS and how to test superficially?

| Field | Value |
| --- | --- |
| **ID** | `sec-4` |
| **Category** | Security |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=sec-4`](/interviews/?lang=en&q=sec-4) |

**Expected answer**

Cross-Site Scripting — malicious script injected and executed in the victim's browser. Test inputs with <script>alert(1)</script>, validate encoding/escape.

**Key points**

- Stored vs reflected vs DOM XSS
- Content-Security-Policy mitigates
- Don't test XSS in real prod

**Interview tip**

XSS Playground on the Security portal.

---

<a id="sec-5"></a>
### 5. What is SQL injection and how does QA test it?

| Field | Value |
| --- | --- |
| **ID** | `sec-5` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-5`](/interviews/?lang=en&q=sec-5) |

**Expected answer**

Malicious input manipulates SQL query. Test classic payloads in forms/params — expectation: sanitization, parameterized queries, generic error (not stack trace).

**Key points**

- ' OR '1'='1
- UNION SELECT
- Error message does not expose schema

**Interview tip**

Only in an authorized environment — unauthorized testing is illegal.

---

<a id="sec-6"></a>
### 6. Difference between authentication and authorization?

| Field | Value |
| --- | --- |
| **ID** | `sec-6` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-6`](/interviews/?lang=en&q=sec-6) |

**Expected answer**

Authentication: prove identity (login). Authorization: what identity can access (roles, permissions). Test both — regular user does not access admin API.

**Key points**

- 401 Unauthorized vs 403 Forbidden
- Test matrix: role × resource × action
- Privilege escalation is a critical bug

**Interview tip**

Confusing 401/403 in testing indicates misunderstood spec.

---

<a id="sec-7"></a>
### 7. What is SAST and DAST?

| Field | Value |
| --- | --- |
| **ID** | `sec-7` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-7`](/interviews/?lang=en&q=sec-7) |

**Expected answer**

SAST: static source code analysis — runs on CI early. DAST: dynamic test against running app — simulates attacker. QA integrates both pipeline and triage findings.

**Key points**

- SAST: SonarQube, Semgrep
- DAST: OWASP ZAP, Burp (with permission)
- False positives require human triage

**Interview tip**

QA doesn't need to be an expert — he needs to know how to scale and retest.

---

<a id="sec-8"></a>
### 8. How to test logout and session management?

| Field | Value |
| --- | --- |
| **ID** | `sec-8` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-8`](/interviews/?lang=en&q=sec-8) |

**Expected answer**

Logout invalidates token/session — subsequent request fails. Inactivity timeout, concurrent sessions, secure/httpOnly cookies, CSRF token rotation.

**Key points**

- Back button after logout
- Session fixation attack scenario
- JWT blacklist or short expiration

**Interview tip**

MFA flow in /mfa/ from the sandbox.

---

<a id="sec-9"></a>
### 9. Security testing in the pipeline — what to automate?

| Field | Value |
| --- | --- |
| **ID** | `sec-9` |
| **Category** | Security |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=sec-9`](/interviews/?lang=en&q=sec-9) |

**Expected answer**

Dependency scan (Snyk, Dependabot), SAST, secret scan, DAST smoke in staging, container scan. Block merge on critical CVE with fix SLA.

**Key points**

- Shift-left: pre-commit secret scan
- False positive policy documented
- QA validates reported vulnerability fix

**Interview tip**

CVE-2025 and the like — show supply chain awareness.

---

<a id="sec-10"></a>
### 10. What is threat modeling for QA?

| Field | Value |
| --- | --- |
| **ID** | `sec-10` |
| **Category** | Security |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=sec-10`](/interviews/?lang=en&q=sec-10) |

**Expected answer**

Identify threats by component (STRIDE) and derive test cases. QA participates in the session and ensures that controls have been tested.

**Key points**

- STRIDE: Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation
- Data flow diagram → trust boundaries
- Threat-derived tests

**Interview tip**

Shows maturity in companies with compliance (finance, health).

---

<a id="sec-11"></a>
### 11. How to validate HTTP security headers?

| Field | Value |
| --- | --- |
| **ID** | `sec-11` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-11`](/interviews/?lang=en&q=sec-11) |

**Expected answer**

Content-Security-Policy, X-Frame-Options, HSTS, X-Content-Type-Options. Check with securityheaders.com or script in CI.

**Key points**

- Missing HSTS on login = red flag
- CSP too permissive = XSS risk
- Sandbox security portal demonstrates

**Interview tip**

Automable quick win in CI.

---

<a id="sec-12"></a>
### 12. What is sensitive data (PII) in testing?

| Field | Value |
| --- | --- |
| **ID** | `sec-12` |
| **Category** | Security |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=sec-12`](/interviews/?lang=en&q=sec-12) |

**Expected answer**

Personally identifiable information — CPF, real email, card. Tests must use fictitious/masked data. LGPD/GDPR apply even in poorly configured QA.

**Key points**

- Faker libraries to generate data
- Never screenshot with real PII
- Prod data isolated QA environment

**Interview tip**

Compliance awareness differentiates candidates.

---

<a id="sec-13"></a>
### 13. What is CSRF and how to test it?

| Field | Value |
| --- | --- |
| **ID** | `sec-13` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-13`](/interviews/?lang=en&q=sec-13) |

**Expected answer**

Cross-Site Request Forgery — malicious website forces authenticated action. Check CSRF token in forms, SameSite cookies, Origin/Referer validation.

**Key points**

- POST state-changing without token should fail
- Double-submit cookie pattern
- Sandbox security scenarios

**Interview tip**

Relate to OWASP A01 broken access control.

---

<a id="sec-14"></a>
### 14. How does QA test A01 Broken Access Control?

| Field | Value |
| --- | --- |
| **ID** | `sec-14` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-14`](/interviews/?lang=en&q=sec-14) |

**Expected answer**

Test horizontal/vertical privilege escalation, IDOR, forced browsing, metadata manipulation.

**Key points**

- User A access User B data
- Admin endpoints without admin role
- Sandbox /security/

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-15"></a>
### 15. How does QA test A02 Cryptographic Failures?

| Field | Value |
| --- | --- |
| **ID** | `sec-15` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-15`](/interviews/?lang=en&q=sec-15) |

**Expected answer**

Sensitive data without encryption, weak algorithms, secrets in code, HTTP instead HTTPS.

**Key points**

- Password not hashed
- TLS version check
- Secrets in git history

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-16"></a>
### 16. How does QA test A03 Injection?

| Field | Value |
| --- | --- |
| **ID** | `sec-16` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-16`](/interviews/?lang=en&q=sec-16) |

**Expected answer**

SQL, NoSQL, OS, LDAP injection on all inputs — expect sanitize or parameterized queries.

**Key points**

- SQL injection payloads
- Command injection upload filename
- ORM does not eliminate all injection

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-17"></a>
### 17. How does QA test A04 Insecure Design?

| Field | Value |
| --- | --- |
| **ID** | `sec-17` |
| **Category** | Security |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=sec-17`](/interviews/?lang=en&q=sec-17) |

**Expected answer**

Architectural flaws — missing threat modeling, missing rate limit, business logic flaws.

**Key points**

- Threat modeling participation
- Abuse case testing
- Design review QA input

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-18"></a>
### 18. How does QA test for A05 Security Misconfiguration?

| Field | Value |
| --- | --- |
| **ID** | `sec-18` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-18`](/interviews/?lang=en&q=sec-18) |

**Expected answer**

Default credentials, verbose errors, unnecessary features enabled, missing security headers.

**Key points**

- securityheaders.com check
- Default admin/password
- Debug mode in staging

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-19"></a>
### 19. How does QA test A06 Vulnerable Components?

| Field | Value |
| --- | --- |
| **ID** | `sec-19` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-19`](/interviews/?lang=en&q=sec-19) |

**Expected answer**

Outdated dependencies — Dependabot, Snyk in CI. Validate upgrade does not break.

**Key points**

- SBOM awareness
- CVE monitoring
- License compliance

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-20"></a>
### 20. How does QA test A07 Auth Failures?

| Field | Value |
| --- | --- |
| **ID** | `sec-20` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-20`](/interviews/?lang=en&q=sec-20) |

**Expected answer**

Weak passwords, no MFA, session fixation, credential stuffing protection.

**Key points**

- Brute force lockout
- MFA bypass attempts
- Practice /mfa/

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-21"></a>
### 21. How does QA test A08 Data Integrity Failures?

| Field | Value |
| --- | --- |
| **ID** | `sec-21` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-21`](/interviews/?lang=en&q=sec-21) |

**Expected answer**

Unsigned updates, CI/CD pipeline insecure, deserialization attacks.

**Key points**

- Verify package signatures
- Supply chain attack awareness
- Lock file integrity

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-22"></a>
### 22. How does QA test A09 Logging Failures?

| Field | Value |
| --- | --- |
| **ID** | `sec-22` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-22`](/interviews/?lang=en&q=sec-22) |

**Expected answer**

Insufficient logging of auth events, no alerting on anomalies, logs with excess PII.

**Key points**

- Audit trail for admin actions
- Log injection test
- SIEM integration basics

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-23"></a>
### 23. How does QA test A10 SSRF?

| Field | Value |
| --- | --- |
| **ID** | `sec-23` |
| **Category** | Security |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=sec-23`](/interviews/?lang=en&q=sec-23) |

**Expected answer**

Server-Side Request Forgery — URL input triggers internal requests. Test internal IP, metadata endpoints.

**Key points**

- Block internal ranges
- Allowlist outbound URLs
- Cloud metadata 169.254.169.254

**Interview tip**

OWASP awareness — practice /security/playground.html.

---

<a id="sec-24"></a>
### 24. What is OWASP API Security Top 10?

| Field | Value |
| --- | --- |
| **ID** | `sec-24` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-24`](/interviews/?lang=en&q=sec-24) |

**Expected answer**

API-specific risks — BOLA, broken auth, excessive data exposure, rate limiting, etc.

**Key points**

- API1: BALL/IDOR
- API2: Broken authentication
- Different from web Top 10

---

<a id="sec-25"></a>
### 25. How to test JWT tokens?

| Field | Value |
| --- | --- |
| **ID** | `sec-25` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-25`](/interviews/?lang=en&q=sec-25) |

**Expected answer**

Expired, tampered signature, alg:none, weak secret, missing claims, refresh token rotation.

**Key points**

- Decode but verify signature
- clock skew tolerance
- Practice /oauth/

---

<a id="sec-26"></a>
### 26. What is penetration testing vs QA security testing?

| Field | Value |
| --- | --- |
| **ID** | `sec-26` |
| **Category** | Security |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=sec-26`](/interviews/?lang=en&q=sec-26) |

**Expected answer**

Pentest: specialist simulates attacker, formal report. QA: negative tests, SAST/DAST integration, known vulnerability checks.

**Key points**

- QA does not replace pen testing
- Complement layers
- Report findings responsibly

---

<a id="sec-27"></a>
### 27. How to test password policies?

| Field | Value |
| --- | --- |
| **ID** | `sec-27` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-27`](/interviews/?lang=en&q=sec-27) |

**Expected answer**

Min length, complexity, common password block, breach database check, hash never returned in API.

**Key points**

- Account lockout policy
- Password reset flow secure
- No password in logs

---

<a id="sec-28"></a>
### 28. What is security regression?

| Field | Value |
| --- | --- |
| **ID** | `sec-28` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-28`](/interviews/?lang=en&q=sec-28) |

**Expected answer**

Re-test vulnerabilities after fix — CVE patched, auth bypass closed, new code didn't reintroduce old flaw.

**Key points**

- Automated DAST in CI
- Manual spot check critical flows
- Regression on every release

---

<a id="sec-29"></a>
### 29. How to participate in bug bounty as internal QA?

| Field | Value |
| --- | --- |
| **ID** | `sec-29` |
| **Category** | Security |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=sec-29`](/interviews/?lang=en&q=sec-29) |

**Expected answer**

Some companies run internal programs — responsible disclosure, reproduce reports, verify fixes, add regression tests.

**Key points**

- Never test products without authorization
- Triage external reports
- Convert findings to tests

---

<a id="sec-30"></a>
### 30. How to test file upload security?

| Field | Value |
| --- | --- |
| **ID** | `sec-30` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-30`](/interviews/?lang=en&q=sec-30) |

**Expected answer**

Executable upload blocked, path traversal filename, MIME sniffing, size limit, virus scan integration.

**Key points**

- ../../../etc/passwd filename
- Double extension file.pdf.exe
- Sandbox /files/

---

<a id="sec-31"></a>
### 31. What is security headers testing?

| Field | Value |
| --- | --- |
| **ID** | `sec-31` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-31`](/interviews/?lang=en&q=sec-31) |

**Expected answer**

CSP, HSTS, X-Frame-Options, X-Content-Type-Options — automated scan in CI, manual verify critical pages.

**Key points**

- Missing headers report
- Overly permissive CSP
- Quick CI win

---

<a id="sec-32"></a>
### 32. How to report vulnerability responsibly?

| Field | Value |
| --- | --- |
| **ID** | `sec-32` |
| **Category** | Security |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=sec-32`](/interviews/?lang=en&q=sec-32) |

**Expected answer**

Private disclosure to security team, no public exploitation, provide repro steps, allow fix timeline before disclosure.

**Key points**

- Security@company email
- Bug bounty platform if exists
- Never access others data

---

<a id="sec-33"></a>
### 33. How to test API key security?

| Field | Value |
| --- | --- |
| **ID** | `sec-33` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-33`](/interviews/?lang=en&q=sec-33) |

**Expected answer**

Key in header not URL, rotation supported, scope limitation, revoke on compromise, no key in client-side code.

**Key points**

- Rate limit per key
- Audit key usage logs
- Separate keys per environment

---

<a id="sec-34"></a>
### 34. How to test basic LGPD compliance?

| Field | Value |
| --- | --- |
| **ID** | `sec-34` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-34`](/interviews/?lang=en&q=sec-34) |

**Expected answer**

Consent, data access request, deletion, portability, privacy policy accuracy, data minimization.

**Key points**

- Right to erasure flow
- Audit who accessed PII
- DPO contact available

---

<a id="sec-35"></a>
### 35. How to test PCI-DSS scope (checkout)?

| Field | Value |
| --- | --- |
| **ID** | `sec-35` |
| **Category** | Security |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=sec-35`](/interviews/?lang=en&q=sec-35) |

**Expected answer**

Card data never touches merchant server if SAQ A, HTTPS everywhere, no card in logs, secure payment iframe.

**Key points**

- Tokenization flow
- No PAN storage
- Quarterly scan if applicable

---

## Agile & Process

<a id="agile-1"></a>
### 1. What is QA's role in an Agile sprint?

| Field | Value |
| --- | --- |
| **ID** | `agile-1` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-1`](/interviews/?lang=en&q=agile-1) |

**Expected answer**

Participate in refinement (testable acceptance criteria), estimate testing effort, test stories during the sprint, automate regression, pair with devs, and ensure DoD. QA is not a "final phase" — it is continuous.

**Key points**

- Three Amigos: PO, Dev, QA align on scenarios
- Shift-left: tests considered before code is ready
- Demo: show quality evidence, not just "I tested it"

**Interview tip**

Avoid saying "I am the gatekeeper" — prefer "I enable quality on the team".

---

<a id="agile-2"></a>
### 2. How do you write testable acceptance criteria?

| Field | Value |
| --- | --- |
| **ID** | `agile-2` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-2`](/interviews/?lang=en&q=agile-2) |

**Expected answer**

Use Given/When/Then format or an objective checklist. Each criterion must be verifiable, unambiguous, and cover happy path + main errors. Include non-functional requirements when relevant.

**Key points**

- Bad: "System must be fast"
- Good: "List loads in ≤ 2s with 1000 records in staging"
- Include edge cases agreed with the PO

**Interview tip**

Link to /bdd/ for Gherkin examples in the sandbox.

---

<a id="agile-3"></a>
### 3. How do you handle pressure to skip testing before a release?

| Field | Value |
| --- | --- |
| **ID** | `agile-3` |
| **Category** | Agile & Process |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=agile-3`](/interviews/?lang=en&q=agile-3) |

**Expected answer**

I communicate risks factually: what was not tested, potential impact, mitigation (feature flag, rollback, monitoring). I propose minimum risk-based tests, never silently "OK without testing". I document the decision.

**Key points**

- Risk-based: what is unacceptable to fail?
- Alternatives: canary, beta, kill switch
- Post-release: targeted exploratory testing + observability

**Interview tip**

Interviewers want maturity and communication, not heroics.

---

<a id="agile-4"></a>
### 4. What is Definition of Done (DoD)?

| Field | Value |
| --- | --- |
| **ID** | `agile-4` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-4`](/interviews/?lang=en&q=agile-4) |

**Expected answer**

Checklist agreed upon which story must comply with to be "done" — code review, tests, docs, deploy staging. QA ensures quality criteria are in the DoD.

**Key points**

- Team DoD vs Release DoD
- Include: automated tests, a11y, perf if applicable
- DoD evolves with maturity

**Interview tip**

Concrete example from your current team's DoD.

---

<a id="agile-5"></a>
### 5. What is refinement/grooming?

| Field | Value |
| --- | --- |
| **ID** | `agile-5` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-5`](/interviews/?lang=en&q=agile-5) |

**Expected answer**

Session to detail backlog — estimate, clarify acceptance criteria, identify dependencies. QA contributes test scenarios and risks early.

**Key points**

- INVEST criteria for stories
- Large split stories
- QA asks "how do we test this?"

**Interview tip**

Active participation in refinement is shift-left in practice.

---

<a id="agile-6"></a>
### 6. How to estimate testing effort in story points?

| Field | Value |
| --- | --- |
| **ID** | `agile-6` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-6`](/interviews/?lang=en&q=agile-6) |

**Expected answer**

Consider functional complexity, required automation, dependencies, test data, risks. QA votes on planning — don’t underestimate setup and edge cases.

**Key points**

- Spike for technical investigation
- Separate automation story if large
- Velocity includes all QA work

**Interview tip**

Honest estimate > promise "test in 1 hour".

---

<a id="agile-7"></a>
### 7. What are Three Amigos?

| Field | Value |
| --- | --- |
| **ID** | `agile-7` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-7`](/interviews/?lang=en&q=agile-7) |

**Expected answer**

PO + Dev + QA meeting (or triad) to align story before dev — scenarios, criteria, risks. Reduces rework and ambiguity.

**Key points**

- 15–30 min per complex story
- Output: concrete examples and edge cases
- BDD is born here often

**Interview tip**

Show that you facilitate, not just consume requirements.

---

<a id="agile-8"></a>
### 8. How does QA participate in retrospectives?

| Field | Value |
| --- | --- |
| **ID** | `agile-8` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-8`](/interviews/?lang=en&q=agile-8) |

**Expected answer**

Brings data: bugs found, escapes, flakiness, test bottlenecks. Proposes actions: better DoD, more automation, unstable environment. Safe environment to talk.

**Key points**

- Start/Stop/Continue or 4Ls
- Actions with owner and deadline
- Follow-up in the next retro

**Interview tip**

Retro action "improve QA environment" shows systemic impact.

---

<a id="agile-9"></a>
### 9. Scrum vs Kanban for QA — practical differences?

| Field | Value |
| --- | --- |
| **ID** | `agile-9` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-9`](/interviews/?lang=en&q=agile-9) |

**Expected answer**

Scrum: fixed sprints, planning, commitment. Kanban: continuous flow, WIP limits, pull. QA in both tests continuously — Kanban emphasizes cycle time.

**Key points**

- Scrum: regression end of sprint
- Kanban: test as card moves columns
- Hybrids exist (Scrumban)

**Interview tip**

Adapt your response to the interviewing company’s process.

---

<a id="agile-10"></a>
### 10. How to implement quality culture in an agile squad?

| Field | Value |
| --- | --- |
| **ID** | `agile-10` |
| **Category** | Agile & Process |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=agile-10`](/interviews/?lang=en&q=agile-10) |

**Expected answer**

Quality is everyone's job — dev writes unit, QA focuses on strategy and E2E automation, PO defines criteria. Pairing, shared metrics, blameless postmortems, celebrate quality wins.

**Key points**

- Eliminate "play for QA to test"
- Quality guild cross-squad
- Leading indicators: escaped defects, cycle time

**Interview tip**

Leadership without formal authority — influence.

---

<a id="agile-11"></a>
### 11. How to prioritize testing tech debt vs features?

| Field | Value |
| --- | --- |
| **ID** | `agile-11` |
| **Category** | Agile & Process |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=agile-11`](/interviews/?lang=en&q=agile-11) |

**Expected answer**

Quantify cost: hours lost with flaky, manual regression, escapes. Propose fixed % capacity for test debt. Align with eng manager and PO with data.

**Key points**

- 20% rule on some teams
- ROI: flaky fix releases 30 min/day of IC
- Feature flag for ship with documented debt

**Interview tip**

Trading with data, not “need time”.

---

<a id="agile-12"></a>
### 12. What is bug triage?

| Field | Value |
| --- | --- |
| **ID** | `agile-12` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-12`](/interviews/?lang=en&q=agile-12) |

**Expected answer**

Meeting to classify new bugs — severity, priority, owner, sprint target. QA presents impact and repro steps; PO decides business priority.

**Key points**

- Daily or 2x/week depending on volume
- Duplicate detection
- SLA by severity

**Interview tip**

Well-reported bug speeds up triage — link your process.

---

<a id="agile-13"></a>
### 13. How to deal with scope creep in the sprint?

| Field | Value |
| --- | --- |
| **ID** | `agile-13` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-13`](/interviews/?lang=en&q=agile-13) |

**Expected answer**

Escalate to PO — explicit trade-off. If a feature comes in, something comes out or extends the sprint (rare). QA communicates impact on testing. Do not absorb silently.

**Key points**

- Scope creep kills quality
- Document what will not be tested
- Retro: why did you enter mid-sprint?

**Interview tip**

Protecting quality is professionalism, not inflexibility.

---

<a id="agile-14"></a>
### 14. What is spike in Agile?

| Field | Value |
| --- | --- |
| **ID** | `agile-14` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-14`](/interviews/?lang=en&q=agile-14) |

**Expected answer**

Story time-boxed investigation — no product deliverables, just learning. QA uses to evaluate tool, POC automation, reproduce complex bug.

**Key points**

- Output: decision document or prototype
- Does not turn eternal — timebox 1–2 days
- Findings become implementable stories

**Interview tip**

Request spike for flaky root cause analysis.

---

<a id="agile-15"></a>
### 15. What is the role of QA in Sprint planning QA role?

| Field | Value |
| --- | --- |
| **ID** | `agile-15` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-15`](/interviews/?lang=en&q=agile-15) |

**Expected answer**

Estimate test effort, identify dependencies, clarify acceptance criteria, flag risks before commit.

**Key points**

- Capacity for realistic testing
- Include automation debt
- Ask about test data needs

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-16"></a>
### 16. What is the role of QA in Daily standup QA update?

| Field | Value |
| --- | --- |
| **ID** | `agile-16` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-16`](/interviews/?lang=en&q=agile-16) |

**Expected answer**

Yesterday/today/blockers — focus on progress and impediments, not list of test cases.

**Key points**

- Blockers: env down, spec unclear
- Offer help to devs
- Keep concise

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-17"></a>
### 17. What is the role of QA in Refinement red flags?

| Field | Value |
| --- | --- |
| **ID** | `agile-17` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-17`](/interviews/?lang=en&q=agile-17) |

**Expected answer**

Stories too big, missing AC, no mockups, unclear dependencies, no NFRs — QA raises constructively.

**Key points**

- Suggest splitting story
- Propose example scenarios
- INVEST checklist

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-18"></a>
### 18. What is the role of QA in Spike outcome?

| Field | Value |
| --- | --- |
| **ID** | `agile-18` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-18`](/interviews/?lang=en&q=agile-18) |

**Expected answer**

Time-boxed investigation produces decision doc — tool choice, approach, estimate for implementation story.

**Key points**

- Clear recommendation
- Alternatives considered
- PO accepts/rejects explicitly

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-19"></a>
### 19. What is the role of QA in Technical debt in sprint?

| Field | Value |
| --- | --- |
| **ID** | `agile-19` |
| **Category** | Agile & Process |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=agile-19`](/interviews/?lang=en&q=agile-19) |

**Expected answer**

Negotiate capacity % for test debt — flaky fixes, framework upgrade, doc. Show ROI data.

**Key points**

- Debt register visible
- Balance features vs health
- Incremental not big bang

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-20"></a>
### 20. What is the role of QA in PI planning (SAFe)?

| Field | Value |
| --- | --- |
| **ID** | `agile-20` |
| **Category** | Agile & Process |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=agile-20`](/interviews/?lang=en&q=agile-20) |

**Expected answer**

Quarterly planning — QA input on dependencies, test env needs, regression scope across teams.

**Key points**

- Cross-team integration tests
- Innovation iteration
- Architectural runway

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-21"></a>
### 21. What is the role of QA in WIP limits?

| Field | Value |
| --- | --- |
| **ID** | `agile-21` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-21`](/interviews/?lang=en&q=agile-21) |

**Expected answer**

Limiting work in progress improves flow — QA does not accumulate untested stories. Pull model.

**Key points**

- Stop starting, start finishing
- Pair when WIP high
- Kanban metrics: cycle time

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-22"></a>
### 22. What is the role of QA in Story slicing for testability?

| Field | Value |
| --- | --- |
| **ID** | `agile-22` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-22`](/interviews/?lang=en&q=agile-22) |

**Expected answer**

Vertical slices testable end-to-end vs horizontal layers — prefer vertical for faster feedback.

**Key points**

- Each slice demonstrable
- Testable increment
- Avoid "backend only" slices

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-23"></a>
### 23. What is the role of QA in Done vs Done-Done?

| Field | Value |
| --- | --- |
| **ID** | `agile-23` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-23`](/interviews/?lang=en&q=agile-23) |

**Expected answer**

Done = dev complete. Done-Done = deployed, tested in staging, PO accepted. QA defines clear criteria.

**Key points**

- No "most done" accumulation
- Explicit staging validation
- Production deployment separate gate

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-24"></a>
### 24. What is the role of QA in Velocity and QA?

| Field | Value |
| --- | --- |
| **ID** | `agile-24` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-24`](/interviews/?lang=en&q=agile-24) |

**Expected answer**

Velocity measures story points done — QA does not inflate velocity. Quality drops if testing skipped for velocity.

**Key points**

- Sustainable pace
- Quality over speed long-term
- Escaped defects metric counterbalance

**Interview tip**

Process awareness — adapt to the team’s framework.

---

<a id="agile-25"></a>
### 25. What is Scrumban?

| Field | Value |
| --- | --- |
| **ID** | `agile-25` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-25`](/interviews/?lang=en&q=agile-25) |

**Expected answer**

Hybrid Scrum + Kanban — optional sprints, WIP limits, continuous flow. QA adapts testing to flow.

**Key points**

- Pull-based work
- Less ceremony than pure Scrum
- Good for support-heavy teams

---

<a id="agile-26"></a>
### 26. How to scale QA in SAFe?

| Field | Value |
| --- | --- |
| **ID** | `agile-26` |
| **Category** | Agile & Process |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=agile-26`](/interviews/?lang=en&q=agile-26) |

**Expected answer**

System team QA, ART sync, integration test coordination, shared automation platform, compliance alignment across trains.

**Key points**

- System demo participation
- Non-functional requirements across teams
- Shared test env governance

---

<a id="agile-27"></a>
### 27. What is acceptance test-driven development (ATDD)?

| Field | Value |
| --- | --- |
| **ID** | `agile-27` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-27`](/interviews/?lang=en&q=agile-27) |

**Expected answer**

Acceptance tests written before implementation — PO/QA/Dev collaborate on examples, automate as specification.

**Key points**

- Similar to BDD
- Test drive development
- Living acceptance criteria

---

<a id="agile-28"></a>
### 28. How does QA handle mid-sprint scope changes?

| Field | Value |
| --- | --- |
| **ID** | `agile-28` |
| **Category** | Agile & Process |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=agile-28`](/interviews/?lang=en&q=agile-28) |

**Expected answer**

Assess impact, renegotiate scope or extend, communicate test coverage gap, PO decides trade-off explicitly.

**Key points**

- Don't absorb silently
- Update test plan/charter
- Retro: why mid-sprint change?

---

<a id="agile-29"></a>
### 29. What is increment in Scrum?

| Field | Value |
| --- | --- |
| **ID** | `agile-29` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-29`](/interviews/?lang=en&q=agile-29) |

**Expected answer**

Potentially shippable product increment each sprint — QA ensures increment meets DoD, not partial untested work.

**Key points**

- Every sprint produces value
- Continuous integration
- In the "testing sprint"

---

<a id="agile-30"></a>
### 30. How does QA use Jira on a daily basis?

| Field | Value |
| --- | --- |
| **ID** | `agile-30` |
| **Category** | Agile & Process |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=agile-30`](/interviews/?lang=en&q=agile-30) |

**Expected answer**

Issue tracking — bugs, stories, epics. QA creates bugs with repro steps, test case links, sprint board tracks.

**Key points**

- Workflow states
- Zephyr/Xray test management
- JQL queries for dashboards

**Interview tip**

Please cite real experience with Jira if possible.

---

## Behavioral

<a id="beh-1"></a>
### 1. Tell us about a difficult bug you found.

| Field | Value |
| --- | --- |
| **ID** | `beh-1` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-1`](/interviews/?lang=en&q=beh-1) |

**Expected answer**

Use STAR: Situation (system context), Task (your role), Action (how you investigated — logs, bisect, repro steps), Result (impact avoided, lesson learned). Be specific, quantify when possible.

**Key points**

- Show method: hypothesis → experiment → evidence
- Collaboration with dev/ops if applicable
- What changed in the process afterward

**Interview tip**

Prepare 2–3 real stories before the interview; avoid blaming people.

---

<a id="beh-2"></a>
### 2. How do you handle disagreement with a developer about whether something is a bug?

| Field | Value |
| --- | --- |
| **ID** | `beh-2` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-2`](/interviews/?lang=en&q=beh-2) |

**Expected answer**

I go back to requirements, acceptance criteria, and user impact. I gather data (spec, design, competitor behavior in prod). I discuss respectfully, escalate to the PO if needed, document the decision. Focus on the product, not "winning".

**Key points**

- Separate bug from enhancement — both can be valid
- Reproduce live or record evidence
- Retrospective: clearer specs next time

**Interview tip**

Demonstrating emotional intelligence is as important as technical skill.

---

<a id="beh-3"></a>
### 3. Why do you want to work in QA?

| Field | Value |
| --- | --- |
| **ID** | `beh-3` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-3`](/interviews/?lang=en&q=beh-3) |

**Expected answer**

Connect passion for quality, impact on the end user, technical curiosity, and continuous improvement. Mention that QA combines analytical thinking, automation, and collaboration — it is not "clicking buttons".

**Key points**

- Genuine example: frustration with poorly tested products that became motivation
- Evolution toward quality engineering / SDET if that is your path
- Alignment with the company values you researched

**Interview tip**

Personalize — generic answers are easy to spot.

---

<a id="beh-4"></a>
### 4. How do you mentor junior QAs or improve quality on the team?

| Field | Value |
| --- | --- |
| **ID** | `beh-4` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-4`](/interviews/?lang=en&q=beh-4) |

**Expected answer**

Pair testing, test code review, pattern documentation, exploration workshops, visible metrics (escape rate, flakiness), and a safe environment for questions. Delegate with support, not micromanagement.

**Key points**

- QA guild/chapter to share practices
- Celebrate important catches, not only production bugs
- Career roadmap aligned with /roadmap/

**Interview tip**

For senior/lead roles, show team-scale impact, not only individual.

---

<a id="beh-5"></a>
### 5. Talk about a project you're proud of.

| Field | Value |
| --- | --- |
| **ID** | `beh-5` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-5`](/interviews/?lang=en&q=beh-5) |

**Expected answer**

STAR focused on quality: what tested, automation created, critical bugs avoided, collaboration. Quantify: "I reduced manual regression from 4h to 20min".

**Key points**

- Choose project relevant to the vacancy
- Your specific role, not just "participated"
- Measurable result

**Interview tip**

2 minutes max — interviewer can interrupt with follow-ups.

---

<a id="beh-6"></a>
### 6. How do you deal with tight deadlines?

| Field | Value |
| --- | --- |
| **ID** | `beh-6` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-6`](/interviews/?lang=en&q=beh-6) |

**Expected answer**

I prioritize by risk, communicate trade-offs early, propose test MVP (smoke + focused exploratory), document what was left out. Never "pass" without reporting risks.

**Key points**

- Transparency with stakeholders
- Automate later if necessary with ticket
- Avoid silent heroism

**Interview tip**

Companies want risk management, not martyrs.

---

<a id="beh-7"></a>
### 7. Tell us about a time you found a process problem, not just a bug.

| Field | Value |
| --- | --- |
| **ID** | `beh-7` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-7`](/interviews/?lang=en&q=beh-7) |

**Expected answer**

Example: ambiguous specs caused rework — proposed Three Amigos sessions, acceptance criteria templates, and escape metrics. Result: fewer misunderstanding bugs.

**Key points**

- Process fix > individual bug fix
- Data before/after
- Initial resistance and how it convinced

**Interview tip**

Shows seniority even in a mid-level role.

---

<a id="beh-8"></a>
### 8. How do you learn a new technology?

| Field | Value |
| --- | --- |
| **ID** | `beh-8` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-8`](/interviews/?lang=en&q=beh-8) |

**Expected answer**

Official course/docs, sandbox project, small POC, pair with expert, contribute to PR. Concrete example: "I learned Playwright in 2 weeks with /playwright/ lab".

**Key points**

- Structured learning plan
- Document learning for the team
- Humility: Asking Early

**Interview tip**

Honesty about current level + ramp-up plan.

---

<a id="beh-9"></a>
### 9. Describe a conflict with a stakeholder and how you resolved it.

| Field | Value |
| --- | --- |
| **ID** | `beh-9` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-9`](/interviews/?lang=en&q=beh-9) |

**Expected answer**

STAR: PO wanted to ship without testing — presented risk matrix, proposed canary + monitoring, agreed reduced scope. Focus on common goal (user), not confrontation.

**Key points**

- Active listening first
- Data and alternatives, not ultimatum
- Preserved relationship

**Interview tip**

Never speak ill of former colleagues.

---

<a id="beh-10"></a>
### 10. How do you prioritize when everything is urgent?

| Field | Value |
| --- | --- |
| **ID** | `beh-10` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-10`](/interviews/?lang=en&q=beh-10) |

**Expected answer**

Impact × urgency matrix, align with PO/lead, transparent about WIP limit. One "urgent" thing pushes another — explicit trade-off.

**Key points**

- Ask: "Urgent for whom?"
- Quick wins vs deep work scheduling
- Say no with an alternative

**Interview tip**

Kanban WIP limits are a solid argument.

---

<a id="beh-11"></a>
### 11. How did you influence architecture for testability?

| Field | Value |
| --- | --- |
| **ID** | `beh-11` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-11`](/interviews/?lang=en&q=beh-11) |

**Expected answer**

Example: proposed standard data-testid, API contracts, feature flags, separation of concerns. Participated in ADRs. Result: 40% more stable automation.

**Key points**

- Quality engineering, not just execution
- Relationship with architects
- Long-term thinking

**Interview tip**

Senior vacancy expects impact beyond running cases.

---

<a id="beh-12"></a>
### 12. How do you conduct blameless post-mortems?

| Field | Value |
| --- | --- |
| **ID** | `beh-12` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-12`](/interviews/?lang=en&q=beh-12) |

**Expected answer**

Factual timeline, contributing factors (not single root cause), action items with owners. QA brings testing gaps without blaming individuals. Public follow-up.

**Key points**

- Five whys carefully — avoid guilt
- Systemic fixes > "it was human error"
- Share cross-team learnings

**Interview tip**

Learning culture attracts good teams.

---

<a id="beh-13"></a>
### 13. What is your biggest weakness as a QA?

| Field | Value |
| --- | --- |
| **ID** | `beh-13` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-13`](/interviews/?lang=en&q=beh-13) |

**Expected answer**

Choose a real weakness but with an improvement plan — e.g.: "I was shy about speaking up in refinement, so I practiced preparing three questions beforehand". Avoid the cliche "I'm too much of a perfectionist" without substance.

**Key points**

- Self-knowledge
- Concrete improvement actions
- Demonstrable progress

**Interview tip**

Weakness + growth > fake strength.

---

<a id="beh-14"></a>
### 14. How do you document and share knowledge?

| Field | Value |
| --- | --- |
| **ID** | `beh-14` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-14`](/interviews/?lang=en&q=beh-14) |

**Expected answer**

Confluence/wiki, test README, lunch & learn, pair sessions, detailed PR descriptions. Example: "I documented API testing standards — onboarding fell from 2 weeks to 3 days."

**Key points**

- Living > static documentation
- bus factor reduction
- Reusable templates

**Interview tip**

Knowledge sharing is a criterion in promotions.

---

<a id="beh-15"></a>
### 15. How would you hire a junior QA?

| Field | Value |
| --- | --- |
| **ID** | `beh-15` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-15`](/interviews/?lang=en&q=beh-15) |

**Expected answer**

Skills: curiosity, communication, critical thinking, technical basics. Process: practical exercise (testing simple app), behavioral STAR, pair session. Red flags: "QA is easy", zero questions.

**Key points**

- Practical > memorized trivia
- Background diversity valued
- Clear onboarding plan

**Interview tip**

For lead roles — show a vision for people development.

---

<a id="beh-16"></a>
### 16. Where do you see yourself in 3–5 years?

| Field | Value |
| --- | --- |
| **ID** | `beh-16` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-16`](/interviews/?lang=en&q=beh-16) |

**Expected answer**

Align with realistic track: senior QA, SDET, quality lead, perf/sec specialist. Mention growth in automation, mentoring, strategy — consistent with vacancy.

**Key points**

- Search for company leveling
- Ambition without looking like a job hopper
- Contribution beyond current position

**Interview tip**

Connect with QA career /roadmap/.

---

<a id="beh-17"></a>
### 17. Tell us about a situation: missed bug in production.

| Field | Value |
| --- | --- |
| **ID** | `beh-17` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-17`](/interviews/?lang=en&q=beh-17) |

**Expected answer**

Use STAR. STAR: bug escaped — gap analysis, propose testing/monitoring, implement, share learnings. Without blaming.

**Key points**

- Root cause systemic
- concrete action items
- Follow-up metrics

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-18"></a>
### 18. Tell us about a situation: tight deadline.

| Field | Value |
| --- | --- |
| **ID** | `beh-18` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-18`](/interviews/?lang=en&q=beh-18) |

**Expected answer**

Use STAR. STAR: release impossible to test everything — risk matrix, minimum smoke, document risks, post-release plan.

**Key points**

- Proactive communication
- Stakeholder alignment
- Never silent skip

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-19"></a>
### 19. Tell us about a situation: learned new tool quickly.

| Field | Value |
| --- | --- |
| **ID** | `beh-19` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-19`](/interviews/?lang=en&q=beh-19) |

**Expected answer**

Use STAR. STAR: deadline for Playwright/Cypress — course, POC sandbox, pair, delivery in 2 weeks.

**Key points**

- Structured learning
- Show output not just course
- Helped team after

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-20"></a>
### 20. Tell us about a situation: improved process.

| Field | Value |
| --- | --- |
| **ID** | `beh-20` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-20`](/interviews/?lang=en&q=beh-20) |

**Expected answer**

Use STAR. STAR: flakiness 15% → 2% — quarantine policy, root cause sprints, metrics dashboard.

**Key points**

- Before/after numbers
- Team adoption
- Sustainable not hero fix

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-21"></a>
### 21. Tell us about a situation: difficult stakeholder.

| Field | Value |
| --- | --- |
| **ID** | `beh-21` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-21`](/interviews/?lang=en&q=beh-21) |

**Expected answer**

Use STAR. STAR: PO did not prioritize bugs — user impact data, customer quotes, proposed triage process.

**Key points**

- Empathy + data
- Win-win framing
- Long-term relationship

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-22"></a>
### 22. Tell us about a situation: automated manual work.

| Field | Value |
| --- | --- |
| **ID** | `beh-22` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-22`](/interviews/?lang=en&q=beh-22) |

**Expected answer**

Use STAR. STAR: 4h manual regression → 15min automated — ROI calculation, maintenance plan, team training.

**Key points**

- Quantify time saved
- Not just "I automated"
- Handled maintenance

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-23"></a>
### 23. Tell us about a situation: junior onboarding.

| Field | Value |
| --- | --- |
| **ID** | `beh-23` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-23`](/interviews/?lang=en&q=beh-23) |

**Expected answer**

Use STAR. STAR: mentee ramp in 3 weeks — pairing plan, safe tasks, feedback loops, celebration wins.

**Key points**

- Structured onboarding doc
- Psychological safety
- Measurable progress

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-24"></a>
### 24. Tell us about a situation: production incident.

| Field | Value |
| --- | --- |
| **ID** | `beh-24` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-24`](/interviews/?lang=en&q=beh-24) |

**Expected answer**

Use STAR. STAR: outage during your watch — triage, comms, repro in staging, verify fix, post-mortem.

**Key points**

- Calm under pressure
- Blameless post-mortem
- Added regression test

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-25"></a>
### 25. Tell about a situation: said no to release.

| Field | Value |
| --- | --- |
| **ID** | `beh-25` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-25`](/interviews/?lang=en&q=beh-25) |

**Expected answer**

Use STAR. STAR: recommended no-go — evidence, risks, alternatives offered, respected final decision.

**Key points**

- Courage + date
- Not blocking mentality
- Documented recommendations

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-26"></a>
### 26. Tell us about a situation: cross-team collaboration.

| Field | Value |
| --- | --- |
| **ID** | `beh-26` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-26`](/interviews/?lang=en&q=beh-26) |

**Expected answer**

Use STAR. STAR: QA + DevOps + Dev reduced pipeline 60min — joint workshop, shared ownership, incremental wins.

**Key points**

- Breaking silos
- Specific contributions
- Sustainable improvement

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-27"></a>
### 27. Tell about a situation: received critical feedback.

| Field | Value |
| --- | --- |
| **ID** | `beh-27` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-27`](/interviews/?lang=en&q=beh-27) |

**Expected answer**

Use STAR. STAR: code review harsh on tests — listened, improved, asked for examples, became a better writer.

**Key points**

- Growth mindset
- No defensiveness
- Concrete improvement

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-28"></a>
### 28. Tell about a situation: handled ambiguity.

| Field | Value |
| --- | --- |
| **ID** | `beh-28` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-28`](/interviews/?lang=en&q=beh-28) |

**Expected answer**

Use STAR. STAR: vague requirements — asked questions, created assumptions doc, validated with PO, delivered.

**Key points**

- Proactive clarification
- Document assumptions
- Minimize rework

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-29"></a>
### 29. Tell us about a situation: biggest failure.

| Field | Value |
| --- | --- |
| **ID** | `beh-29` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-29`](/interviews/?lang=en&q=beh-29) |

**Expected answer**

Use STAR. STAR: real failure + learning — missed regression area, shipped bug, fixed process after.

**Key points**

- Honesty valued
- Learning emphasis
- No fake "perfectionist" answer

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-30"></a>
### 30. Tell us about a situation: why this company.

| Field | Value |
| --- | --- |
| **ID** | `beh-30` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-30`](/interviews/?lang=en&q=beh-30) |

**Expected answer**

Use STAR. Research product, culture, tech stack — connect your experience and desired growth. Specific, not generic.

**Key points**

- Mention product you used
- Engineering blog read
- Referral if applicable

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-31"></a>
### 31. Tell us about a situation: salary expectations.

| Field | Value |
| --- | --- |
| **ID** | `beh-31` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-31`](/interviews/?lang=en&q=beh-31) |

**Expected answer**

Use STAR. Research the market (Glassdoor, community). Track based on research. Flexibility and strong cultural fit.

**Key points**

- Range not single number
- Total comp: bonus, equity
- Deflect early if needed

**Interview tip**

Prepare 2-3 real stories before the interview.

---

<a id="beh-32"></a>
### 32. How do you give constructive feedback to a dev?

| Field | Value |
| --- | --- |
| **ID** | `beh-32` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-32`](/interviews/?lang=en&q=beh-32) |

**Expected answer**

Specific, factual, private, focused on product impact — not person. Suggest alternative. Concrete example.

**Key points**

- SBI model: Situation-Behavior-Impact
- Timely not weeks later
- Offer to pair on test

---

<a id="beh-33"></a>
### 33. How did you build buy-in for automation?

| Field | Value |
| --- | --- |
| **ID** | `beh-33` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-33`](/interviews/?lang=en&q=beh-33) |

**Expected answer**

Start small POC, show ROI metrics, involve devs in framework, celebrate wins, incremental adoption not mandate.

**Key points**

- Pilot project success
- Training sessions
- Executive sponsor if needed

---

<a id="beh-34"></a>
### 34. Describe when you made a mistake and what you learned.

| Field | Value |
| --- | --- |
| **ID** | `beh-34` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-34`](/interviews/?lang=en&q=beh-34) |

**Expected answer**

Honest mistake + accountability + systemic fix. Not blame external. Show growth.

**Key points**

- Specific not vague
- Lesson applied since
- Humility valued

---

<a id="beh-35"></a>
### 35. How do you organize your day as a QA?

| Field | Value |
| --- | --- |
| **ID** | `beh-35` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-35`](/interviews/?lang=en&q=beh-35) |

**Expected answer**

Prioritize by risk/release, timebox exploration, automate in gaps, sync with dev on blockers, document findings promptly.

**Key points**

- Balance manual/auto/meetings
- Deep work for complex testing
- Flexible not rigid

---

<a id="beh-36"></a>
### 36. How do you align QA strategy with business goals?

| Field | Value |
| --- | --- |
| **ID** | `beh-36` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-36`](/interviews/?lang=en&q=beh-36) |

**Expected answer**

Understand KPIs, map tests to revenue-critical flows, report quality in business terms, quarterly strategy review with leadership.

**Key points**

- Quality supports revenue/retention
- Translate bugs to user impact
- Proactive not reactive

---

<a id="beh-37"></a>
### 37. How to answer "tell about yourself" in QA interview?

| Field | Value |
| --- | --- |
| **ID** | `beh-37` |
| **Category** | Behavioral |
| **Level** | Junior |
| **Portal** | [`/interviews/?lang=en&q=beh-37`](/interviews/?lang=en&q=beh-37) |

**Expected answer**

Structure 2 min: background → relevant QA experience → concrete achievement → why this position. No full biography.

**Key points**

- Tailor for job description
- Mention automation + manual balance
- End connecting to role

---

<a id="beh-38"></a>
### 38. How to deal with a technical question you don't know?

| Field | Value |
| --- | --- |
| **ID** | `beh-38` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-38`](/interviews/?lang=en&q=beh-38) |

**Expected answer**

Honest: "I didn't use it in production, but I understand concept X and would learn via Y. I did similar with Z." Show reasoning.

**Key points**

- Never bluff deep technical
- Related experience bridge
- Ask clarifying question

---

<a id="beh-39"></a>
### 39. How to ask questions to the interviewer?

| Field | Value |
| --- | --- |
| **ID** | `beh-39` |
| **Category** | Behavioral |
| **Level** | Mid-level |
| **Portal** | [`/interviews/?lang=en&q=beh-39`](/interviews/?lang=en&q=beh-39) |

**Expected answer**

Prepare 3-5: stack, QA process, quality challenges, growth, on-call. Shows genuine interest.

**Key points**

- Avoid salary first round
- Team culture questions
- Quality maturity questions

---

<a id="beh-40"></a>
### 40. How to demonstrate leadership without a lead title?

| Field | Value |
| --- | --- |
| **ID** | `beh-40` |
| **Category** | Behavioral |
| **Level** | Senior |
| **Portal** | [`/interviews/?lang=en&q=beh-40`](/interviews/?lang=en&q=beh-40) |

**Expected answer**

Influence through metrics, mentoring, process improvements, cross-team initiatives. Concrete examples with impact.

**Key points**

- Initiative not permitted
- Documented outcomes
- Others voucher for impact

---

## License and sharing

Study material from **TestFlow** ([QA School](https://github.com/qaschoolbr/testflow)). You may share this file with attribution to the project.

