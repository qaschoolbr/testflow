/** Hand-crafted English translations for the 34 core interview questions (QUESTIONS_CORE). */

export const CORE_EN = {
  'fund-1': {
    question: 'What is the difference between QA and QC?',
    answer:
      'QA (Quality Assurance) focuses on process and prevention — ensuring quality is built throughout the lifecycle. QC (Quality Control) focuses on product verification — inspection, testing, and validation of what was delivered.',
    bullets: [
      'QA: processes, standards, training, metrics, continuous improvement',
      'QC: test execution, finding defects, validating requirements',
      'In practice, many companies use "QA" as a role that does both',
    ],
    tip: 'Mention that QA acts before and during development; QC validates the outcome.',
  },
  'fund-2': {
    question: 'What is the difference between verification and validation?',
    answer:
      'Verification answers "Are we building the product correctly?" — conformance with specs and requirements. Validation answers "Are we building the right product?" — meeting real user and business needs.',
    bullets: [
      'Verification: reviews, walkthroughs, tests against documented requirements',
      'Validation: UAT, beta, user feedback, value-driven exploratory testing',
    ],
    tip: 'Use a concrete example: a form that passes all tests but does not solve the user problem is verified, not validated.',
  },
  'fund-3': {
    question: 'Explain smoke, sanity, and regression testing.',
    answer:
      'Smoke testing is a quick check that the build is testable — critical functionality comes up. Sanity testing validates a specific area after a small fix. Regression ensures changes did not break existing behavior.',
    bullets: [
      'Smoke: short, blocks the build if it fails, runs on every deploy',
      'Sanity: focused, after a hotfix or patch',
      'Regression: broad suite — manual or automated — before release',
    ],
    tip: 'Relate smoke to the CI pipeline and regression to a nightly or pre-release suite.',
  },
  'fund-4': {
    question: 'What is a bug and how do you report a quality defect?',
    answer:
      'A bug is behavior that diverges from what is expected (requirement, spec, or accepted behavior). A good report includes a clear title, reproduction steps, expected vs. actual result, evidence, environment, severity/priority, and business impact.',
    bullets: [
      'Severity: technical impact (crash, data loss)',
      'Priority: urgency of the fix for the business',
      'Attach logs, screenshots, video, request/response when applicable',
    ],
    tip: 'Show that you separate severity from priority — a visual typo may be low severity but high priority on a marketing landing page.',
  },
  'fund-5': {
    question: 'Functional vs. non-functional testing — examples?',
    answer:
      'Functional tests validate what the system does (login, checkout, CRUD). Non-functional tests validate how the system behaves (performance, security, accessibility, usability, reliability).',
    bullets: [
      'Functional: "Can the user reset their password?"',
      'Non-functional: "Does the page load in < 2s with 500 users?"',
      'Both are essential; non-functional often requires specialized tools',
    ],
    tip: 'Cite sandbox portals: /perf/ for performance, /a11y/ for accessibility.',
  },
  'fund-6': {
    question: 'How do you define a test strategy for a new product?',
    answer:
      'I start by understanding risks, personas, architecture, and timeline. I define scope by layer (unit, integration, API, E2E), entry/exit criteria, environments, test data, automation vs. manual, and quality metrics aligned with the business.',
    bullets: [
      'Risk analysis: what must not fail?',
      'Test pyramid: many fast tests at the base, few E2E at the top',
      'Definition of Done includes measurable quality criteria',
      'Continuous review as the product matures',
    ],
    tip: 'Reference risk-based testing and link to /pyramid/ and /roadmap/.',
  },
  'manual-1': {
    question: 'How do you write a test case?',
    answer:
      'A test case documents preconditions, steps, input data, expected result, and postconditions. It should be clear, repeatable, and traceable to a requirement or user story.',
    bullets: [
      'Unique ID, descriptive title, priority',
      'Atomic steps — one verb per action',
      'Objective, verifiable expected result',
      'Avoid reliance on tribal knowledge',
    ],
    tip: 'Mention that overly detailed cases can limit exploration; balance with exploratory charters.',
  },
  'manual-2': {
    question: 'What is exploratory testing and how does it differ from ad hoc testing?',
    answer:
      'Exploratory testing simultaneously learns, designs, and executes tests — with a charter, timebox, and notes. Ad hoc is informal and unstructured. Exploratory is disciplined and produces a findings report.',
    bullets: [
      'Charter: mission, scope, risks to investigate',
      'Session-based: timebox (e.g., 90 min) with debrief',
      'Heuristics: CRUD, SFDPOT, tours',
    ],
    tip: 'Explain that exploratory complements automation — it finds edge cases scripts do not cover.',
  },
  'manual-3': {
    question: 'How do you prioritize what to test with limited time?',
    answer:
      'I use risk-based testing: business impact × probability of failure × usage frequency. Focus on critical flows, recently changed areas, fragile integrations, and defect history.',
    bullets: [
      'Risk matrix: high impact + high probability first',
      'Smoke on critical happy paths',
      'Targeted regression on diff areas, not a blind full suite',
    ],
    tip: 'Give an example: near Black Friday, prioritize checkout and payment over secondary settings.',
  },
  'auto-1': {
    question: 'Why automate tests? When should you NOT automate?',
    answer:
      'Automation provides fast, repeatable feedback, reduces manual regression, and frees QA for exploration. Do not automate what changes too often, has low ROI, depends on human judgment, or has unstable UI without a wait strategy.',
    bullets: [
      'Automate: stable regression, APIs, critical smoke, contracts',
      'Avoid: experimental features, one-off tests, subjective visual validation without a baseline',
      'Automation is code — it requires maintenance',
    ],
    tip: 'Cite the pyramid: do not start by automating only fragile E2E.',
  },
  'auto-2': {
    question: 'What is the Page Object Model (POM)?',
    answer:
      'POM encapsulates page/screen elements and actions in a class or module. Tests call high-level methods ("loginAsUser") instead of scattered selectors — reducing duplication and easing maintenance when the UI changes.',
    bullets: [
      'One page object per screen or significant component',
      'Stable selectors: data-testid > role > text',
      'Whether to mix business assertions inside the page object depends on the team',
    ],
    tip: 'Mention Cypress/Playwright support pages at /cypress/ and /playwright/.',
  },
  'auto-3': {
    question: 'How do you choose stable selectors for web automation?',
    answer:
      'Prioritize test-dedicated attributes (data-testid), ARIA roles, and accessible labels. Avoid fragile XPath, generated CSS classes, and indexes. Selectors should survive minor visual refactors.',
    bullets: [
      'data-testid: explicit, stable, recommended by the sandbox',
      'getByRole + name: aligns with a11y',
      'Avoid: nth-child, dynamic IDs, text that changes with i18n',
    ],
    tip: 'Practice on /web/ and /stability/ — the Flaky Lab shows the opposite of what you want.',
  },
  'auto-4': {
    question: 'What is a flaky test and how do you handle it?',
    answer:
      'A flaky test passes and fails intermittently without code changes — usually due to timing, data, environment, or external dependencies. Address the root cause: explicit waits, data isolation, retry only as a last resort, quarantine with a ticket.',
    bullets: [
      'Never "just rerun" without investigating',
      'Reproduce locally, add logs, reduce parallelism',
      'Flakiness metrics in CI; block merge if above threshold',
    ],
    tip: 'Reference /stability/ with 8 intentional instability patterns.',
  },
  'auto-5': {
    question: 'Explain the test pyramid and trade-offs of each layer.',
    answer:
      'Base: many unit tests (fast, cheap, local feedback). Middle: integration/API/component. Top: few E2E (slow, fragile, high confidence value). Inverting the pyramid (ice cream cone) yields a slow, unstable suite.',
    bullets: [
      'Unit: pure logic, mocks, milliseconds of execution',
      'API/integration: contracts, database, queues — good ROI',
      'E2E: critical user journeys — smoke + happy path',
    ],
    tip: 'Deep-link /pyramid/?layer=e2e in your answer if you are in a live technical interview.',
  },
  'auto-6': {
    question: 'How do you structure an automation framework from scratch?',
    answer:
      'Define layers (specs, pages, fixtures, helpers, config), naming conventions, data management, reporting, CI integration, and ownership. Choose a stack aligned with the team (Cypress, Playwright, pytest). Document how to run locally and in the pipeline.',
    bullets: [
      'Config per environment via env vars, never secrets in the repo',
      'Fixtures/factories for deterministic data',
      'Tags for smoke vs. regression',
      'Parallelism and artifacts (screenshot, trace) on failure',
    ],
    tip: 'Mention SOLID applied to test code — DRY without over-abstraction.',
  },
  'api-1': {
    question: 'How do you test a REST API?',
    answer:
      'I validate status code, headers, schema/body, business rules, authentication, errors, and edge cases. I use Postman/Insomnia for exploration and automation with REST Assured, Supertest, requests, or Playwright API.',
    bullets: [
      'Happy path + expected 4xx/5xx',
      'Contract: JSON schema, required fields',
      'Idempotency on PUT/DELETE when applicable',
      'Rate limit, pagination, filters',
    ],
    tip: 'Practice on the sandbox /api/ and /contracts/.',
  },
  'api-2': {
    question: 'What is the difference between contract testing and integration testing?',
    answer:
      'Contract testing verifies that consumer and provider agree on the interface (request/response, schema) — can be isolated with mocks/Pact. Integration testing connects real systems (API + DB + queue) validating the technical end-to-end flow.',
    bullets: [
      'Contract: detects breaking changes early, fast',
      'Integration: validates real wiring, slower, more fragile',
      'Both complement each other in the pyramid',
    ],
    tip: 'Cite /contracts/ for consumer-driven contracts.',
  },
  'api-3': {
    question: 'What do you verify beyond a 200 status code?',
    answer:
      'Response body (structure and values), headers (Content-Type, Cache-Control, auth), response time, idempotency, security (no sensitive data leakage), and behavior with invalid payloads.',
    bullets: [
      'Negative testing: missing fields, wrong types, SQL injection',
      'Boundary values: pagination limits, long strings',
      'Correlation with database state when needed',
    ],
    tip: 'Show maturity by citing OWASP API Top 10 in security scenarios.',
  },
  'api-4': {
    question: 'How do you test GraphQL vs REST?',
    answer:
      'GraphQL: validate queries/mutations, partial errors, depth/complexity limits, introspection in non-prod, typed variables. REST: resources, HTTP verbs, standard status codes. GraphQL requires attention to over-fetching and N+1 on the backend.',
    bullets: [
      'GraphQL: test schema, resolver errors, auth per field',
      'REST: HATEOAS when applicable, versioning',
      'Tools: Postman, GraphQL Playground, dedicated automation',
    ],
    tip: 'The sandbox has /graphql/ for practice.',
  },
  'cicd-1': {
    question: 'What is QA\'s role in CI/CD?',
    answer:
      'QA defines which tests run at each stage (PR, merge, nightly, pre-prod), quality gates, failure artifacts, and monitors suite health. Collaborates with DevOps for fast feedback without unnecessarily blocking delivery.',
    bullets: [
      'PR: lint + unit + fast API/E2E smoke',
      'Main: full or parallelized regression',
      'Deploy: post-deploy smoke + canary checks',
    ],
    tip: 'Templates at /cicd/ — mention cache, parallelism, and fail fast.',
  },
  'cicd-2': {
    question: 'What is a quality gate?',
    answer:
      'Objective criteria a build/release must meet before advancing — e.g., 0 critical test failures, minimum coverage, 0 high vulnerabilities, performance budget. Automated in the pipeline when possible.',
    bullets: [
      'Avoid subjective gates ("QA approved manually") as the only blocker',
      'Differentiate PR gate vs. production gate',
      'Document exceptions with risk acceptance',
    ],
    tip: 'Relate to the squad\'s Definition of Done.',
  },
  'cicd-3': {
    question: 'How do you reduce pipeline feedback time without losing coverage?',
    answer:
      'Parallelize by shard, run smoke on PR and full suite async, test impact analysis (only tests related to the diff), dependency cache, ephemeral environments, and separate suites by tag.',
    bullets: [
      'Fail fast: unit before E2E',
      'Quarantine flaky tests — do not block 40 min for 1 test',
      'Metrics: average pipeline time, failure rate per stage',
    ],
    tip: 'Show engineering thinking, not just "run everything always".',
  },
  'perf-1': {
    question: 'Which performance metrics do you monitor?',
    answer:
      'Latency (p50, p95, p99), throughput (RPS), error rate, resource utilization (CPU, memory), and UX metrics such as LCP, FID, CLS for web. I define SLAs/SLOs with the business.',
    bullets: [
      'Load test: sustained expected load',
      'Stress test: breaking point',
      'Spike/soak: sudden peaks and memory leaks',
    ],
    tip: 'Tools: k6, JMeter, Lighthouse — practice on /perf/.',
  },
  'perf-2': {
    question: 'How do you plan a load test?',
    answer:
      'I define objectives (e.g., 1000 RPS with p95 < 300ms), realistic user profile, test data, representative environment, critical scenarios, ramp-up, success/failure criteria, and APM monitoring during the test.',
    bullets: [
      'Never test only the homepage — model real journeys',
      'Warm-up before measuring',
      'Correlate bottlenecks: DB, cache, network, code',
    ],
    tip: 'Mention that perf testing in a tiny environment does not predict production — communicate limitations.',
  },
  'sec-1': {
    question: 'How does QA contribute to security (without being a pentester)?',
    answer:
      'QA validates auth/authz, input validation, security headers, sensitive data exposure, and integrates SAST/DAST in CI. Knows OWASP Top 10 and tests negative scenarios — IDOR, injection, broken access control.',
    bullets: [
      'Test as a malicious user, not only happy path',
      'Verify tokens, session, logout, MFA',
      'Report without exploring beyond what is necessary in prod',
    ],
    tip: 'Practice on /security/playground.html — 8 OWASP scenarios.',
  },
  'sec-2': {
    question: 'What is IDOR and how do you test for it?',
    answer:
      'Insecure Direct Object Reference — a user accesses another user\'s resource by changing the ID in the URL/body. Test by swapping IDs, tokens, and accounts; expect 403/404, never someone else\'s data.',
    bullets: [
      'Create user A and user B; A tries B\'s resource',
      'GraphQL: IDs in variables, do not rely on obscurity',
      'Logs must not expose unnecessary PII',
    ],
    tip: 'IDOR scenario in the sandbox Security portal.',
  },
  'agile-1': {
    question: 'What is QA\'s role in an Agile sprint?',
    answer:
      'Participate in refinement (testable acceptance criteria), estimate testing effort, test stories during the sprint, automate regression, pair with devs, and ensure DoD. QA is not a "final phase" — it is continuous.',
    bullets: [
      'Three Amigos: PO, Dev, QA align on scenarios',
      'Shift-left: tests considered before code is ready',
      'Demo: show quality evidence, not just "I tested it"',
    ],
    tip: 'Avoid saying "I am the gatekeeper" — prefer "I enable quality on the team".',
  },
  'agile-2': {
    question: 'How do you write testable acceptance criteria?',
    answer:
      'Use Given/When/Then format or an objective checklist. Each criterion must be verifiable, unambiguous, and cover happy path + main errors. Include non-functional requirements when relevant.',
    bullets: [
      'Bad: "System must be fast"',
      'Good: "List loads in ≤ 2s with 1000 records in staging"',
      'Include edge cases agreed with the PO',
    ],
    tip: 'Link to /bdd/ for Gherkin examples in the sandbox.',
  },
  'agile-3': {
    question: 'How do you handle pressure to skip testing before a release?',
    answer:
      'I communicate risks factually: what was not tested, potential impact, mitigation (feature flag, rollback, monitoring). I propose minimum risk-based tests, never silently "OK without testing". I document the decision.',
    bullets: [
      'Risk-based: what is unacceptable to fail?',
      'Alternatives: canary, beta, kill switch',
      'Post-release: targeted exploratory testing + observability',
    ],
    tip: 'Interviewers want maturity and communication, not heroics.',
  },
  'beh-1': {
    question: 'Tell us about a difficult bug you found.',
    answer:
      'Use STAR: Situation (system context), Task (your role), Action (how you investigated — logs, bisect, repro steps), Result (impact avoided, lesson learned). Be specific, quantify when possible.',
    bullets: [
      'Show method: hypothesis → experiment → evidence',
      'Collaboration with dev/ops if applicable',
      'What changed in the process afterward',
    ],
    tip: 'Prepare 2–3 real stories before the interview; avoid blaming people.',
  },
  'beh-2': {
    question: 'How do you handle disagreement with a developer about whether something is a bug?',
    answer:
      'I go back to requirements, acceptance criteria, and user impact. I gather data (spec, design, competitor behavior in prod). I discuss respectfully, escalate to the PO if needed, document the decision. Focus on the product, not "winning".',
    bullets: [
      'Separate bug from enhancement — both can be valid',
      'Reproduce live or record evidence',
      'Retrospective: clearer specs next time',
    ],
    tip: 'Demonstrating emotional intelligence is as important as technical skill.',
  },
  'beh-3': {
    question: 'Why do you want to work in QA?',
    answer:
      'Connect passion for quality, impact on the end user, technical curiosity, and continuous improvement. Mention that QA combines analytical thinking, automation, and collaboration — it is not "clicking buttons".',
    bullets: [
      'Genuine example: frustration with poorly tested products that became motivation',
      'Evolution toward quality engineering / SDET if that is your path',
      'Alignment with the company values you researched',
    ],
    tip: 'Personalize — generic answers are easy to spot.',
  },
  'beh-4': {
    question: 'How do you mentor junior QAs or improve quality on the team?',
    answer:
      'Pair testing, test code review, pattern documentation, exploration workshops, visible metrics (escape rate, flakiness), and a safe environment for questions. Delegate with support, not micromanagement.',
    bullets: [
      'QA guild/chapter to share practices',
      'Celebrate important catches, not only production bugs',
      'Career roadmap aligned with /roadmap/',
    ],
    tip: 'For senior/lead roles, show team-scale impact, not only individual.',
  },
  'a11y-1': {
    question: 'What is accessibility testing and why should QA care?',
    answer:
      'It ensures people with disabilities can use the product — screen readers, keyboard, contrast, focus. It is a legal requirement in many markets, improves UX for everyone, and reduces exclusion and litigation risk.',
    bullets: [
      'WCAG 2.x levels A, AA as a common baseline',
      'Tools: axe, Lighthouse, keyboard-only manual testing',
      'Automation detects ~30–50% — manual is essential',
    ],
    tip: 'Practice /a11y/lab.html vs /a11y/fixed.html.',
  },
}
