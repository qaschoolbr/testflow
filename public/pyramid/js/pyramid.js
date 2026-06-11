const LAYERS = {
  e2e: {
    id: 'e2e',
    label: 'E2E / UI tests',
    share: '~10%',
    speed: 'Slow',
    cost: 'High',
    summary: 'Exercise full user journeys through the real browser or device — login, navigation, checkout, and cross-page flows with production-like wiring.',
    when: 'Validate critical business paths end-to-end when lower layers already pass. Reserve for smoke, regression of key journeys, and release gates — not for every edge case.',
    pros: ['Highest confidence in real user behavior', 'Catches integration bugs across UI, API, and routing', 'Maps directly to acceptance criteria and user stories'],
    cons: ['Slowest feedback loop in the suite', 'Flaky when overused or poorly isolated', 'Hard to pinpoint root cause without lower-layer coverage'],
    tools: ['Cypress', 'Playwright', 'WebdriverIO', 'Selenium 4', 'Appium'],
    sandbox: [
      { label: 'TestFlow Web', href: '/web/login.html' },
      { label: 'Checkout shop', href: '/shop/catalog.html' },
      { label: 'Widget catalog', href: '/widgets/#login' },
      { label: 'Cypress playground', href: '/cypress/lab.html' },
      { label: 'Playwright playground', href: '/playwright/lab.html' },
      { label: 'Mobile app', href: '/mobile/' },
    ],
    snippet: `# Cypress
cy.visit('/web/login.html')
cy.get('[data-testid=login-email]').type('demo@automation.io')
cy.get('[data-testid=login-submit]').click()

# Playwright
await page.goto('/web/login.html')
await page.getByTestId('login-email').fill('demo@automation.io')
await page.getByTestId('login-submit').click()`,
  },
  integration: {
    id: 'integration',
    label: 'Integration / API tests',
    share: '~20%',
    speed: 'Medium',
    cost: 'Medium',
    summary: 'Verify contracts between modules — REST/GraphQL endpoints, database queries, message queues, and service boundaries without driving a browser.',
    when: 'Assert API schemas, status codes, auth rules, pagination, and data persistence faster than full UI runs. Ideal for microservices, BFF layers, and backend regressions.',
    pros: ['Faster and more stable than E2E', 'Stable assertions on URLs, JSON paths, and headers', 'Excellent for contract and schema validation'],
    cons: ['Skips rendering, accessibility, and client-side routing', 'May miss UI wiring bugs', 'Requires fixtures, factories, or test containers for data'],
    tools: ['pytest + requests', 'REST Assured', 'Playwright API', 'Postman/Newman', 'Pact', 'Supertest'],
    sandbox: [
      { label: 'REST API portal', href: '/api/' },
      { label: 'GraphQL lab', href: '/graphql/' },
      { label: 'Contract testing', href: '/contracts/' },
      { label: 'MongoDB playground', href: '/mongodb/playground.html' },
      { label: 'Kafka events', href: '/kafka/' },
    ],
    snippet: `# pytest — REST contract
def test_login_returns_token(client):
    r = client.post('/api/auth/login', json={
        'email': 'demo@automation.io',
        'password': 'Demo123!',
    })
    assert r.status_code == 200
    assert 'token' in r.json()

# Playwright — API request context
response = await request.post('/api/auth/login', data={...})`,
  },
  component: {
    id: 'component',
    label: 'Component tests',
    share: '~20%',
    speed: 'Fast',
    cost: 'Low–medium',
    summary: 'Mount isolated UI pieces (buttons, forms, modals, tables) with real DOM events but without full app routing, backend, or third-party services.',
    when: 'Cover edge cases in widgets, accessibility states, loading/error UI, and prop variations that are tedious through E2E alone. Pairs with design systems and Storybook.',
    pros: ['Fast feedback in local dev and CI', 'Pinpoints UI regressions to a single component', 'Easier debugging than full browser journeys'],
    cons: ['Needs mocking for data, auth, and providers', 'Not a substitute for integration or E2E tests', 'Setup cost for stores, routers, and i18n wrappers'],
    tools: ['Cypress Component Testing', 'Playwright CT', 'React Testing Library', 'Vue Test Utils', 'Storybook test runner'],
    sandbox: [
      { label: 'Web components lab', href: '/web/components.html' },
      { label: 'Widget catalog', href: '/widgets/' },
      { label: 'A11y issues lab', href: '/a11y/lab.html' },
      { label: 'Visual baseline', href: '/visual/baseline.html' },
    ],
    snippet: `// Cypress component — form validation
cy.mount(<LoginForm />)
cy.get('[data-testid=login-submit]').click()
cy.get('[data-testid=login-email-error]')
  .should('contain', 'Email is required')

// Testing Library — same behavior, different runner
render(<LoginForm />)
fireEvent.click(screen.getByTestId('login-submit'))
expect(screen.getByTestId('login-email-error')).toHaveTextContent('Email is required')`,
  },
  unit: {
    id: 'unit',
    label: 'Unit tests',
    share: '~50%',
    speed: 'Very fast',
    cost: 'Low',
    summary: 'Test pure functions, validators, reducers, parsers, and business rules in isolation — no network, no DOM, no database.',
    when: 'Cover algorithms, pricing logic, date math, permission checks, and edge cases with maximal speed. Run on every save and every commit.',
    pros: ['Milliseconds per test — thousands in CI', 'Exact failure location and stack trace', 'Cheap to maintain when code stays pure and testable'],
    cons: ['No proof that parts work together', 'False confidence if mocks diverge from production', 'Requires discipline on test doubles and boundaries'],
    tools: ['Jest', 'Vitest', 'pytest', 'Mocha + Chai', 'JUnit', 'NUnit', 'Go testing'],
    sandbox: [
      { label: 'BDD features', href: '/bdd/' },
      { label: 'Stability patterns', href: '/stability/' },
      { label: 'CI/CD templates', href: '/cicd/' },
      { label: 'Flaky UI lab', href: '/stability/lab.html' },
    ],
    snippet: `// Vitest — pure validator
import { isValidEmail } from './validators'

test('rejects empty email', () => {
  expect(isValidEmail('')).toBe(false)
})

// pytest — business rule
def test_discount_applies_only_above_minimum():
    assert calculate_discount(49.99) == 0
    assert calculate_discount(50.00) == 5.0`,
  },
}

const ORDER = ['e2e', 'integration', 'component', 'unit']

function $(sel, root = document) {
  return root.querySelector(sel)
}

function renderPanel(layerId) {
  const layer = LAYERS[layerId]
  const panel = $('#pyramid-panel')
  if (!layer || !panel) return

  panel.innerHTML = `
    <div class="pyramid-panel-inner" data-testid="pyramid-panel-content">
      <p class="pyramid-panel-eyebrow" data-testid="pyramid-panel-eyebrow">${layer.share} of suite · ${layer.speed} · ${layer.cost} cost</p>
      <h2 id="pyramid-panel-title" data-testid="pyramid-panel-title">${layer.label}</h2>
      <p class="pyramid-panel-lead" data-testid="pyramid-panel-summary">${layer.summary}</p>
      <h3 class="pyramid-panel-subhead">When to use</h3>
      <p data-testid="pyramid-panel-when">${layer.when}</p>
      <div class="pyramid-panel-cols">
        <div class="pyramid-panel-col" data-testid="pyramid-panel-pros">
          <h4>Pros</h4>
          <ul>${layer.pros.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <div class="pyramid-panel-col" data-testid="pyramid-panel-cons">
          <h4>Cons</h4>
          <ul>${layer.cons.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
      </div>
      <h3 class="pyramid-panel-subhead">Common tools (any stack)</h3>
      <div class="pyramid-tool-badges" data-testid="pyramid-panel-tools">
        ${layer.tools.map((tool) => `<span class="pyramid-tool-badge">${tool}</span>`).join('')}
      </div>
      <h3 class="pyramid-panel-subhead">Practice in this sandbox</h3>
      <div class="pyramid-sandbox-links" data-testid="pyramid-panel-sandbox">
        ${layer.sandbox.map((link) => `<a href="${link.href}" class="pyramid-sandbox-link">${link.label}</a>`).join('')}
      </div>
      <h3 class="pyramid-panel-subhead">Example patterns</h3>
      <pre class="pyramid-snippet" data-testid="pyramid-panel-snippet"><code>${layer.snippet.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</code></pre>
    </div>
  `
  panel.setAttribute('aria-labelledby', 'pyramid-panel-title')
}

function setActiveLayer(layerId, { updateUrl = true } = {}) {
  ORDER.forEach((id) => {
    const btn = $(`[data-layer="${id}"]`)
    if (!btn) return
    const active = id === layerId
    btn.classList.toggle('is-active', active)
    btn.setAttribute('aria-pressed', active ? 'true' : 'false')
  })
  renderPanel(layerId)

  if (!updateUrl) return

  const url = new URL(window.location.href)
  url.searchParams.set('layer', layerId)
  window.history.replaceState({}, '', url)
}

function initPyramid() {
  const params = new URLSearchParams(window.location.search)
  const layerParam = params.get('layer')
  const hasLayerParam = layerParam != null && Boolean(LAYERS[layerParam])
  const initial = hasLayerParam ? layerParam : 'unit'

  ORDER.forEach((id) => {
    const btn = $(`[data-layer="${id}"]`)
    btn?.addEventListener('click', () => setActiveLayer(id))
    btn?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        setActiveLayer(id)
      }
    })
  })

  $('#pyramid-reset')?.addEventListener('click', () => setActiveLayer('unit'))
  setActiveLayer(initial, { updateUrl: hasLayerParam })

  if (hasLayerParam) {
    requestAnimationFrame(() => {
      document.getElementById('interactive')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }
}

document.addEventListener('DOMContentLoaded', initPyramid)
