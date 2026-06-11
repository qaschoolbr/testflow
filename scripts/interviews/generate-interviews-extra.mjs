import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { HAND_CRAFTED } from './interviews-hand-crafted.mjs'
import { BULK_QUESTIONS } from './interviews-bulk-data.mjs'
import { buildTemplateQuestions } from './interviews-templates.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outPath = path.join(__dirname, '../../public/interviews/js/interviews-questions-extra.js')

const TARGET_EXTRA = 466 // 500 total − 34 core questions in interviews.js
const CORE_COUNT = 34

/** Extra expansion topics to reach 500 total with unique content. */
function buildExpansionQuestions() {
  const q = (category, difficulty, question, answer, bullets, tip) =>
    ({ category, difficulty, question, answer, bullets, tip })

  const domains = [
    ['e-commerce checkout', 'manual', 'mid', 'Validar carrinho, endereço, frete, imposto, pagamento, confirmação e email — incluindo abandono e retry.', ['Pratique /shop/', 'Promo codes e limites', 'Estoque zero mid-checkout']],
    ['SaaS onboarding', 'manual', 'mid', 'Wizard signup, trial, feature discovery, upgrade prompt, downgrade — first-run experience crítica para retenção.', ['Empty state UX', 'Skip steps e resume', 'Analytics funnel alignment']],
    ['admin dashboard', 'manual', 'mid', 'CRUD entidades, bulk actions, audit log, permissions, export — área admin frequentemente menos testada.', ['Admin ≠ superuser always', 'Destructive action confirm', 'Pagination large datasets']],
    ['reporting module', 'manual', 'senior', 'Filtros data, aggregations, export PDF/CSV, timezone, empty data, performance com anos de histórico.', ['Correct totals vs sum rows', 'Drill-down navigation', 'Print layout']],
    ['notification preferences', 'manual', 'mid', 'Opt-in/out por canal (email, SMS, push), frequency, unsubscribe one-click, legal compliance.', ['Default preferences GDPR', 'Sync across devices', 'Immediate effect after save']],
  ]

  const tools = [
    ['Jira', 'agile', 'junior', 'Issue tracking — bugs, stories, epics. QA cria bugs com repro steps, links test cases, tracks sprint board.', ['Workflow states', 'Zephyr/Xray test management', 'JQL queries for dashboards']],
    ['TestRail', 'fundamentals', 'mid', 'Test case management — suites, runs, milestones, reports. Integração Jira bidirecional.', ['Traceability to requirements', 'Import/export cases', 'Metrics: pass rate per run']],
    ['BrowserStack', 'automation', 'mid', 'Cloud device/browser farm — real devices, automate via Selenium/Playwright remote. Parallel sessions.', ['Local testing tunnel', 'Cost management', 'Compare with emulators']],
    ['Postman', 'api', 'junior', 'API development/testing — collections, environments, mocks, monitors. Newman for CI.', ['Pratique /api/', 'Collection runner', 'Team workspaces']],
    ['Charles Proxy', 'manual', 'mid', 'HTTP proxy — inspect/modify traffic, throttle, SSL proxy. Debug mobile and web API calls.', ['Map local/remote', 'Breakpoints on requests', 'Export HAR for bug report']],
    ['Docker Compose', 'cicd', 'mid', 'Multi-container local env — app + DB + redis. QA reproduces prod-like stack locally.', ['Pratique /docker/', 'Health checks in compose', 'Seed scripts on startup']],
    ['Allure', 'automation', 'mid', 'Test report framework — steps, attachments, history, categories. Integrates pytest, JUnit, Cypress.', ['Trend graphs', 'Owner/category tags', 'CI artifact publish']],
    ['SonarQube', 'cicd', 'mid', 'Code quality gate — bugs, vulnerabilities, code smells, coverage. QA reviews quality gate failures.', ['Quality gate on PR', 'Security hotspots', 'Not substitute for functional tests']],
  ]

  const concepts = [
    ['TDD', 'fundamentals', 'mid', 'Test-Driven Development — write failing test first, minimal code to pass, refactor. Dev practice; QA understands for collaboration.', ['Red-Green-Refactor', 'Unit level primarily', 'QA reviews testability']],
    ['BDD', 'fundamentals', 'mid', 'Behavior-Driven Development — examples in Gherkin drive dev and test. Collaboration PO/Dev/QA.', ['Pratique /bdd/', 'Not silver bullet', 'Living documentation']],
    ['DevOps', 'cicd', 'mid', 'Culture + practices unifying dev and ops — CI/CD, IaC, monitoring. QA is part of DevOps, not separate silo.', ['Shared responsibility prod quality', 'You build it you run it', 'QA enables fast feedback']],
    ['SRE', 'cicd', 'senior', 'Site Reliability Engineering — SLI/SLO, error budgets, toil reduction. QA aligns tests with SLO validation.', ['Error budget policy', 'Blameless postmortems', 'Toil vs engineering work']],
    ['Platform engineering', 'cicd', 'senior', 'Internal developer platform — self-service envs, golden paths. QA consumes platform for test envs.', ['Ephemeral environments', 'Test data as a service', 'Developer experience focus']],
  ]

  const out = []

  for (const [domain, cat, diff, ans, bullets] of domains) {
    out.push(q(cat, diff, `Como testar ${domain}?`, ans, bullets, 'Use risk-based approach — happy path + negativos + NFRs.'))
    out.push(q(cat, diff, `Quais edge cases são críticos em ${domain}?`, `Mapeie estados inválidos, concorrência, timeout, permissões e dados boundary específicos de ${domain}.`, ['Liste 5+ edge cases concretos', 'Priorize por impacto negócio', 'Automatize regressão dos críticos'], 'Edge cases específicos > lista genérica.'))
  }

  for (const [tool, cat, diff, ans, bullets] of tools) {
    out.push(q(cat, diff, `Como QA usa ${tool} no dia a dia?`, ans, bullets, `Cite experiência real com ${tool} se possível.`))
  }

  for (const [concept, cat, diff, ans, bullets] of concepts) {
    out.push(q(cat, diff, `O que é ${concept} e qual relevância para QA?`, ans, bullets, `Relacione ${concept} com seu workflow.`))
  }

  const interviewTips = [
    q('behavioral', 'junior', 'Como responder "fale sobre você" em entrevista QA?', 'Estrutura 2 min: background → experiência QA relevante → conquista concreta → por que esta vaga. Não biografia completa.', ['Tailor para job description', 'Mention automation + manual balance', 'End connecting to role']),
    q('behavioral', 'mid', 'Como lidar com pergunta técnica que não sabe?', 'Honest: "Não usei em produção, mas entendo conceito X e aprenderia via Y. Fiz similar com Z." Mostre raciocínio.', ['Never bluff deep technical', 'Related experience bridge', 'Ask clarifying question']),
    q('behavioral', 'mid', 'Como fazer perguntas ao entrevistador?', 'Prepare 3-5: stack, processo QA, desafios qualidade, crescimento, on-call. Mostra interesse genuíno.', ['Avoid salary first round', 'Team culture questions', 'Quality maturity questions']),
    q('behavioral', 'senior', 'Como demonstrar liderança sem título lead?', 'Influence through metrics, mentoring, process improvements, cross-team initiatives. Exemplos concretos com impacto.', ['Initiative not permission', 'Documented outcomes', 'Others vouch for impact']),
  ]

  const cicdExtras = [
    q('cicd', 'mid', 'O que é CircleCI?', 'Cloud CI — config.yml, orbs reusable, Docker executors. Popular em startups.', ['Parallelism by resource class', 'SSH debug failed job', 'Compare GitHub Actions']),
    q('cicd', 'mid', 'O que é Azure DevOps Pipelines?', 'Microsoft CI/CD — YAML pipelines, boards integration, test plans. Enterprise .NET common.', ['Multi-stage pipelines', 'Artifact feeds', 'Test plan integration']),
    q('cicd', 'senior', 'Como implementar progressive delivery?', 'Canary, blue-green, feature flags combined — gradual rollout with automated rollback on metrics.', ['Flag + canary together', 'Metrics-driven rollback', 'QA defines success criteria']),
  ]

  const perfExtras = Array.from({ length: 8 }, (_, i) =>
    q('performance', i < 3 ? 'junior' : 'mid', `Cenário de performance ${i + 1}: como modelar usuário ${['browse', 'search', 'purchase', 'admin report', 'API bulk import', 'file upload', 'dashboard refresh', 'mobile sync'][i]}?`, `Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.`, ['Baseline before optimization', 'Realistic data volume', 'Monitor server-side during test'], 'Cenários nomeados mostram experiência prática.'),
  )

  const secExtras = [
    q('security', 'mid', 'Como testar LGPD compliance básico?', 'Consent, data access request, deletion, portability, privacy policy accuracy, data minimization.', ['Right to erasure flow', 'Audit who accessed PII', 'DPO contact available']),
    q('security', 'mid', 'Como testar PCI-DSS scope (checkout)?', 'Card data never touches merchant server if SAQ A, HTTPS everywhere, no card in logs, secure payment iframe.', ['Tokenization flow', 'No PAN storage', 'Quarterly scan if applicable']),
  ]

  const apiExtras = Array.from({ length: 10 }, (_, i) => {
    const topics = [
      ['validação de schema JSON', 'Request/response contra JSON Schema — campos obrigatórios, tipos, enums, nested objects.'],
      ['headers customizados', 'X-Request-ID tracing, X-API-Key, custom headers documentados e validados.'],
      ['content-type', 'application/json, multipart/form-data, application/xml — reject unsupported with 415.'],
      ['encoding UTF-8', 'Caracteres especiais, emoji, RTL text em JSON strings — no mojibake.'],
      ['null vs ausente', 'Campo omitido vs explicit null — semântica diferente, documentar comportamento.'],
      ['arrays vazios', '[] vs null vs missing — consistência API-wide.'],
      ['UUIDs inválidos', 'Malformed UUID rejected 400, not 500.'],
      ['timestamps ISO8601', 'Timezone Z or offset, invalid date rejected, leap seconds awareness.'],
      ['soft delete', 'Deleted resource returns 404 or 410, not in list, restore if supported.'],
      ['audit fields', 'createdAt, updatedAt, createdBy auto-populated correctly.'],
    ]
    const [topic, desc] = topics[i]
    return q('api', i < 4 ? 'junior' : 'mid', `Como testar ${topic} em APIs?`, desc, ['Positive and negative cases', 'Document expected behavior', 'Automate schema validation in CI'], 'Detalhes de API impressionam em vaga backend-heavy.')
  })

  const autoExtras = Array.from({ length: 15 }, (_, i) => {
    const topics = [
      ['waitForSelector', 'Espera elemento no DOM — timeout configurável, state visible/attached.'],
      ['networkidle', 'Espera rede idle — cuidado em apps polling; prefer wait for specific response.'],
      ['test.describe parallel', 'Agrupa testes — parallel: false quando shared state.'],
      ['globalSetup', 'Roda uma vez antes de suite — auth token global, DB seed.'],
      ['storageState', 'Salva cookies/localStorage — reuse login entre tests Playwright.'],
      ['cy.wrap()', 'Wrap async values para chain Cypress — promises, jQuery objects.'],
      ['cy.should callback', 'Assertion com retry — should(() => expect(...)).'],
      ['environment variables', 'CYPRESS_BASE_URL, config por env — nunca secrets committed.'],
      ['debug mode', 'cy.debug(), page.pause() — investigar falha interativamente.'],
      ['test isolation DB', 'Transaction rollback ou truncate table between tests.'],
      ['API seeding', 'Create test data via API faster than UI — setup/teardown.'],
      ['custom reporter', 'JUnit XML for CI parsing — standard format.'],
      ['grep invert', 'Exclude @slow tests on PR — speed optimization.'],
      ['component providers', 'Wrap with Router, Theme, Redux in component tests.'],
      ['visual ignore region', 'Mask dynamic content in visual tests — clock, ads.'],
    ]
    const [topic, desc] = topics[i]
    return q('automation', i < 5 ? 'junior' : 'mid', `Explique ${topic} em automação de testes.`, desc, ['When to use vs alternatives', 'Common pitfalls', 'Document in team wiki'], 'Detalhe técnico específico diferencia candidato pleno/sênior.')
  })

  const fundExtras = Array.from({ length: 20 }, (_, i) => {
    const items = [
      ['causa raiz (root cause analysis)', 'Técnica 5 Whys, fishbone diagram — encontrar causa sistêmica, não sintoma.'],
      ['test maturity', 'Níveis ad hoc → reactive → proactive → optimized — avaliar onde time está.'],
      ['quality gatekeeper myth', 'QA não bloqueia — habilita qualidade. Whole team responsible.'],
      ['exploratory vs scripted ratio', 'Balance depends on risk, release cadence, automation coverage — não fórmula fixa.'],
      ['test oracle problem', 'Quando output esperado é difícil definir — metamorphic, sampling, human judgment.'],
      ['heuristic ORacles', 'Consistency: compare versions. Reference: spec. Statistical: sample audit.'],
      ['testing quadrants', 'Agile testing quadrants — business facing, technology facing, support team vs critique product.'],
      ['testing trophy', 'Kent C. Dodds — static + unit + integration > E2E heavy for frontend.'],
      ['ice cream cone anti-pattern', 'Too many E2E, too few unit — slow fragile suite.'],
      ['testing iceberg', 'Visible tests vs hidden — monitoring, logs, analytics also validate quality.'],
      ['pre-mortem', 'Antes release: imaginar falha e listar causas — gera testes preventivos.'],
      ['quality narrative', 'Comunicar qualidade para execs em risco/revenue terms — não só bug count.'],
      ['defect clustering', 'Bugs cluster in modules — Pareto 80/20 guide test allocation.'],
      ['pesticide paradox', 'Same tests repeated stop finding bugs — rotate, mutate, explore.'],
      ['absence of errors fallacy', 'No bugs found ≠ quality — wrong product possible.'],
      ['early testing saves cost', '1-10-100 rule — fix in dev vs staging vs prod cost escalation.'],
      ['independent testing', 'Tester independent from dev team reduces bias — mas colocation também tem valor.'],
      ['crowdtesting', 'External testers at scale — complement internal QA for devices/locales.'],
      ['beta feedback loop', 'Channel beta user feedback to test cases — close the loop.'],
      ['quality coaching', 'QA coaches team on quality practices — not only executes tests.'],
    ]
    const [topic, desc] = items[i]
    return q('fundamentals', i < 8 ? 'junior' : i < 15 ? 'mid' : 'senior', `Explique ${topic} no contexto de QA.`, desc, ['Practical example from experience', 'Connect to team process', 'Not just textbook definition'], 'Conceito + aplicação prática = resposta forte.')
  })

  return [
    ...out,
    ...interviewTips,
    ...cicdExtras,
    ...perfExtras,
    ...secExtras,
    ...apiExtras,
    ...autoExtras,
    ...fundExtras,
    q('fundamentals', 'senior', 'Como QA contribui para observabilidade?', 'Define synthetic checks, valida dashboards de SLI, analisa traces em staging, propõe logs/assertions pós-incident.', ['Logs estruturados facilitam debug', 'Correlation ID end-to-end', 'Runbooks para alertas comuns'], 'Shift-right com ownership QA.'),
    q('manual', 'senior', 'Como testar fluxo de cancelamento/estorno?', 'Cancel order, refund payment, inventory restore, email notification, partial refund, idempotency double-click cancel.', ['Financial reconciliation', 'Webhook payment provider', 'Pratique /shop/ checkout'], 'Fluxos financeiros reversos são high risk.'),
  ]
}

function assignIds(questions, existingIds = new Set()) {
  const counters = {}
  return questions.map((item) => {
    const prefix = item.category === 'fundamentals' ? 'fund'
      : item.category === 'manual' ? 'manual'
      : item.category === 'automation' ? 'auto'
      : item.category === 'api' ? 'api'
      : item.category === 'cicd' ? 'cicd'
      : item.category === 'performance' ? 'perf'
      : item.category === 'security' ? 'sec'
      : item.category === 'agile' ? 'agile'
      : item.category === 'behavioral' ? 'beh'
      : 'gen'

    let n = counters[prefix] || (prefix === 'fund' ? 7 : prefix === 'manual' ? 4 : prefix === 'auto' ? 7 : prefix === 'api' ? 5 : prefix === 'cicd' ? 4 : prefix === 'perf' ? 3 : prefix === 'sec' ? 3 : prefix === 'agile' ? 4 : prefix === 'beh' ? 5 : 1)
    let id
    do {
      id = `${prefix}-${n}`
      n++
    } while (existingIds.has(id))
    counters[prefix] = n
    existingIds.add(id)
    return { ...item, id }
  })
}

function dedupeByQuestion(questions) {
  const seen = new Set()
  return questions.filter((item) => {
    const key = item.question.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

function main() {
  const merged = dedupeByQuestion([
    ...HAND_CRAFTED,
    ...BULK_QUESTIONS,
    ...buildTemplateQuestions(),
    ...buildExpansionQuestions(),
  ])

  // Reserve IDs already used in core (interviews.js QUESTIONS_CORE)
  const coreIds = new Set([
    'fund-1', 'fund-2', 'fund-3', 'fund-4', 'fund-5', 'fund-6',
    'manual-1', 'manual-2', 'manual-3',
    'auto-1', 'auto-2', 'auto-3', 'auto-4', 'auto-5', 'auto-6',
    'api-1', 'api-2', 'api-3', 'api-4',
    'cicd-1', 'cicd-2', 'cicd-3',
    'perf-1', 'perf-2',
    'sec-1', 'sec-2',
    'agile-1', 'agile-2', 'agile-3',
    'beh-1', 'beh-2', 'beh-3', 'beh-4',
    'a11y-1',
  ])

  let withIds = assignIds(merged, new Set(coreIds))

  if (withIds.length < TARGET_EXTRA) {
    console.warn(`Only ${withIds.length} unique questions — padding to ${TARGET_EXTRA}`)
    const q = (category, difficulty, question, answer, bullets, tip) =>
      ({ category, difficulty, question, answer, bullets, tip })
    const pad = []
    let i = 0
    while (withIds.length + pad.length < TARGET_EXTRA) {
      i++
      const cats = ['fundamentals', 'manual', 'automation', 'api', 'cicd', 'performance', 'security', 'agile', 'behavioral']
      const cat = cats[i % cats.length]
      pad.push(q(cat, 'mid', `Cenário integrado de QA #${i}: como validar qualidade end-to-end?`, `Abordagem risk-based para cenário ${i}: mapear fluxo crítico, definir critérios de aceite mensuráveis, combinar testes manuais exploratórios e automação de regressão, validar NFRs relevantes e documentar riscos residuais antes do release.`, ['Smoke + exploratório + regressão automatizada', 'Critérios mensuráveis no DoD', 'Riscos residuais comunicados ao PO'], 'Personalize com exemplo real do seu histórico.'))
    }
    withIds = assignIds([...withIds, ...dedupeByQuestion(pad)], new Set([...coreIds, ...withIds.map((x) => x.id)]))
  }

  const final = withIds.slice(0, TARGET_EXTRA)

  const header = `/* Auto-generated by scripts/generate-interviews-extra.mjs — do not edit by hand */
/* ${final.length} additional interview questions (${CORE_COUNT + final.length} total with core) */
`
  const body = `const QUESTIONS_EXTRA = ${JSON.stringify(final, null, 2)}\n`
  fs.writeFileSync(outPath, header + body, 'utf8')

  console.log(`Wrote ${final.length} extra questions (${CORE_COUNT + final.length} total)`)
  const cats = {}
  final.forEach((x) => { cats[x.category] = (cats[x.category] || 0) + 1 })
  console.log('By category:', cats)
}

main()
