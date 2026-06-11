/** Template-driven question generation for interviews bulk bank */

function q(category, difficulty, question, answer, bullets, tip) {
  return { category, difficulty, question, answer, bullets, tip }
}

const CYPRESS_TOPICS = [
  ['cy.intercept()', 'mid', 'Intercepta network requests — stub, spy, wait. cy.intercept("GET", "/api/users").as("users") + cy.wait("@users").', ['Substituir response com fixture', 'Validar request body/headers', 'Alias para wait determinístico'], 'Core skill Cypress — pratique /cypress/.'],
  ['cy.session()', 'mid', 'Cache login state entre testes — acelera suite evitando login repetido. cy.session("user", () => { cy.login() }).', ['Restore cookies/localStorage', 'Validate session still valid', 'Cypress 12+ feature'], 'Reduz runtime de suite E2E significativamente.'],
  ['Custom commands', 'mid', 'Cypress.Commands.add() encapsula ações reutilizáveis — cy.login(), cy.dataCy(). Mantém specs limpos.', ['TypeScript augmentation para autocomplete', 'Evitar commands genéricos demais', 'Documentar em support/commands.js'], 'DRY em Cypress via custom commands.'],
  ['cy.fixture()', 'junior', 'Carrega JSON estático de cypress/fixtures — dados de teste versionados. cy.fixture("users").then(...).', ['Não commitar PII', 'Dynamic data via API preferível para E2E', 'Combine com intercept'], 'Fixtures para dados estáveis; API para dinâmico.'],
  ['Test isolation', 'senior', 'Cada test deve ser independente — reset state via API, cy.session clear, ou fresh DB seed. Evita order dependency.', ['beforeEach cleanup', 'Database reset strategies', 'Parallel run requires isolation'], 'Isolation failure = flaky when parallelized.'],
  ['Component Testing', 'mid', 'Cypress CT monta componente React/Vue isolado — cy.mount(<Button />). Rápido, real browser.', ['Providers wrapper necessário', 'Compare vs unit (Jest) vs E2E', 'Storybook integration'], 'Meio da pirâmide para design systems.'],
  ['cy.origin()', 'senior', 'Cross-origin testing no Cypress — múltiplos domínios em um test. cy.origin("https://other.com", () => {...}).', ['Limitações de segurança browser', 'Prefer same-origin quando possível', 'Playwright melhor multi-origin'], 'Cypress limitation conhecida — cite workaround.'],
  ['Grep plugin', 'mid', 'Filtra testes por tag @smoke — cypress run --env grepTags=smoke. Integra CI com subsets.', ['grepTags vs grep', 'Invert grep para exclude', 'Document tags in README'], 'Essencial para pipeline staging.'],
  ['cy.task()', 'mid', 'Executa Node code from test — DB seed, file ops, email check. cy.task("db:seed", data).', ['Registered in setupNodeEvents', 'Security: validate task inputs', 'Alternative to cy.exec'], 'Bridge browser ↔ Node no Cypress.'],
  ['Screenshot e video', 'junior', 'Cypress grava video on failure, screenshot on demand cy.screenshot(). CI artifacts para debug.', ['screenshotOnRunFailure config', 'Full page vs viewport', 'Artifact retention policy'], 'Evidência em CI é non-negotiable.'],
]

const PLAYWRIGHT_TOPICS = [
  ['Auto-wait', 'junior', 'Playwright espera automaticamente actionability — visible, stable, enabled. Reduz flaky vs Selenium raw.', ['Locator actions retry until timeout', 'Prefer locators over selectors', 'web-first assertions'], 'Explique por que Playwright é menos flaky.'],
  ['Trace viewer', 'mid', 'playwright show-trace trace.zip — timeline, snapshots, network, console. Debug CI failures.', ['trace: on-first-retry config', 'Share trace in PR comment', 'Better than video alone'], 'Trace é killer feature Playwright.'],
  ['Fixtures', 'mid', 'test.extend() cria fixtures custom — page com login, API context. Composable e typed.', ['Worker-scoped vs test-scoped', 'Auto cleanup', 'Pratique /playwright/'], 'Playwright fixtures > beforeEach chains.'],
  ['API testing', 'mid', 'request fixture para API calls sem browser — apiRequestContext.get/post. Same config baseURL.', ['Setup auth once in fixture', 'Validate schema com expect', 'Combine API setup + UI assert'], 'API + UI no mesmo framework.'],
  ['Multi-browser projects', 'mid', 'playwright.config projects: chromium, firefox, webkit. CI matrix nativo.', ['Mobile emulation projects', 'Shared tests across browsers', 'Browser-specific skip if needed'], 'Cross-browser sem custo extra SaaS.'],
  ['Codegen', 'junior', 'npx playwright codegen gera código gravando ações — starting point, não suite final.', ['Edit generated code', 'Add assertions manually', 'Teach locators best practices'], 'Codegen acelera onboarding, não substitui design.'],
  ['Visual comparisons', 'mid', 'expect(page).toHaveScreenshot() — snapshot testing built-in. Update com --update-snapshots.', ['Mask dynamic regions', 'Platform font differences', 'Docker para consistent snapshots'], 'Pratique /visual/ concepts.'],
  ['Parallel workers', 'mid', 'workers: N in config — parallel local e CI. fullyParallel: true por file.', ['Shard para CI distribuído', 'Data isolation per worker', 'workerIndex for unique data'], 'Playwright parallel é first-class.'],
  ['Locators', 'mid', 'getByRole, getByTestId, getByLabel — resilient locators. page.getByRole("button", { name: "Submit" }).', ['User-facing attributes', 'Avoid CSS/XPath brittle', 'Strict mode catches ambiguity'], 'Alinha com Testing Library philosophy.'],
  ['Network mocking', 'mid', 'page.route() intercept — fulfill, abort, continue. Mock API in E2E.', ['HAR recording replay', 'HMock partial APIs', 'Validate request in route handler'], 'Similar cy.intercept — conheça ambos.'],
]

const PYTEST_TOPICS = [
  ['Fixtures', 'mid', 'pytest fixtures via @pytest.fixture — setup/teardown com yield. conftest.py shared.', ['Scope: function, class, module, session', 'Fixture dependency injection', 'Pratique /pytest/'], 'pytest fixtures são elegantes.'],
  ['Parametrize', 'mid', '@pytest.mark.parametrize("input,expected", [(1,2),(2,4)]) — data-driven nativo.', ['Readable IDs com ids=', 'Combine com fixtures', 'CSV/external data source'], 'Parametrize reduz duplication massivamente.'],
  ['Markers', 'mid', '@pytest.mark.smoke — filtrar pytest -m smoke. Register markers in pytest.ini.', ['skip, xfail, slow markers', 'CI runs different markers per stage', 'Custom markers documented'], 'Same concept as Cypress grep.'],
  ['conftest.py', 'mid', 'Shared fixtures e hooks across test package — hierarchy por diretório.', ['autouse fixtures cautiously', 'pytest_plugins for modular conftest', 'Root conftest for global setup'], 'Organização pytest idiomática.'],
  ['Mocking', 'mid', 'unittest.mock, pytest-mock mocker fixture — patch dependencies in unit tests.', ['patch at correct import path', 'Mock vs MagicMock', 'Verify call count'], 'QA técnico em Python precisa mock.'],
  ['Allure reports', 'mid', 'allure-pytest gera reports HTML ricos — steps, attachments, history.', ['Integrate CI artifact', 'Screenshot attach on failure', 'Trend analysis'], 'Reporting impresses stakeholders.'],
  ['pytest-xdist', 'mid', 'pytest -n auto paralleliza across cores. Requires test isolation.', ['Load scope balancing', 'Combine with markers', 'CI cost vs speed tradeoff'], 'Parallel pytest para API suites.'],
  ['API testing requests', 'junior', 'requests library + pytest — assert status, json, schema. Fast API regression.', ['Session for auth reuse', 'pytest-httpserver for local mock', 'Pratique /api/'], 'Python API stack comum em backend teams.'],
]

const HTTP_STATUS = [
  [400, 'Bad Request — payload malformado. Teste campos inválidos, JSON syntax error, tipo errado.', 'junior'],
  [401, 'Unauthorized — auth ausente ou inválida. Teste sem token, token expirado, token malformado.', 'junior'],
  [403, 'Forbidden — autenticado mas sem permissão. Teste role insuficiente, resource ownership.', 'mid'],
  [404, 'Not Found — recurso inexistente. Teste ID inválido, endpoint wrong, soft-deleted resource.', 'junior'],
  [409, 'Conflict — estado conflitante. Teste duplicate create, version mismatch, concurrent edit.', 'mid'],
  [422, 'Unprocessable Entity — validação semântica falhou. Teste business rule violations.', 'mid'],
  [429, 'Too Many Requests — rate limit. Teste burst requests, Retry-After header.', 'mid'],
  [500, 'Internal Server Error — bug server. Teste error handling graceful, no stack trace leak.', 'mid'],
  [502, 'Bad Gateway — upstream down. Teste fallback, circuit breaker, user message.', 'senior'],
  [503, 'Service Unavailable — maintenance/overload. Teste retry, health check, queue.', 'senior'],
]

const OWASP_WEB = [
  ['A01 Broken Access Control', 'mid', 'Testar horizontal/vertical privilege escalation, IDOR, forced browsing, metadata manipulation.', ['User A access User B data', 'Admin endpoints sem admin role', 'Sandbox /security/']],
  ['A02 Cryptographic Failures', 'mid', 'Dados sensíveis sem encryption, weak algorithms, secrets in code, HTTP instead HTTPS.', ['Password não hashed', 'TLS version check', 'Secrets in git history']],
  ['A03 Injection', 'mid', 'SQL, NoSQL, OS, LDAP injection em todos inputs — expect sanitize or parameterized queries.', ['SQL injection payloads', 'Command injection upload filename', 'ORM não elimina all injection']],
  ['A04 Insecure Design', 'senior', 'Flaws arquiteturais — threat modeling ausente, missing rate limit, business logic flaws.', ['Threat modeling participation', 'Abuse case testing', 'Design review QA input']],
  ['A05 Security Misconfiguration', 'mid', 'Default credentials, verbose errors, unnecessary features enabled, missing security headers.', ['securityheaders.com check', 'Default admin/password', 'Debug mode in staging']],
  ['A06 Vulnerable Components', 'mid', 'Dependencies desatualizadas — Dependabot, Snyk no CI. Validate upgrade não quebra.', ['SBOM awareness', 'CVE monitoring', 'License compliance']],
  ['A07 Auth Failures', 'mid', 'Weak passwords, no MFA, session fixation, credential stuffing protection.', ['Brute force lockout', 'MFA bypass attempts', 'Pratique /mfa/']],
  ['A08 Data Integrity Failures', 'mid', 'Unsigned updates, CI/CD pipeline insecure, deserialization attacks.', ['Verify package signatures', 'Supply chain attacks awareness', 'Lock file integrity']],
  ['A09 Logging Failures', 'mid', 'Insufficient logging of auth events, no alerting on anomalies, logs com PII excess.', ['Audit trail for admin actions', 'Log injection test', 'SIEM integration basics']],
  ['A10 SSRF', 'senior', 'Server-Side Request Forgery — URL input triggers internal requests. Test internal IP, metadata endpoints.', ['Block internal ranges', 'Allowlist outbound URLs', 'Cloud metadata 169.254.169.254']],
]

const BEHAVIORAL_SCENARIOS = [
  ['missed bug in production', 'mid', 'STAR: bug escapou — analise gap, proponha teste/monitoramento, implemente, share learnings. Sem culpar.', ['Root cause sistêmico', 'Action items concretos', 'Follow-up metrics']],
  ['tight deadline', 'mid', 'STAR: release impossível testar tudo — risk matrix, smoke mínimo, document risks, post-release plan.', ['Comunicação proativa', 'Stakeholder alignment', 'Never silent skip']],
  ['learned new tool quickly', 'junior', 'STAR: prazo para Playwright/Cypress — curso, sandbox POC, pair, deliver em 2 semanas.', ['Structured learning', 'Show output not just course', 'Helped team after']],
  ['improved process', 'senior', 'STAR: flakiness 15% → 2% — quarantine policy, root cause sprints, metrics dashboard.', ['Before/after numbers', 'Team adoption', 'Sustainable not hero fix']],
  ['difficult stakeholder', 'mid', 'STAR: PO não priorizava bugs — dados de user impact, customer quotes, proposed triage process.', ['Empathy + data', 'Win-win framing', 'Long-term relationship']],
  ['automated manual work', 'mid', 'STAR: 4h manual regression → 15min automated — ROI calculation, maintenance plan, team training.', ['Quantify time saved', 'Not just "I automated"', 'Handled maintenance']],
  ['onboarding junior', 'senior', 'STAR: mentee ramp em 3 weeks — pairing plan, safe tasks, feedback loops, celebration wins.', ['Structured onboarding doc', 'Psychological safety', 'Measurable progress']],
  ['production incident', 'senior', 'STAR: outage during your watch — triage, comms, repro in staging, verify fix, post-mortem.', ['Calm under pressure', 'Blameless post-mortem', 'Added regression test']],
  ['said no to release', 'senior', 'STAR: recommended no-go — evidence, risks, alternatives offered, respected final decision.', ['Courage + data', 'Not blocker mentality', 'Documented recommendation']],
  ['cross-team collaboration', 'mid', 'STAR: QA + DevOps + Dev reduced pipeline 60min — joint workshop, shared ownership, incremental wins.', ['Breaking silos', 'Specific contributions', 'Sustainable improvement']],
  ['received critical feedback', 'junior', 'STAR: code review harsh on tests — listened, improved, asked for examples, became better writer.', ['Growth mindset', 'No defensiveness', 'Concrete improvement']],
  ['handled ambiguity', 'mid', 'STAR: vague requirements — asked questions, created assumptions doc, validated with PO, delivered.', ['Proactive clarification', 'Document assumptions', 'Minimize rework']],
  ['biggest failure', 'mid', 'STAR: real failure + learning — missed regression area, shipped bug, fixed process after.', ['Honesty valued', 'Learning emphasis', 'No fake "perfectionist" answer']],
  ['why this company', 'junior', 'Pesquise produto, cultura, tech stack — conecte sua experiência e crescimento desejado. Específico, não genérico.', ['Mention product you used', 'Engineering blog read', 'Referral if applicable']],
  ['salary expectations', 'mid', 'Pesquise mercado (Glassdoor, community). Faixa baseada em pesquisa. Flexibilidade se fit cultural forte.', ['Range not single number', 'Total comp: bonus, equity', 'Deflect early if needed']],
]

const AGILE_SCENARIOS = [
  ['Sprint planning QA role', 'junior', 'Estimar test effort, identificar dependencies, clarificar acceptance criteria, flag risks before commit.', ['Capacity for testing realistic', 'Include automation debt', 'Ask about test data needs']],
  ['Daily standup QA update', 'junior', 'Yesterday/today/blockers — foco em progresso e impedimentos, não lista de test cases.', ['Blockers: env down, spec unclear', 'Offer help to devs', 'Keep concise']],
  ['Refinement red flags', 'mid', 'Stories too big, missing AC, no mockups, unclear dependencies, no NFRs — QA raises constructively.', ['Suggest splitting story', 'Propose example scenarios', 'INVEST checklist']],
  ['Spike outcome', 'mid', 'Time-boxed investigation produces decision doc — tool choice, approach, estimate for implementation story.', ['Clear recommendation', 'Alternatives considered', 'PO accepts/rejects explicitly']],
  ['Technical debt in sprint', 'senior', 'Negotiate capacity % for test debt — flaky fixes, framework upgrade, doc. Show ROI data.', ['Debt register visible', 'Balance features vs health', 'Incremental not big bang']],
  ['PI planning (SAFe)', 'senior', 'Quarterly planning — QA input on dependencies, test env needs, regression scope across teams.', ['Cross-team integration tests', 'Innovation iteration', 'Architectural runway']],
  ['WIP limits', 'mid', 'Limitar work in progress melhora flow — QA não acumula untested stories. Pull model.', ['Stop starting, start finishing', 'Pair when WIP high', 'Kanban metrics: cycle time']],
  ['Story slicing for testability', 'mid', 'Vertical slices testáveis end-to-end vs horizontal layers — prefer vertical for faster feedback.', ['Each slice demonstrable', 'Testable increment', 'Avoid "backend only" slices']],
  ['Done vs Done-Done', 'mid', 'Done = dev complete. Done-Done = deployed, tested in staging, PO accepted. QA defines clear criteria.', ['No "almost done" accumulation', 'Explicit staging validation', 'Production deploy separate gate']],
  ['Velocity and QA', 'mid', 'Velocity mede story points done — QA não infla velocity. Quality drops if testing skipped for velocity.', ['Sustainable pace', 'Quality over speed long-term', 'Escaped defects metric counterbalance']],
]

function buildAutomationFromTemplates() {
  const out = []
  for (const [topic, diff, answer, bullets, tip] of CYPRESS_TOPICS) {
    out.push(q('automation', diff, `Como usar ${topic} no Cypress?`, answer, bullets, tip))
  }
  for (const [topic, diff, answer, bullets, tip] of PLAYWRIGHT_TOPICS) {
    out.push(q('automation', diff, `Como funciona ${topic} no Playwright?`, answer, bullets, tip))
  }
  for (const [topic, diff, answer, bullets, tip] of PYTEST_TOPICS) {
    out.push(q('automation', diff, `Explique ${topic} em pytest.`, answer, bullets, tip))
  }

  const autoExtras = [
    q('automation', 'mid', 'O que é Selenium Grid?', 'Distribui testes across nodes/browsers — Hub recebe, Node executa. Legacy mas ainda enterprise.', ['Docker Selenium Grid', 'Playwright Grid alternative', 'Maintenance overhead'], 'Mencione se usou ou migrou away.'),
    q('automation', 'mid', 'O que é REST Assured?', 'Java DSL para API testing — given().when().get().then().statusCode(200). Fluent BDD-style.', ['Pratique /restassured/', 'Schema validation built-in', 'Integrates TestNG/JUnit'], 'Comum em stacks Java enterprise.'),
    q('automation', 'mid', 'O que é Supertest?', 'Node.js HTTP assertion library — request(app).get("/").expect(200). Combinado com Jest/Mocha.', ['Test Express apps directly', 'No server start needed', 'Fast API tests'], 'Stack Node API testing padrão.'),
    q('automation', 'senior', 'O que é contract testing com Pact?', 'Consumer-driven contracts — consumer defines expected interaction, provider verifies. Pact Broker stores versions.', ['Pratique /contracts/', 'Can I deploy? check', 'Breaking change detection'], 'Microservices essential.'),
    q('automation', 'senior', 'Como testar micro-frontends?', 'Module federation, independent deploys — contract tests between shells, integration E2E critical paths, shared design system tests.', ['Cross-team ownership', 'Version compatibility matrix', 'Isolated component tests per MFE'], 'Architecture trend — awareness valued.'),
    q('automation', 'mid', 'O que é testcontainers?', 'Spin real DB/broker in Docker during tests — ephemeral, isolated. Java, Node, Python support.', ['PostgreSQL, Kafka, Redis containers', 'CI needs Docker', 'Slower than mocks, more realistic'], 'Integration tests with real deps.'),
    q('automation', 'mid', 'O que é Mailhog/Mailtrap?', 'Fake SMTP para capturar emails em test — validate reset password, notifications sem enviar real.', ['API to fetch messages', 'HTML content validation', 'Parallel test isolation'], 'Email testing essential pattern.'),
    q('automation', 'senior', 'Como implementar reporting customizado?', 'Allure, ReportPortal, Mochawesome — aggregate results, trends, flaky detection, integrations Slack/Jira.', ['Historical trends', 'Flaky auto-detection', 'Stakeholder-friendly dashboard'], 'Reporting sells quality to management.'),
    q('automation', 'mid', 'O que é clock mocking?', 'Fake timers em tests — jest.useFakeTimers(), cy.clock() — testar debounce, setTimeout, expiração sem wait real.', ['Advance time programmatically', 'Restore real timers after', 'Flaky without clock control'], 'Timing tests need clock control.'),
    q('automation', 'mid', 'Como testar file download em automação?', 'Playwright download event, Cypress cy.readFile from downloads folder. Validate content, filename, MIME.', ['Temp directory cleanup', 'Headless download support', 'Large file timeout'], 'Pratique /files/ portal.'),
    q('automation', 'senior', 'O que é property-based testing?', 'Framework gera inputs randomizados — Hypothesis (Python), fast-check (JS). Encontra edge cases não imaginados.', ['Shrinking to minimal failing case', 'Complement example-based tests', 'Higher setup cost'], 'Advanced technique — impresses senior interviewers.'),
    q('automation', 'mid', 'Como lidar com CAPTCHA em automação?', 'Disable in test env, test bypass key, mock CAPTCHA service, or use approved test endpoint. Never automate prod CAPTCHA.', ['Coordinate with dev team', 'Never use CAPTCHA farms', 'Test CAPTCHA flow manually once'], 'Ethical and practical answer expected.'),
    q('automation', 'mid', 'O que é accessibility testing automation?', 'axe-core integrado — cy.checkA11y(), @axe-core/playwright. Detecta ~30-50% violations automatically.', ['WCAG rules configurable', 'Manual still required', 'Pratique /a11y/'], 'a11y automation is baseline not complete.'),
    q('automation', 'senior', 'Como estruturar monorepo test suites?', 'Nx affected, Turborepo pipeline — run only changed packages tests. Shared config, per-package overrides.', ['Root jest.config vs project', 'Shared fixtures package', 'CI optimization critical'], 'Monorepo testing is architecture topic.'),
    q('automation', 'mid', 'O que é snapshot testing (non-visual)?', 'Jest snapshots para JSON/output structure — detect unintended changes. Review snapshot updates carefully.', ['Avoid snapshot everything', 'Meaningful snapshots only', 'Combine with semantic asserts'], 'Different from visual screenshot testing.'),
  ]
  return out.concat(autoExtras)
}

function buildApiFromTemplates() {
  const out = []
  for (const [code, desc, diff] of HTTP_STATUS) {
    out.push(q('api', diff, `Como testar resposta HTTP ${code}?`, desc, [`Payload triggering ${code}`, 'Response body structure', 'Headers and error format'], `Negative testing essencial — status ${code} deve ser explícito.`))
  }
  const apiExtras = [
    q('api', 'mid', 'Como testar versionamento de API?', 'URL path (/v1/), header (Accept-Version), query param — validate backward compatibility, deprecation headers, sunset dates.', ['v1 clients still work when v2 ships', 'Breaking change = major version', 'Contract tests per version']),
    q('api', 'mid', 'O que é HATEOAS?', 'Hypermedia links in response guide client — test links present, correct rel types, navigable API without hardcoded URLs.', ['Self-discoverable API', 'Link relation validation', 'Less common in modern REST']),
    q('api', 'mid', 'Como testar webhooks?', 'Receive endpoint in test, trigger event, validate payload signature, retry on failure, idempotency, ordering.', ['ngrok/localtunnel for local dev', 'Webhook secret validation', 'Timeout and retry behavior']),
    q('api', 'senior', 'Como testar API composition/BFF?', 'Backend-for-Frontend aggregates multiple services — test partial failure, timeout cascade, response aggregation correctness.', ['Circuit breaker per downstream', 'Fallback values', 'Latency budget']),
    q('api', 'mid', 'O que é OpenAPI/Swagger em QA?', 'Spec defines API contract — generate tests, mock servers, validate responses against spec automatically.', ['Practise /api/ docs', 'Spec drift detection in CI', 'Mock from OpenAPI']),
    q('api', 'mid', 'Como testar batch/bulk endpoints?', 'Partial success responses, transaction rollback, size limits, duplicate handling, progress tracking.', ['202 Accepted async batch', 'Individual item errors in array', 'Timeout on large batch']),
    q('api', 'senior', 'Como testar API backward compatibility?', 'Consumer contract tests, schema evolution rules, additive changes only in minor version, regression suite per version.', ['Breaking: remove field, change type', 'Non-breaking: add optional field', 'Deprecation period enforced']),
    q('api', 'mid', 'Como testar CORS?', 'Preflight OPTIONS, allowed origins, credentials, blocked cross-origin requests from untrusted domains.', ['Access-Control-Allow-Origin', 'Wildcard vs specific origin', 'Browser enforces — Postman bypasses']),
    q('api', 'mid', 'Como testar content negotiation?', 'Accept header application/json vs xml, Accept-Language, 406 Not Acceptable for unsupported types.', ['Default content type', 'Charset UTF-8', 'Error format matches Accept']),
    q('api', 'junior', 'O que é Postman pre-request script?', 'JavaScript runs before request — set dynamic token, timestamp, signature. Enables automated auth flows.', ['pm.environment.set()', 'Chain requests in collection', ' Newman runs scripts in CI']),
    q('api', 'senior', 'Como testar saga/distributed transactions?', 'Multi-step distributed flow — compensate on failure, eventual consistency, outbox pattern validation.', ['Sandbox /kafka/ events', 'Choreography vs orchestration', 'Failure injection per step']),
    q('api', 'mid', 'Como testar API pagination cursor-based?', 'Cursor token in response, next page with cursor, expired cursor, empty next cursor at end.', ['Stable sort required', 'Cursor tampering rejected', 'Performance vs offset pagination']),
    q('api', 'mid', 'Como validar API response time SLA?', 'Assert response.time < threshold in Postman/K6 — p95 budget per endpoint, fail CI on regression.', ['Warm up before measure', 'Isolate network variance', 'Pratique /perf/']),
    q('api', 'mid', 'O que é fuzz testing em APIs?', 'Random/malformed inputs busca crashes — AFL, RESTler, Schemathesis. Security + robustness.', ['Only in authorized env', 'Seed corpus from valid requests', 'Finds parser edge cases']),
    q('api', 'junior', 'Como testar health check endpoints?', '/health, /ready, /live — 200 when healthy, 503 when degraded. K8s probes depend on these.', ['Liveness vs readiness difference', 'Dependency check included or separate', 'No auth on health typically']),
  ]
  return out.concat(apiExtras)
}

function buildSecurityFromTemplates() {
  const out = []
  for (const [item, diff, desc, bullets] of OWASP_WEB) {
    out.push(q('security', diff, `Como QA testa ${item}?`, desc, bullets, 'OWASP awareness — pratique /security/playground.html.'))
  }
  const secExtras = [
    q('security', 'mid', 'O que é OWASP API Security Top 10?', 'Riscos específicos APIs — BOLA, broken auth, excessive data exposure, rate limiting, etc.', ['API1: BOLA/IDOR', 'API2: Broken authentication', 'Diferente de web Top 10']),
    q('security', 'mid', 'Como testar JWT tokens?', 'Expired, tampered signature, alg:none, weak secret, missing claims, refresh token rotation.', ['Decode but verify signature', 'Clock skew tolerance', 'Pratique /oauth/']),
    q('security', 'senior', 'O que é penetration testing vs QA security testing?', 'Pentest: especialista simula atacante, report formal. QA: negative tests, SAST/DAST integration, known vulnerability checks.', ['QA não substitui pentest', 'Complement layers', 'Report findings responsibly']),
    q('security', 'mid', 'Como testar password policies?', 'Min length, complexity, common password block, breach database check, hash never returned in API.', ['Account lockout policy', 'Password reset flow secure', 'No password in logs']),
    q('security', 'mid', 'O que é security regression?', 'Re-test vulns after fix — CVE patched, auth bypass closed, new code didn\'t reintroduce old flaw.', ['Automated DAST in CI', 'Manual spot check critical flows', 'Regression on every release']),
    q('security', 'senior', 'Como participar de bug bounty como QA interno?', 'Some companies run internal programs — responsible disclosure, reproduce reports, verify fixes, add regression tests.', ['Never test prod without authorization', 'Triage external reports', 'Convert findings to tests']),
    q('security', 'mid', 'Como testar file upload security?', 'Executable upload blocked, path traversal filename, MIME sniffing, size limit, virus scan integration.', ['../../../etc/passwd filename', 'Double extension file.pdf.exe', 'Sandbox /files/']),
    q('security', 'mid', 'O que é security headers testing?', 'CSP, HSTS, X-Frame-Options, X-Content-Type-Options — automated scan in CI, manual verify critical pages.', ['Missing headers report', 'Overly permissive CSP', 'Quick CI win']),
    q('security', 'junior', 'Como reportar vulnerability responsavelmente?', 'Private disclosure to security team, no public exploit, provide repro steps, allow fix timeline before disclosure.', ['Security@company email', 'Bug bounty platform if exists', 'Never access others data']),
    q('security', 'mid', 'Como testar API key security?', 'Key in header not URL, rotation supported, scope limitation, revoke on compromise, no key in client-side code.', ['Rate limit per key', 'Audit key usage logs', 'Separate keys per environment']),
  ]
  return out.concat(secExtras)
}

function buildCicdFromTemplates() {
  return [
    q('cicd', 'junior', 'O que é GitHub Actions?', 'CI/CD nativo GitHub — workflows YAML triggered on push/PR. Jobs, steps, actions marketplace.', ['workflow in .github/workflows/', 'Secrets in repo settings', 'Templates em /cicd/']),
    q('cicd', 'junior', 'O que é Jenkins?', 'CI server self-hosted — pipelines Groovy/Jenkinsfile. Legacy enterprise, highly customizable, maintenance heavy.', ['Plugins ecosystem', 'Agent nodes for parallel', 'Migration to cloud CI trend']),
    q('cicd', 'mid', 'O que é GitLab CI?', 'Integrated CI/CD in GitLab — .gitlab-ci.yml, stages, runners, container registry built-in.', ['Include templates', 'Merge request pipelines', 'Review apps for preview env']),
    q('cicd', 'mid', 'O que é Docker em CI?', 'Containerized build/test — reproducible env, services (DB, Redis) as sidecar containers.', ['Pratique /docker/', 'Layer cache for speed', 'Testcontainers alternative']),
    q('cicd', 'mid', 'O que é pipeline as code?', 'CI config versioned in repo — reviewable, auditable, reproducible. YAML/Groovy alongside application code.', ['PR changes to pipeline reviewed', 'Same branching strategy', 'Rollback pipeline versions']),
    q('cicd', 'mid', 'Como cache dependencies no CI?', 'actions/cache, npm ci with cache key on lockfile — reduces install from minutes to seconds.', ['Cache invalidation on lock change', 'Don\'t cache node_modules blindly', 'Measure cache hit rate']),
    q('cicd', 'senior', 'O que é deployment pipeline vs build pipeline?', 'Build: compile, test, artifact. Deploy: promote artifact through envs staging→prod with gates.', ['Same artifact all envs', 'Config per environment', 'Immutable infrastructure']),
    q('cicd', 'senior', 'Como implementar preview environments?', 'PR triggers ephemeral env — test feature branch in isolation. Heroku review apps, Vercel previews, K8s namespaces.', ['Auto-delete after merge', 'Seed data for preview', 'E2E against preview URL']),
    q('cicd', 'mid', 'O que é semantic release?', 'Automated versioning from commit messages — feat: minor, fix: patch, BREAKING: major. Changelog auto-generated.', ['Conventional commits required', 'QA validates release notes', 'Tags trigger deploy']),
    q('cicd', 'mid', 'Como rodar tests em container CI?', 'Official Cypress/Playwright Docker images — include browsers pre-installed. Consistent with local Docker.', ['Shared memory for Chrome', 'Video artifacts from container', 'Non-root user security']),
    q('cicd', 'senior', 'O que é trunk-based development para QA?', 'Short-lived branches, feature flags, continuous integration on main — QA tests on main frequently, not long branches.', ['Feature flags decouple deploy/release', 'Daily merges reduce merge hell', 'Toggles tested on/off']),
    q('cicd', 'mid', 'Como notificar falhas de CI?', 'Slack/Teams webhook on failure — include test report link, branch, author. Fix or quarantine quickly.', ['Notify on main failures only option', 'Flaky alert separate channel', 'On-call rotation for CI infra']),
    q('cicd', 'mid', 'O que é build artifact immutability?', 'Once built, artifact never rebuilt for prod — same binary through staging and prod. Config externalized.', ['Hash/tag traceability', 'Reproducible builds', 'QA signs same artifact tested']),
    q('cicd', 'senior', 'Como medir DORA metrics?', 'Deployment frequency, lead time, change failure rate, MTTR — QA impacts change failure rate and MTTR via test quality.', ['Four keys book reference', 'Improve tests → lower CFR', 'Dashboard for leadership']),
    q('cicd', 'mid', 'O que é scheduled pipeline (nightly)?', 'Cron trigger full regression, perf tests, security scans — catches issues missed in PR smoke.', ['Off-hours for long suites', 'Alert on failure morning', 'Trend flaky over time']),
  ]
}

function buildPerformanceFromTemplates() {
  return [
    q('performance', 'junior', 'O que é k6?', 'Load testing tool moderno — JavaScript scripts, CLI, Grafana integration. Open source core.', ['Thresholds in script', 'Pratique /perf/', 'Cloud k6 for distributed load']),
    q('performance', 'junior', 'O que é JMeter?', 'Apache JMeter — GUI e CLI load testing. Mature, XML plans, plugins. Enterprise legacy comum.', ['Thread groups', 'Listeners for reports', 'Distributed JMeter for scale']),
    q('performance', 'mid', 'O que é Gatling?', 'Scala DSL load testing — high performance, HTML reports elegantes. Popular em JVM shops.', ['Simulation scenarios', 'Injection profile ramp', 'Open source + enterprise']),
    q('performance', 'mid', 'Como definir workload model?', 'Baseado em analytics prod — % users per scenario, think time, ramp pattern. Realistic > arbitrary.', ['Google Analytics → scenario mix', 'Seasonal adjustment', 'Document assumptions']),
    q('performance', 'mid', 'O que é think time?', 'Pausa simulada entre ações do usuário — realista vs stress (zero think time). Configurável em k6/JMeter.', ['1-5s typical web think time', 'Zero think = stress not load', 'Variable random think time']),
    q('performance', 'senior', 'Como correlacionar APM com load test?', 'Datadog/New Relic traces during test — identify slow spans, DB queries, external calls under load.', ['Compare baseline vs under load', 'Saturated resource identification', 'Share report with devs']),
    q('performance', 'mid', 'O que é performance budget?', 'Limits on metrics — LCP < 2.5s, bundle < 200KB, API p95 < 200ms. CI fails on budget breach.', ['Lighthouse CI enforcement', 'Webpack bundle analyzer', 'Negotiate budget with product']),
    q('performance', 'mid', 'Frontend vs backend bottleneck?', 'Frontend: bundle, render, CWV. Backend: DB, cache, CPU. Profile right layer before optimizing.', ['Network tab vs APM', 'Don\'t scale servers for frontend issue', 'Full stack ownership QA']),
    q('performance', 'senior', 'Como testar auto-scaling?', 'Load increase triggers scale out — validate new instances join, latency stable, scale down after load drops.', ['K8s HPA metrics', 'Cooldown period', 'Cost implications']),
    q('performance', 'mid', 'O que é percentile latency (p95, p99)?', 'p95 = 95% requests faster than value. Average hides outliers — p99 critical for SLAs.', ['SLO often on p99 not mean', 'Tail latency matters UX', 'Compare percentiles not just avg']),
    q('performance', 'mid', 'Como evitar load test afetar outros ambientes?', 'Dedicated perf environment, network isolation, notify team, schedule off-hours, rate limit if shared infra.', ['Never default prod without approval', 'Cleanup test data after', 'Monitoring during test']),
    q('performance', 'senior', 'O que é chaos load testing?', 'Combine load with failure injection — kill pod under load, network partition. Validates resilience under stress.', ['Netflix chaos engineering', 'Game days', 'Controlled blast radius']),
  ]
}

function buildAgileFromTemplates() {
  const out = []
  for (const [topic, diff, answer, bullets] of AGILE_SCENARIOS) {
    out.push(q('agile', diff, `Qual o papel do QA em ${topic}?`, answer, bullets, 'Process awareness — adapte ao framework do time.'))
  }
  const agileExtras = [
    q('agile', 'mid', 'O que é Scrumban?', 'Híbrido Scrum + Kanban — sprints opcionais, WIP limits, continuous flow. QA adapts testing to flow.', ['Pull-based work', 'Less ceremony than pure Scrum', 'Good for support-heavy teams']),
    q('agile', 'senior', 'Como escalar QA em SAFe?', 'System team QA, ART sync, integration test coordination, shared automation platform, compliance alignment across trains.', ['System demo participation', 'Non-functional requirements across teams', 'Shared test env governance']),
    q('agile', 'mid', 'O que é acceptance test-driven development (ATDD)?', 'Acceptance tests written before implementation — PO/QA/Dev collaborate on examples, automate as specification.', ['Similar to BDD', 'Tests drive development', 'Living acceptance criteria']),
    q('agile', 'mid', 'Como QA lida com mid-sprint scope change?', 'Assess impact, renegotiate scope or extend, communicate test coverage gap, PO decides trade-off explicitly.', ['Don\'t absorb silently', 'Update test plan/charter', 'Retro: why mid-sprint change?']),
    q('agile', 'junior', 'O que é increment no Scrum?', 'Potentially shippable product increment each sprint — QA ensures increment meets DoD, not partial untested work.', ['Every sprint produces value', 'Integration continuous', 'No "testing sprint"']),
  ]
  return out.concat(agileExtras)
}

function buildBehavioralFromTemplates() {
  const out = []
  for (const [scenario, diff, guidance, bullets] of BEHAVIORAL_SCENARIOS) {
    out.push(q('behavioral', diff, `Conte sobre uma situação: ${scenario.replace(/_/g, ' ')}.`, `Use STAR. ${guidance}`, bullets, 'Prepare 2-3 histórias reais antes da entrevista.'))
  }
  const behExtras = [
    q('behavioral', 'mid', 'Como você dá feedback construtivo a um dev?', 'Específico, factual, privado, focado em impacto no produto — não pessoa. Sugira alternativa. Exemplo concreto.', ['SBI model: Situation-Behavior-Impact', 'Timely not weeks later', 'Offer to pair on test']),
    q('behavioral', 'senior', 'Como você construiu buy-in para automação?', 'Start small POC, show ROI metrics, involve devs in framework, celebrate wins, incremental adoption not mandate.', ['Pilot project success', 'Training sessions', 'Executive sponsor if needed']),
    q('behavioral', 'mid', 'Descreva quando você errou e o que aprendeu.', 'Honest mistake + accountability + systemic fix. Not blame external. Show growth.', ['Specific not vague', 'Lesson applied since', 'Humility valued']),
    q('behavioral', 'junior', 'Como você organiza seu dia como QA?', 'Prioritize by risk/release, timebox exploration, automate in gaps, sync with dev on blockers, document findings promptly.', ['Balance manual/auto/meetings', 'Deep work for complex testing', 'Flexible not rigid']),
    q('behavioral', 'senior', 'Como você alinha QA strategy com business goals?', 'Understand KPIs, map tests to revenue-critical flows, report quality in business terms, quarterly strategy review with leadership.', ['Quality supports revenue/retention', 'Translate bugs to user impact', 'Proactive not reactive']),
  ]
  return out.concat(behExtras)
}

function buildMiscAutomation() {
  return [
    q('automation', 'mid', 'Como testar OAuth social login (Google/Facebook)?', 'Mock OAuth provider in test, use test accounts, validate token exchange, account linking, unlink flow.', ['Never automate personal accounts', 'State parameter CSRF', 'Pratique /oauth/']),
    q('automation', 'mid', 'Como testar MFA/2FA em automação?', 'TOTP seed in test env, bypass endpoint test-only, or mock SMS provider. Never disable MFA in prod for tests.', ['Pratique /mfa/', 'Backup codes flow', 'Remember device option']),
    q('automation', 'senior', 'Como testar distributed cache invalidation?', 'Update source, verify cache invalidated across nodes, TTL expiry, stampede protection.', ['Pratique /redis/', 'Eventual consistency window', 'Concurrent read during write']),
    q('automation', 'mid', 'Como testar GraphQL subscriptions?', 'WebSocket connection, subscribe, receive real-time updates, reconnect after drop, auth on connection.', ['Pratique /graphql/', 'Subscription vs query auth', 'Load many subscribers']),
    q('automation', 'mid', 'Como testar SSE (Server-Sent Events)?', 'EventSource connection, receive stream events, reconnect, Last-Event-ID header on resume.', ['Unidirectional server push', 'Compare WebSocket bidirectional', 'Timeout handling']),
    q('automation', 'senior', 'Como implementar soft assertions?', 'Collect multiple failures before failing test — pytest-soft-assertions, expect.soft in Playwright. Useful for long forms.', ['Don\'t overuse — hides root cause', 'Good for validation lists', 'Report all failures at end']),
    q('automation', 'mid', 'O que é test hook lifecycle?', 'beforeAll/afterAll, beforeEach/afterEach — setup/teardown at suite vs test level. Expensive setup once vs isolation per test.', ['Balance speed vs isolation', 'Leak state between tests = flaky', 'Document lifecycle in README']),
    q('automation', 'mid', 'Como testar clipboard em Playwright?', 'grantPermissions clipboard-read/write, evaluate navigator.clipboard, validate pasted content.', ['Secure context required', 'Fallback for unsupported browsers', 'User gesture sometimes required']),
    q('automation', 'senior', 'Como testar blue-green deployment?', 'Deploy green, run smoke on green, switch traffic, monitor, rollback to blue if issues. QA defines smoke criteria.', ['Both envs briefly active', 'Database migration compatibility', 'Instant rollback validation']),
    q('automation', 'mid', 'Como testar lazy loading images?', 'Scroll triggers load, placeholder shown, error state broken URL, network slow 3G simulation.', ['Native loading=lazy attribute', 'Performance: fewer initial requests', 'SEO alt text present']),
  ]
}

export function buildTemplateQuestions() {
  return [
    ...buildAutomationFromTemplates(),
    ...buildMiscAutomation(),
    ...buildApiFromTemplates(),
    ...buildSecurityFromTemplates(),
    ...buildCicdFromTemplates(),
    ...buildPerformanceFromTemplates(),
    ...buildAgileFromTemplates(),
    ...buildBehavioralFromTemplates(),
  ]
}
