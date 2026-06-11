import {
  ROADMAP_SH_ORDER,
  ROADMAP_SH_SECTIONS,
  ROADMAP_SH_SOURCE,
  ROADMAP_SH_REPO,
} from './roadmap-sh-data.js'

const HANDBOOK_REPO = 'https://github.com/403-html/the-qa-architecture-handbook'
const HANDBOOK_SECTIONS = {
  home: HANDBOOK_REPO,
  culture: `${HANDBOOK_REPO}/blob/main/docs/culture-foundation.md`,
  infrastructure: `${HANDBOOK_REPO}/blob/main/docs/core-infrastructure.md`,
  automations: `${HANDBOOK_REPO}/blob/main/docs/automations.md`,
  human: `${HANDBOOK_REPO}/blob/main/docs/human-touch.md`,
}

const ARCHITECTURE_PILLARS = {
  culture: {
    id: 'culture',
    step: 1,
    label: 'Culture Foundation',
    tagline: 'Quality all the way — not a final QA phase',
    summary: 'Build a quality-first culture where everyone owns quality: from requirements and design through deployment and monitoring. Move from blame to feedback, from chaos to metrics-driven decisions, and from “testing” to quality engineering.',
    focus: 'Quality is shared responsibility — QA enables processes, teaches standards, and removes barriers. Leaders allocate resources; teams use feedback loops and SMART goals to improve continuously.',
    checklist: [
      'Shift from “QA phase” to quality built-in at every stage',
      'Replace blame culture with constructive, actionable feedback',
      'Define KPIs: defect density, coverage, user-centric metrics',
      'Invest in training, recognition, and cross-functional collaboration',
    ],
    topics: [
      { name: 'Quality all the way', meaning: 'Prevention and early detection, not a gate at the end', example: 'QA joins refinement before sprint commit' },
      { name: 'Feedback culture', meaning: 'Safe space for mistakes and improvement', example: 'Blameless post-incident reviews' },
      { name: 'Metrics-driven', meaning: 'Decisions backed by data, not loudest voice', example: 'Track escape rate and MTTR trends' },
      { name: 'Quality engineering', meaning: 'Holistic quality beyond executing test cases', example: 'Risk workshops + test strategy per epic' },
    ],
    sandbox: [
      { label: 'Test pyramid (strategy)', href: '/pyramid/' },
      { label: 'BDD / Gherkin portal', href: '/bdd/' },
      { label: 'QA career phases', href: '?phase=methodologies#interactive' },
    ],
    careerPhases: ['start', 'fundamentals', 'methodologies', 'planning'],
    handbookHref: HANDBOOK_SECTIONS.culture,
  },
  infrastructure: {
    id: 'infrastructure',
    step: 2,
    label: 'Core Infrastructure',
    tagline: 'Monitoring, deployments & early detection',
    summary: 'Proactive infrastructure for continuous deployment, observability (logs, metrics, traces), error tracking, security scanning, environment parity, and incident response — so issues surface before users do.',
    focus: 'Reactive firefighting becomes proactive detection. Integrate monitoring, SAST/DAST, and on-call runbooks into the delivery lifecycle; pair with shift-right practices after release.',
    checklist: [
      'CI/CD pipeline with automated deploy and rollback',
      'Dashboards for latency, errors, throughput (SLOs)',
      'Security scans in CI (SAST/DAST) and dependency checks',
      'Runbooks, severity levels, and blameless post-incident reviews',
    ],
    topics: [
      { name: 'Observability', meaning: 'Logs + metrics + traces explain why something broke', example: 'Spike in p95 → trace → error log' },
      { name: 'Security scanning', meaning: 'Find vulns before production', example: 'OWASP ZAP in CI on staging APIs' },
      { name: 'Environment parity', meaning: 'Dev/test/prod behave consistently', example: 'Docker-compose ephemeral envs per PR' },
      { name: 'Incident response', meaning: 'On-call, escalation, post-mortems', example: 'P1 runbook for checkout outage' },
    ],
    sandbox: [
      { label: 'CI/CD templates', href: '/cicd/' },
      { label: 'Docker playground', href: '/docker/playground.html' },
      { label: 'Security playground', href: '/security/playground.html' },
      { label: 'Performance APIs', href: '/perf/' },
    ],
    careerPhases: ['mobile', 'cicd'],
    handbookHref: HANDBOOK_SECTIONS.infrastructure,
  },
  automations: {
    id: 'automations',
    step: 3,
    label: 'Automations',
    tagline: 'Confidence at scale',
    summary: 'Process automation (CI/CD, IaC, monitoring) and test automation (unit → integration → API → E2E) aligned with the test pyramid or trophy model — faster feedback, broader coverage, less human error.',
    focus: 'Start small, version-control everything, integrate into CI, and maintain tests as product code. Choose tools that fit your stack and team skills.',
    checklist: [
      'Pick a test strategy: pyramid, trophy, or MVP cone',
      'Automate high-value regression and API contracts first',
      'Wire tests into GitHub Actions / GitLab CI on every PR',
      'Monitor flaky tests and automation health',
    ],
    topics: [
      { name: 'Process automation', meaning: 'CI, CD, release, env provisioning', example: 'PR triggers lint + unit + API suite' },
      { name: 'Test automation', meaning: 'Repeatable checks at multiple layers', example: 'Pact verify + Playwright smoke' },
      { name: 'Test pyramid', meaning: 'Many fast unit tests, fewer E2E', example: 'See /pyramid/ guide in sandbox' },
      { name: 'Tool selection', meaning: 'Compatibility, scale, community, cost', example: 'Playwright + k6 + Postman/Newman' },
    ],
    sandbox: [
      { label: 'Test pyramid guide', href: '/pyramid/' },
      { label: 'Cypress playground', href: '/cypress/lab.html' },
      { label: 'Playwright playground', href: '/playwright/lab.html' },
      { label: 'Contract testing', href: '/contracts/' },
      { label: 'CI/CD lab', href: '/cicd/lab.html' },
    ],
    careerPhases: ['frontend', 'backend', 'cicd'],
    handbookHref: HANDBOOK_SECTIONS.automations,
  },
  human: {
    id: 'human',
    step: 4,
    label: 'Exploratory & Manual Testing',
    tagline: 'The human touch',
    summary: 'Exploratory testing, usability sessions, and accessibility reviews complement automation — creativity, empathy, and domain intuition find issues scripts miss. Automate the repeatable; explore the unknown.',
    focus: 'Human-driven testing is not obsolete — it pairs with automation. Charter exploratory sessions, run usability tests with real users, and combine manual a11y checks with axe/Lighthouse.',
    checklist: [
      'Time-boxed exploratory charters on new features',
      'Usability tests with representative users',
      'Manual + automated accessibility (WCAG)',
      'Document findings and feed back into automation backlog',
    ],
    topics: [
      { name: 'Exploratory testing', meaning: 'Structured investigation without fixed scripts', example: '90-min charter on checkout edge cases' },
      { name: 'Usability testing', meaning: 'Real users, realistic tasks, observed behavior', example: 'Think-aloud session on mobile login' },
      { name: 'Accessibility', meaning: 'Inclusive design + assistive tech validation', example: 'Keyboard-only pass on widget catalog' },
      { name: 'Automation synergy', meaning: 'Humans explore; bots guard regressions', example: 'Exploratory finds bug → automated regression added' },
    ],
    sandbox: [
      { label: 'A11y issues lab', href: '/a11y/lab.html' },
      { label: 'A11y fixed (compare)', href: '/a11y/fixed.html' },
      { label: 'Flaky UI lab', href: '/stability/lab.html' },
      { label: 'Widget catalog', href: '/widgets/' },
    ],
    careerPhases: ['fundamentals', 'planning', 'mobile'],
    handbookHref: HANDBOOK_SECTIONS.human,
  },
}

const ARCH_ORDER = ['culture', 'infrastructure', 'automations', 'human']

const PHASES = {
  start: {
    id: 'start',
    step: 1,
    label: 'Getting started',
    tagline: 'Why software testing matters',
    summary: 'Testing is essential in every product lifecycle. A QA engineer investigates software to find unintended behavior before users do — combining curiosity, structured thinking, and communication skills.',
    focus: 'Build the mindset: quality is a team responsibility, not a final gate. Learn how components integrate and practice breaking things safely in controlled environments.',
    checklist: [
      'Understand the difference between QA, QC, and testing roles',
      'Learn basic software delivery flow (idea → dev → test → release)',
      'Practice exploratory thinking on a demo app',
      'Read about verification vs validation',
    ],
    topics: [
      { name: 'Software testing', meaning: 'Investigating software to find defects and risks', example: 'Try invalid login on the widget catalog' },
      { name: 'Quality mindset', meaning: 'Prevent defects; don’t only detect them', example: 'Ask “what could go wrong?” before release' },
      { name: 'Breaking things', meaning: 'Skill of finding edge cases and failure modes', example: 'Empty cart checkout, wrong promo code' },
    ],
    tools: ['Browser DevTools', 'Postman', 'Spreadsheets', 'Bug trackers'],
    sandbox: [
      { label: 'QA hub', href: '/' },
      { label: 'Widget catalog', href: '/widgets/' },
      { label: 'Test pyramid guide', href: '/pyramid/' },
    ],
    architecturePillars: ['culture'],
    resources: [
      { label: 'Awesome QA Roadmap (GitHub)', href: 'https://github.com/fityanos/awesome-quality-assurance-roadmap' },
      { label: 'Modern QA Roadmap (Anas Fitiani)', href: 'https://fityanos.github.io/anasfitiani/qaroadmap.html' },
      { label: 'roadmap.sh — Modern QA Engineer', href: 'https://roadmap.sh/qa' },
      { label: 'QA Architecture Handbook — philosophy', href: HANDBOOK_SECTIONS.home },
      { label: 'Handbook §1 Culture Foundation', href: HANDBOOK_SECTIONS.culture },
    ],
  },
  fundamentals: {
    id: 'fundamentals',
    step: 2,
    label: 'Testing fundamentals',
    tagline: 'Approaches & testing types',
    summary: 'Master manual and automation approaches, black/white/gray box testing, and functional vs non-functional types before writing a single script.',
    focus: 'Know when to use manual vs automated tests, positive vs negative cases, and which testing type fits each risk (smoke, regression, security, etc.).',
    checklist: [
      'Manual vs automation — when each applies',
      'Black box, white box, and gray box testing',
      'Functional types: smoke, sanity, regression',
      'Non-functional: performance, security, accessibility',
    ],
    topics: [
      { name: 'Manual testing', meaning: 'Human executes test steps', example: 'Validate booking flow by hand' },
      { name: 'Automation testing', meaning: 'Tools/scripts execute repeatable checks', example: 'Playwright nightly regression' },
      { name: 'Black box', meaning: 'Test without internal code knowledge', example: 'API response validation only' },
      { name: 'Regression', meaning: 'Ensure new changes didn’t break existing features', example: 'Re-run cart after payment fix' },
      { name: 'Smoke testing', meaning: 'Quick build sanity check', example: 'App opens and main pages load' },
      { name: 'API testing', meaning: 'Validate backend services and contracts', example: 'Verify POST /api/shop/checkout' },
    ],
    tools: ['Checklists', 'Test charters', 'Browser', 'API clients'],
    sandbox: [
      { label: 'Widget catalog', href: '/widgets/' },
      { label: 'REST API portal', href: '/api/' },
      { label: 'Shop catalog', href: '/shop/catalog.html' },
      { label: 'A11y lab', href: '/a11y/lab.html' },
    ],
    architecturePillars: ['culture', 'human'],
    resources: [
      { label: 'Handbook §4 Exploratory & manual testing', href: HANDBOOK_SECTIONS.human },
    ],
  },
  methodologies: {
    id: 'methodologies',
    step: 3,
    label: 'SDLC & methodologies',
    tagline: 'Where testing fits in delivery',
    summary: 'Understand Waterfall vs Agile, shift-left and shift-right, risk-based and exploratory testing, plus TDD and BDD foundations.',
    focus: 'Testing is continuous in Agile — not a phase after development. Shift-left means testing earlier; BDD aligns tests with business-readable scenarios.',
    checklist: [
      'Waterfall vs Agile testing models',
      'Shift-left and shift-right concepts',
      'Risk-based and exploratory testing',
      'Introduction to TDD and BDD',
    ],
    topics: [
      { name: 'Agile testing', meaning: 'Continuous testing during sprints', example: 'QA validates each story in the sprint' },
      { name: 'Shift-left', meaning: 'Test earlier in the lifecycle', example: 'API tests in developer CI' },
      { name: 'Shift-right', meaning: 'Monitor and test in production', example: 'Observe live errors after deploy' },
      { name: 'Exploratory testing', meaning: 'Structured ad-hoc investigation', example: 'Time-boxed session on checkout edge cases' },
      { name: 'BDD', meaning: 'Behavior-driven, readable scenarios', example: 'Given user logged in, When…' },
    ],
    tools: ['Jira', 'Confluence', 'Cucumber', 'Behave', 'SpecFlow'],
    sandbox: [
      { label: 'BDD / Gherkin portal', href: '/bdd/' },
      { label: 'CI/CD templates', href: '/cicd/' },
      { label: 'Test pyramid', href: '/pyramid/' },
    ],
    architecturePillars: ['culture'],
    resources: [
      { label: 'Handbook §1 — Quality all the way (not a QA phase)', href: HANDBOOK_SECTIONS.culture },
    ],
  },
  planning: {
    id: 'planning',
    step: 4,
    label: 'Test planning',
    tagline: 'Plans, cases & reporting',
    summary: 'A team without a test plan acts blindly. Define what to test, how, when, and by whom — from high-level scenarios down to step-by-step cases and clear reporting.',
    focus: 'Test scenarios describe user flows; test cases add steps and expected results. Report status honestly — passed, failed, blocked — with evidence.',
    checklist: [
      'Write a test plan outline for a feature',
      'Convert requirements into test scenarios',
      'Detail critical paths into test cases',
      'Produce a test summary report',
    ],
    topics: [
      { name: 'Test plan', meaning: 'Scope, strategy, schedule, resources', example: 'Regression plan before release' },
      { name: 'Test scenario', meaning: 'High-level flow to validate', example: 'User completes checkout' },
      { name: 'Test case', meaning: 'Step-by-step instructions + expected result', example: 'Step 1: Open cart → Step 2: Apply promo' },
      { name: 'Verification', meaning: 'Built correctly (specs/design)', example: 'Review requirements coverage' },
      { name: 'Validation', meaning: 'Correct product for user need', example: 'User can actually complete booking' },
    ],
    tools: ['TestRail', 'TestLink', 'Xray', 'Zephyr', 'Spreadsheets'],
    sandbox: [
      { label: 'Shop E2E flow', href: '/shop/catalog.html' },
      { label: 'BDD feature lab', href: '/bdd/lab.html' },
      { label: 'TestFlow Web', href: '/web/login.html' },
    ],
    architecturePillars: ['culture', 'human'],
    resources: [
      { label: 'Sample test plan (PDF)', href: 'https://github.com/fityanos/awesome-quality-assurance-roadmap/blob/master/Test_Plan_Sample.pdf' },
      { label: 'Handbook §1 — Metrics-driven quality', href: HANDBOOK_SECTIONS.culture },
    ],
  },
  frontend: {
    id: 'frontend',
    step: 5,
    label: 'Frontend automation',
    tagline: 'UI & browser testing',
    summary: 'Automate web UI with modern frameworks. Start after manual test design — automation documents repeatable checks; it does not replace thinking.',
    focus: 'Prefer stable selectors (data-testid), isolate flaky tests, and use the test pyramid — many fast tests below, few full browser journeys on top.',
    checklist: [
      'Learn locator strategies and waiting patterns',
      'Run first E2E on a login + navigation flow',
      'Try component-level tests where possible',
      'Handle async UI and network stubbing',
    ],
    topics: [
      { name: 'Playwright', meaning: 'Modern cross-browser E2E framework', example: 'Multi-page auth and checkout flows' },
      { name: 'Cypress', meaning: 'Developer-friendly browser testing', example: 'Real-time DOM debugging in CI' },
      { name: 'Selenium WebDriver', meaning: 'Classic cross-browser automation', example: 'Grid-based regression suites' },
      { name: 'SelectorsHub / extensions', meaning: 'Build and debug locators', example: 'Generate stable CSS/XPath in browser' },
    ],
    tools: ['Playwright', 'Cypress', 'Selenium', 'WebdriverIO', 'Testing Library'],
    sandbox: [
      { label: 'Cypress playground', href: '/cypress/lab.html' },
      { label: 'Playwright playground', href: '/playwright/lab.html' },
      { label: 'TestFlow Web', href: '/web/login.html' },
      { label: 'Widget catalog', href: '/widgets/' },
      { label: 'Flaky UI lab', href: '/stability/lab.html' },
    ],
    architecturePillars: ['automations'],
    resources: [
      { label: 'Handbook §3 — Test automations & pyramid', href: HANDBOOK_SECTIONS.automations },
    ],
  },
  backend: {
    id: 'backend',
    step: 6,
    label: 'Backend & API automation',
    tagline: 'Services, contracts & data',
    summary: 'API tests are faster and more stable than UI for many scenarios. Validate status codes, payloads, auth rules, and integrations — remember: 200 OK is not always okay.',
    focus: 'Assert response body and authorization, not just HTTP status. Use contract testing when multiple teams own services.',
    checklist: [
      'REST CRUD and auth flows via API client',
      'Schema/contract validation on responses',
      'Negative tests: invalid tokens, bad payloads',
      'GraphQL queries and mutations basics',
    ],
    topics: [
      { name: 'Postman / Newman', meaning: 'API testing and CI collections', example: 'Run collection in GitHub Actions' },
      { name: 'REST Assured', meaning: 'Java REST automation', example: 'Assert JSON paths and status' },
      { name: 'pytest + requests', meaning: 'Python API test stack', example: 'Parametrized endpoint tests' },
      { name: 'Contract testing', meaning: 'Consumer/provider agreement checks', example: 'Pact verify on PR' },
    ],
    tools: ['Postman', 'REST Assured', 'Karate', 'SuperTest', 'Pact'],
    sandbox: [
      { label: 'REST API + Swagger', href: '/api/' },
      { label: 'Pytest playground', href: '/pytest/lab.html' },
      { label: 'REST Assured playground', href: '/restassured/lab.html' },
      { label: 'API request lab', href: '/api/lab.html' },
      { label: 'GraphQL playground', href: '/graphql/playground.html' },
      { label: 'Contract testing', href: '/contracts/' },
      { label: 'Shop cart API', href: '/shop/catalog.html' },
    ],
    architecturePillars: ['automations'],
    resources: [
      { label: 'Handbook §3 — API & integration automation', href: HANDBOOK_SECTIONS.automations },
    ],
  },
  mobile: {
    id: 'mobile',
    step: 7,
    label: 'Mobile & non-functional',
    tagline: 'Devices, performance, security, a11y',
    summary: 'Expand beyond happy-path functional UI: mobile native/hybrid apps, load and stress testing, security checks, accessibility, and visual regression.',
    focus: 'Non-functional requirements often define production readiness. Learn one mobile stack and one performance tool deeply before spreading thin.',
    checklist: [
      'Mobile automation basics (Appium or native frameworks)',
      'Load test a critical API endpoint',
      'Run accessibility scan and fix violations',
      'Understand visual regression purpose',
    ],
    topics: [
      { name: 'Appium', meaning: 'Cross-platform mobile automation', example: 'Login flow on Android/iOS' },
      { name: 'k6 / JMeter', meaning: 'Performance and load testing', example: 'Spike test on checkout API' },
      { name: 'Accessibility', meaning: 'Usable by people with disabilities', example: 'Screen reader + keyboard nav' },
      { name: 'Security testing', meaning: 'Find vulnerabilities and misconfigurations', example: 'Unauthorized API returns 401 not 200' },
      { name: 'Visual regression', meaning: 'Detect unintended UI changes', example: 'Percy/Applitools baseline diff' },
    ],
    tools: ['Appium', 'k6', 'JMeter', 'axe', 'Lighthouse', 'OWASP ZAP'],
    sandbox: [
      { label: 'Mobile app lab', href: '/mobile/' },
      { label: 'Performance portal', href: '/perf/' },
      { label: 'Accessibility lab', href: '/a11y/lab.html' },
      { label: 'Visual regression', href: '/visual/' },
      { label: 'OAuth security lab', href: '/oauth/lab.html' },
      { label: 'Security playground', href: '/security/playground.html' },
    ],
    architecturePillars: ['infrastructure', 'human'],
    resources: [
      { label: 'Handbook §2 — Security scanning & observability', href: HANDBOOK_SECTIONS.infrastructure },
      { label: 'Handbook §4 — Accessibility testing', href: HANDBOOK_SECTIONS.human },
    ],
  },
  cicd: {
    id: 'cicd',
    step: 8,
    label: 'CI/CD & modern QA',
    tagline: 'Pipelines, reporting & AI tools',
    summary: 'Integrate tests into pipelines, publish actionable reports, monitor production, and explore AI-assisted testing — without skipping fundamentals.',
    focus: 'Automation pays off in CI: fast feedback on every PR. Good reports tell what failed and why. AI tools assist — they don’t replace test design.',
    checklist: [
      'Add a test job to GitHub Actions or GitLab CI',
      'Publish Allure or HTML reports as artifacts',
      'Set up API monitoring or health checks',
      'Evaluate AI tools for your team’s maturity level',
    ],
    topics: [
      { name: 'GitHub Actions', meaning: 'CI/CD on GitHub repos', example: 'Run Cypress on pull request' },
      { name: 'Allure / ReportPortal', meaning: 'Rich test reporting dashboards', example: 'Trends and failure history' },
      { name: 'Monitoring', meaning: 'Observe production health', example: 'Grafana + Sentry for errors' },
      { name: 'AI test tools', meaning: 'Self-healing and generation assist', example: 'mabl, Testim, Playwright MCP' },
    ],
    tools: ['Jenkins', 'GitHub Actions', 'GitLab CI', 'Allure', 'Datadog', 'Playwright MCP'],
    sandbox: [
      { label: 'CI/CD templates', href: '/cicd/' },
      { label: 'CI/CD lab', href: '/cicd/lab.html' },
      { label: 'Docker playground', href: '/docker/playground.html' },
      { label: 'Kafka events', href: '/kafka/' },
    ],
    architecturePillars: ['infrastructure', 'automations'],
    resources: [
      { label: 'Handbook §2 — CI/CD & monitoring', href: HANDBOOK_SECTIONS.infrastructure },
      { label: 'Handbook §3 — Process automation best practices', href: HANDBOOK_SECTIONS.automations },
    ],
  },
}

const ORDER = ['start', 'fundamentals', 'methodologies', 'planning', 'frontend', 'backend', 'mobile', 'cicd']

const ADVICES = [
  'Quality is everyone\'s responsibility — not just the QA team\'s final gate.',
  'Don\'t trust a test you haven\'t seen fail.',
  'Understand manual testing before jumping into automation — automation is an efficient way to run redundant checks you already designed.',
  'Automation documents manually written tests in readable, reusable code.',
  'Make sure your testing code is actually testing something.',
  'Your testing code should not require testing.',
  '200 OK is not always okay — don\'t rely only on status codes; validate unauthorized calls return proper errors.',
  'A flaky test is a failing test waiting to happen — fix or quarantine it; never normalize reruns without investigation.',
  'Test what matters most first — risk-based prioritization beats running everything with equal urgency every time.',
]

function $(sel, root = document) {
  return root.querySelector(sel)
}

function escapeHtml(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function renderPanel(phaseId) {
  const phase = PHASES[phaseId]
  const panel = $('#roadmap-panel')
  if (!phase || !panel) return

  const topicsHtml = phase.topics.map((t) => `
    <div class="roadmap-topic" data-testid="roadmap-topic-${escapeHtml(t.name).replace(/\s+/g, '-').toLowerCase()}">
      <strong>${escapeHtml(t.name)}</strong>
      <span>${escapeHtml(t.meaning)}</span>
      <em>Example: ${escapeHtml(t.example)}</em>
    </div>
  `).join('')

  const resourcesHtml = phase.resources.length
    ? `<h3 class="roadmap-panel-subhead">External resources</h3>
       <div class="roadmap-resource-links" data-testid="roadmap-panel-resources">
         ${phase.resources.map((r) => `<a href="${r.href}" class="roadmap-resource-link" target="_blank" rel="noopener noreferrer">${escapeHtml(r.label)}</a>`).join('')}
       </div>`
    : ''

  const architectureHtml = phase.architecturePillars?.length
    ? `<h3 class="roadmap-panel-subhead">Related QA architecture pillars</h3>
       <p class="roadmap-panel-arch-note" data-testid="roadmap-panel-architecture">
         From the <a href="${HANDBOOK_SECTIONS.home}" target="_blank" rel="noopener noreferrer">QA Architecture Handbook</a>:
       </p>
       <div class="roadmap-arch-pills" data-testid="roadmap-panel-architecture-pills">
         ${phase.architecturePillars.map((id) => {
           const p = ARCHITECTURE_PILLARS[id]
           return p ? `<a href="#architecture" class="roadmap-arch-pill" data-arch-pillar="${id}">${escapeHtml(p.label)}</a>` : ''
         }).join('')}
       </div>`
    : ''

  panel.innerHTML = `
    <div class="roadmap-panel-inner" data-testid="roadmap-panel-content">
      <p class="roadmap-panel-eyebrow" data-testid="roadmap-panel-eyebrow">Step ${phase.step} of ${ORDER.length} · ${escapeHtml(phase.tagline)}</p>
      <h2 id="roadmap-panel-title" data-testid="roadmap-panel-title">${escapeHtml(phase.label)}</h2>
      <p class="roadmap-panel-lead" data-testid="roadmap-panel-summary">${escapeHtml(phase.summary)}</p>
      <h3 class="roadmap-panel-subhead">Focus for this stage</h3>
      <p data-testid="roadmap-panel-focus">${escapeHtml(phase.focus)}</p>
      <h3 class="roadmap-panel-subhead">Learning checklist</h3>
      <ul class="roadmap-checklist" data-testid="roadmap-panel-checklist">
        ${phase.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
      <h3 class="roadmap-panel-subhead">Key concepts</h3>
      <div class="roadmap-topics" data-testid="roadmap-panel-topics">${topicsHtml}</div>
      <h3 class="roadmap-panel-subhead">Tools to explore</h3>
      <div class="roadmap-tool-badges" data-testid="roadmap-panel-tools">
        ${phase.tools.map((tool) => `<span class="roadmap-tool-badge">${escapeHtml(tool)}</span>`).join('')}
      </div>
      <h3 class="roadmap-panel-subhead">Practice in this sandbox</h3>
      <div class="roadmap-sandbox-links" data-testid="roadmap-panel-sandbox">
        ${phase.sandbox.map((link) => `<a href="${link.href}" class="roadmap-sandbox-link">${escapeHtml(link.label)}</a>`).join('')}
      </div>
      ${resourcesHtml}
      ${architectureHtml}
    </div>
  `
  panel.setAttribute('aria-labelledby', 'roadmap-panel-title')

  panel.querySelectorAll('.roadmap-arch-pill').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault()
      const pillarId = link.dataset.archPillar
      if (pillarId) {
        setActiveArchitecturePillar(pillarId)
        document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
    })
  })
}

function renderRoadmapShPanel(sectionId) {
  const section = ROADMAP_SH_SECTIONS[sectionId]
  const panel = $('#roadmap-sh-panel')
  if (!section || !panel) return

  const groupsHtml = section.groups.map((group) => `
    <div class="roadmap-sh-group" data-testid="roadmap-sh-group-${escapeHtml(group.title).replace(/\s+/g, '-').toLowerCase()}">
      <h4 class="roadmap-sh-group-title">${escapeHtml(group.title)}</h4>
      <div class="roadmap-sh-chips">
        ${group.items.map((item) => `<span class="roadmap-sh-chip">${escapeHtml(item)}</span>`).join('')}
      </div>
    </div>
  `).join('')

  const careerLinksHtml = section.relatedPhases.map((id) => {
    const phase = PHASES[id]
    return phase ? `<a href="?phase=${id}#interactive" class="roadmap-sandbox-link">${escapeHtml(phase.label)}</a>` : ''
  }).join('')

  panel.innerHTML = `
    <div class="roadmap-panel-inner" data-testid="roadmap-sh-panel-content">
      <p class="roadmap-panel-eyebrow" data-testid="roadmap-sh-eyebrow">Step ${section.step} of ${ROADMAP_SH_ORDER.length} · ${escapeHtml(section.tagline)}</p>
      <h2 id="roadmap-sh-panel-title" data-testid="roadmap-sh-panel-title">${escapeHtml(section.label)}</h2>
      <p class="roadmap-panel-lead" data-testid="roadmap-sh-panel-summary">${escapeHtml(section.summary)}</p>
      <h3 class="roadmap-panel-subhead">Focus for this stage</h3>
      <p data-testid="roadmap-sh-panel-focus">${escapeHtml(section.focus)}</p>
      <h3 class="roadmap-panel-subhead">Learning checklist</h3>
      <ul class="roadmap-checklist" data-testid="roadmap-sh-panel-checklist">
        ${section.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
      <h3 class="roadmap-panel-subhead">Topics on roadmap.sh</h3>
      <div class="roadmap-sh-groups" data-testid="roadmap-sh-panel-groups">${groupsHtml}</div>
      <h3 class="roadmap-panel-subhead">Practice in this sandbox</h3>
      <div class="roadmap-sandbox-links" data-testid="roadmap-sh-panel-sandbox">
        ${section.sandbox.map((link) => `<a href="${link.href}" class="roadmap-sandbox-link">${escapeHtml(link.label)}</a>`).join('')}
      </div>
      <h3 class="roadmap-panel-subhead">Related career roadmap phases</h3>
      <div class="roadmap-sandbox-links" data-testid="roadmap-sh-career-phases">${careerLinksHtml}</div>
      <h3 class="roadmap-panel-subhead">Official reference</h3>
      <div class="roadmap-resource-links" data-testid="roadmap-sh-external-links">
        <a href="${section.externalHref}" class="roadmap-resource-link" target="_blank" rel="noopener noreferrer">View on roadmap.sh</a>
        <a href="${ROADMAP_SH_SOURCE}" class="roadmap-resource-link" target="_blank" rel="noopener noreferrer">Full interactive QA roadmap</a>
        <a href="${ROADMAP_SH_REPO}" class="roadmap-resource-link" target="_blank" rel="noopener noreferrer">Source on GitHub</a>
      </div>
    </div>
  `
  panel.setAttribute('aria-labelledby', 'roadmap-sh-panel-title')
}

function setActiveRoadmapShSection(sectionId, { updateUrl = true } = {}) {
  ROADMAP_SH_ORDER.forEach((id) => {
    const btn = $(`.roadmap-sh-phase[data-rsh-section="${id}"]`)
    if (!btn) return
    const active = id === sectionId
    btn.classList.toggle('is-active', active)
    btn.setAttribute('aria-current', active ? 'step' : 'false')
  })
  renderRoadmapShPanel(sectionId)

  if (!updateUrl) return
  const url = new URL(window.location.href)
  url.searchParams.set('rsh', sectionId)
  window.history.replaceState({}, '', url)
}

function renderArchitecturePanel(pillarId) {
  const pillar = ARCHITECTURE_PILLARS[pillarId]
  const panel = $('#roadmap-arch-panel')
  if (!pillar || !panel) return

  const topicsHtml = pillar.topics.map((t) => `
    <div class="roadmap-topic" data-testid="roadmap-arch-topic-${escapeHtml(t.name).replace(/\s+/g, '-').toLowerCase()}">
      <strong>${escapeHtml(t.name)}</strong>
      <span>${escapeHtml(t.meaning)}</span>
      <em>Example: ${escapeHtml(t.example)}</em>
    </div>
  `).join('')

  const careerLinksHtml = pillar.careerPhases.map((id) => {
    const phase = PHASES[id]
    return phase ? `<a href="?phase=${id}#interactive" class="roadmap-sandbox-link">${escapeHtml(phase.label)}</a>` : ''
  }).join('')

  panel.innerHTML = `
    <div class="roadmap-panel-inner" data-testid="roadmap-arch-panel-content">
      <p class="roadmap-panel-eyebrow" data-testid="roadmap-arch-eyebrow">Pillar ${pillar.step} of ${ARCH_ORDER.length} · ${escapeHtml(pillar.tagline)}</p>
      <h2 id="roadmap-arch-panel-title" data-testid="roadmap-arch-panel-title">${escapeHtml(pillar.label)}</h2>
      <p class="roadmap-panel-lead" data-testid="roadmap-arch-panel-summary">${escapeHtml(pillar.summary)}</p>
      <h3 class="roadmap-panel-subhead">Organizational focus</h3>
      <p data-testid="roadmap-arch-panel-focus">${escapeHtml(pillar.focus)}</p>
      <h3 class="roadmap-panel-subhead">Implementation checklist</h3>
      <ul class="roadmap-checklist" data-testid="roadmap-arch-panel-checklist">
        ${pillar.checklist.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
      </ul>
      <h3 class="roadmap-panel-subhead">Key concepts</h3>
      <div class="roadmap-topics" data-testid="roadmap-arch-panel-topics">${topicsHtml}</div>
      <h3 class="roadmap-panel-subhead">Practice in this sandbox</h3>
      <div class="roadmap-sandbox-links" data-testid="roadmap-arch-panel-sandbox">
        ${pillar.sandbox.map((link) => `<a href="${link.href}" class="roadmap-sandbox-link">${escapeHtml(link.label)}</a>`).join('')}
      </div>
      <h3 class="roadmap-panel-subhead">Related career roadmap phases</h3>
      <div class="roadmap-sandbox-links" data-testid="roadmap-arch-career-phases">${careerLinksHtml}</div>
      <h3 class="roadmap-panel-subhead">Handbook reference</h3>
      <div class="roadmap-resource-links" data-testid="roadmap-arch-handbook-link">
        <a href="${pillar.handbookHref}" class="roadmap-resource-link" target="_blank" rel="noopener noreferrer">Read full section on GitHub</a>
        <a href="${HANDBOOK_SECTIONS.home}" class="roadmap-resource-link" target="_blank" rel="noopener noreferrer">QA Architecture Handbook (home)</a>
      </div>
    </div>
  `
  panel.setAttribute('aria-labelledby', 'roadmap-arch-panel-title')
}

function setActiveArchitecturePillar(pillarId, { updateUrl = true } = {}) {
  ARCH_ORDER.forEach((id) => {
    const btn = $(`[data-arch-pillar="${id}"]`)
    if (!btn) return
    const active = id === pillarId
    btn.classList.toggle('is-active', active)
    btn.setAttribute('aria-current', active ? 'step' : 'false')
  })
  renderArchitecturePanel(pillarId)

  if (!updateUrl) return
  const url = new URL(window.location.href)
  url.searchParams.set('pillar', pillarId)
  window.history.replaceState({}, '', url)
}

function setActivePhase(phaseId, { updateUrl = true } = {}) {
  ORDER.forEach((id) => {
    const btn = $(`[data-phase="${id}"]`)
    if (!btn) return
    const active = id === phaseId
    btn.classList.toggle('is-active', active)
    btn.setAttribute('aria-current', active ? 'step' : 'false')
  })
  renderPanel(phaseId)

  if (!updateUrl) return
  const url = new URL(window.location.href)
  url.searchParams.set('phase', phaseId)
  window.history.replaceState({}, '', url)
}

function renderAdvices() {
  const list = $('#roadmap-advices-list')
  if (!list) return
  list.innerHTML = ADVICES.map((text, i) => `
    <li class="roadmap-advice-item" data-testid="roadmap-advice-${i + 1}">
      <span class="roadmap-advice-num">${i + 1}</span>
      <p>${escapeHtml(text)}</p>
    </li>
  `).join('')
}

function initRoadmap() {
  renderAdvices()

  const params = new URLSearchParams(window.location.search)
  const phaseParam = params.get('phase')
  const pillarParam = params.get('pillar')
  const rshParam = params.get('rsh')
  const hasPhaseParam = phaseParam != null && Boolean(PHASES[phaseParam])
  const hasPillarParam = pillarParam != null && Boolean(ARCHITECTURE_PILLARS[pillarParam])
  const hasRshParam = rshParam != null && Boolean(ROADMAP_SH_SECTIONS[rshParam])
  const initial = hasPhaseParam ? phaseParam : 'start'

  ORDER.forEach((id) => {
    const btn = $(`[data-phase="${id}"]`)
    btn?.addEventListener('click', () => setActivePhase(id))
    btn?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setActivePhase(id)
      }
    })
  })

  ARCH_ORDER.forEach((id) => {
    const btn = $(`.roadmap-arch-phase[data-arch-pillar="${id}"]`)
    btn?.addEventListener('click', () => setActiveArchitecturePillar(id))
    btn?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setActiveArchitecturePillar(id)
      }
    })
  })

  ROADMAP_SH_ORDER.forEach((id) => {
    const btn = $(`.roadmap-sh-phase[data-rsh-section="${id}"]`)
    btn?.addEventListener('click', () => setActiveRoadmapShSection(id))
    btn?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setActiveRoadmapShSection(id)
      }
    })
  })

  $('#roadmap-reset')?.addEventListener('click', () => setActivePhase('start'))
  $('#roadmap-arch-reset')?.addEventListener('click', () => setActiveArchitecturePillar('culture'))
  $('#roadmap-sh-reset')?.addEventListener('click', () => setActiveRoadmapShSection('qa-basics'))

  setActivePhase(initial, { updateUrl: hasPhaseParam })
  setActiveArchitecturePillar(hasPillarParam ? pillarParam : 'culture', { updateUrl: hasPillarParam })
  setActiveRoadmapShSection(hasRshParam ? rshParam : 'qa-basics', { updateUrl: hasRshParam })

  if (hasPhaseParam) {
    requestAnimationFrame(() => {
      document.getElementById('interactive')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  } else if (hasPillarParam) {
    requestAnimationFrame(() => {
      document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  } else if (hasRshParam) {
    requestAnimationFrame(() => {
      document.getElementById('roadmap-sh')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
}

document.addEventListener('DOMContentLoaded', initRoadmap)
