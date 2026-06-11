const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const CYPRESS_CATEGORIES = [
  { id: 'queries', name: 'Queries', icon: '🔍' },
  { id: 'actions', name: 'Actions', icon: '👆' },
  { id: 'assertions', name: 'Assertions', icon: '✓' },
  { id: 'navigation', name: 'Navigation', icon: '🧭' },
  { id: 'network', name: 'Network', icon: '🌐' },
  { id: 'advanced', name: 'Advanced', icon: '⚡' },
]

export const CYPRESS_LESSONS = [
  {
    id: 'get-selector',
    category: 'queries',
    title: 'cy.get() — query by selector',
    difficulty: 'beginner',
    summary: 'Find elements with CSS selectors. Prefer stable data-testid attributes.',
    tip: 'Use cy.get(\'[data-testid=submit-btn]\') instead of brittle CSS classes.',
    code: `// Query by data-testid (recommended)
cy.get('[data-testid=welcome-title]')

// Chain an assertion
cy.get('[data-testid=welcome-title]')
  .should('be.visible')`,
    sandboxHtml: `<div class="cy-sandbox-card">
  <h3 data-testid="welcome-title">Welcome to Cypress</h3>
  <p data-testid="welcome-sub">Practice commands in this sandbox.</p>
</div>`,
  },
  {
    id: 'contains-text',
    category: 'queries',
    title: 'cy.contains() — find by text',
    difficulty: 'beginner',
    summary: 'Locate elements by visible text content — useful for buttons and labels.',
    tip: 'Combine with .click() to interact: cy.contains(\'Save\').click()',
    code: `// Find button by label text
cy.contains('Save changes')

// Assert text is present
cy.contains('Profile updated')
  .should('be.visible')`,
    sandboxHtml: `<div class="cy-sandbox-card">
  <p data-testid="status-msg">Profile updated</p>
  <button type="button" class="btn btn-primary" data-testid="save-btn">Save changes</button>
</div>`,
  },
  {
    id: 'type-input',
    category: 'actions',
    title: 'cy.type() — fill inputs',
    difficulty: 'beginner',
    summary: 'Simulate keyboard input. Chain after cy.get() on input or textarea.',
    tip: 'Use {selectall} or .clear() before typing when the field may have a default value.',
    code: `cy.get('[data-testid=email-input]')
  .clear()
  .type('demo@automation.io')

cy.get('[data-testid=password-input]')
  .type('Demo123!', { log: false })`,
    sandboxHtml: `<form class="cy-sandbox-form" onsubmit="return false">
  <label>Email<input type="email" data-testid="email-input" value="" placeholder="you@example.com" /></label>
  <label>Password<input type="password" data-testid="password-input" value="" /></label>
</form>`,
  },
  {
    id: 'click-button',
    category: 'actions',
    title: 'cy.click() — user interaction',
    difficulty: 'beginner',
    summary: 'Trigger click events. Cypress auto-waits until the element is actionable.',
    tip: 'If an overlay blocks clicks, use cy.get(\'[data-testid=overlay]\').should(\'not.exist\') first.',
    code: `cy.get('[data-testid=action-btn]')
  .click()

cy.get('[data-testid=result-msg]')
  .should('contain', 'Action completed')`,
    sandboxHtml: `<div class="cy-sandbox-card">
  <button type="button" class="btn btn-primary" data-testid="action-btn">Run action</button>
  <p data-testid="result-msg" class="cy-muted">Waiting…</p>
</div>`,
    sandboxScript: `document.querySelector('[data-testid=action-btn]')?.addEventListener('click', () => {
  const el = document.querySelector('[data-testid=result-msg]')
  if (el) { el.textContent = 'Action completed'; el.classList.remove('cy-muted') }
})`,
  },
  {
    id: 'should-visible',
    category: 'assertions',
    title: '.should(\'be.visible\')',
    difficulty: 'beginner',
    summary: 'Assert an element is visible. Cypress retries until timeout or pass.',
    tip: 'Assertions automatically retry — no need for manual sleep/retry loops.',
    code: `cy.get('[data-testid=alert-box]')
  .should('be.visible')

cy.get('[data-testid=hidden-box]')
  .should('not.be.visible')`,
    sandboxHtml: `<div class="cy-sandbox-card">
  <div class="cy-alert" data-testid="alert-box">Success — element is visible</div>
  <div class="hidden" data-testid="hidden-box">Hidden content</div>
</div>`,
  },
  {
    id: 'should-text',
    category: 'assertions',
    title: '.should(\'have.text\') / contain',
    difficulty: 'intermediate',
    summary: 'Assert text content. Use have.text for exact match, contain for partial.',
    tip: 'Trim whitespace in your app or use .invoke(\'text\').should(\'match\', /pattern/)',
    code: `cy.get('[data-testid=user-name]')
  .should('have.text', 'Carol SDET')

cy.get('[data-testid=user-role]')
  .should('contain', 'admin')`,
    sandboxHtml: `<div class="cy-sandbox-card cy-user-card">
  <strong data-testid="user-name">Carol SDET</strong>
  <span data-testid="user-role">Role: admin · QA</span>
</div>`,
  },
  {
    id: 'should-value',
    category: 'assertions',
    title: '.should(\'have.value\')',
    difficulty: 'intermediate',
    summary: 'Assert input or textarea value after typing or programmatic changes.',
    tip: 'Pair with .clear().type() in the same chain for form fill flows.',
    code: `cy.get('[data-testid=search-input]')
  .type('cypress')
  .should('have.value', 'cypress')`,
    sandboxHtml: `<div class="cy-sandbox-card">
  <label>Search<input type="search" data-testid="search-input" value="" placeholder="Filter…" /></label>
</div>`,
  },
  {
    id: 'checkbox',
    category: 'actions',
    title: '.check() / .uncheck()',
    difficulty: 'intermediate',
    summary: 'Toggle checkboxes and radio inputs with dedicated commands.',
    tip: 'Use .check() even when the box is already checked — Cypress is idempotent.',
    code: `cy.get('[data-testid=terms-checkbox]')
  .check()
  .should('be.checked')

cy.get('[data-testid=submit-btn]')
  .should('not.be.disabled')`,
    sandboxHtml: `<form class="cy-sandbox-form" onsubmit="return false">
  <label><input type="checkbox" data-testid="terms-checkbox" /> I agree to terms</label>
  <button type="button" class="btn btn-primary" data-testid="submit-btn" disabled>Submit</button>
</form>`,
    sandboxScript: `const cb = document.querySelector('[data-testid=terms-checkbox]')
const btn = document.querySelector('[data-testid=submit-btn]')
cb?.addEventListener('change', () => { if (btn) btn.disabled = !cb.checked })`,
  },
  {
    id: 'eq-first',
    category: 'queries',
    title: '.eq() / .first() — filter lists',
    difficulty: 'intermediate',
    summary: 'When cy.get() matches multiple elements, narrow to one before acting.',
    tip: 'Prefer scoping: cy.get(\'[data-testid=row]\').first() over index-based CSS.',
    code: `cy.get('[data-testid=list-item]')
  .should('have.length', 3)

cy.get('[data-testid=list-item]')
  .eq(1)
  .should('contain', 'Second item')`,
    sandboxHtml: `<ul class="cy-sandbox-list" data-testid="item-list">
  <li data-testid="list-item">First item</li>
  <li data-testid="list-item">Second item</li>
  <li data-testid="list-item">Third item</li>
</ul>`,
  },
  {
    id: 'within-scope',
    category: 'advanced',
    title: 'cy.get().within() — scope queries',
    difficulty: 'intermediate',
    summary: 'Limit subsequent queries to a parent element — avoids duplicate matches.',
    tip: 'Essential for tables, modals, and component boundaries.',
    code: `cy.get('[data-testid=user-card]')
  .within(() => {
    cy.get('[data-testid=user-email]').should('contain', '@')
    cy.get('[data-testid=edit-btn]').click()
  })`,
    sandboxHtml: `<div class="cy-sandbox-card" data-testid="user-card">
  <p data-testid="user-email">carol@automation.io</p>
  <button type="button" class="btn btn-secondary btn-sm" data-testid="edit-btn">Edit</button>
  <p data-testid="edit-status" class="cy-muted hidden">Edit mode</p>
</div>`,
    sandboxScript: `document.querySelector('[data-testid=edit-btn]')?.addEventListener('click', () => {
  document.querySelector('[data-testid=edit-status]')?.classList.remove('hidden')
})`,
  },
  {
    id: 'visit-url',
    category: 'navigation',
    title: 'cy.visit() & cy.url()',
    difficulty: 'beginner',
    summary: 'Navigate to a URL and assert the current location.',
    tip: 'Set baseUrl in cypress.config.js — then cy.visit(\'/web/\') resolves automatically.',
    code: `cy.visit('/widgets/')

cy.url().should('include', '/widgets/')

cy.title().should('contain', 'Widget')`,
    sandboxHtml: `<div class="cy-sandbox-card cy-nav-demo">
  <p data-testid="nav-hint">In real Cypress, cy.visit() loads a page in the test browser.</p>
  <code data-testid="current-path">/cypress/lab.html</code>
</div>`,
    simulateVisit: true,
  },
  {
    id: 'intercept-api',
    category: 'network',
    title: 'cy.intercept() — stub network',
    difficulty: 'advanced',
    summary: 'Mock or spy HTTP requests before they hit the server.',
    tip: 'Always set up intercept before the action that triggers the request.',
    code: `cy.intercept('GET', '/api/users', {
  fixture: 'users.json'
}).as('getUsers')

cy.get('[data-testid=load-users-btn]').click()

cy.wait('@getUsers')
cy.get('[data-testid=users-count]').should('contain', '3 users')`,
    sandboxHtml: `<div class="cy-sandbox-card">
  <button type="button" class="btn btn-primary" data-testid="load-users-btn">Load users</button>
  <p data-testid="users-count" class="cy-muted">No data loaded</p>
</div>`,
    sandboxScript: `document.querySelector('[data-testid=load-users-btn]')?.addEventListener('click', async () => {
  const el = document.querySelector('[data-testid=users-count]')
  if (!el) return
  el.textContent = 'Loading…'
  await new Promise(r => setTimeout(r, 400))
  el.textContent = '3 users loaded'
  el.classList.remove('cy-muted')
})`,
    mockResponse: { users: [{ id: 1 }, { id: 2 }, { id: 3 }] },
  },
  {
    id: 'login-flow',
    category: 'advanced',
    title: 'Full flow — login mini scenario',
    difficulty: 'advanced',
    summary: 'Chain get, type, click, and should for a realistic E2E snippet.',
    tip: 'Extract reusable commands: Cypress.Commands.add(\'login\', (email, pw) => { … })',
    code: `cy.get('[data-testid=login-email]').type('demo@automation.io')
cy.get('[data-testid=login-password]').type('Demo123!')
cy.get('[data-testid=login-submit]').click()

cy.get('[data-testid=dashboard-greeting]')
  .should('be.visible')
  .and('contain', 'Welcome')`,
    sandboxHtml: `<div class="cy-sandbox-card" data-testid="login-panel">
  <form class="cy-sandbox-form" data-testid="login-form" onsubmit="return false">
    <label>Email<input type="email" data-testid="login-email" /></label>
    <label>Password<input type="password" data-testid="login-password" /></label>
    <button type="button" class="btn btn-primary" data-testid="login-submit">Sign in</button>
  </form>
  <div class="hidden cy-dashboard" data-testid="dashboard-panel">
    <h4 data-testid="dashboard-greeting">Welcome, Demo User!</h4>
  </div>
</div>`,
    sandboxScript: `document.querySelector('[data-testid=login-submit]')?.addEventListener('click', () => {
  const email = document.querySelector('[data-testid=login-email]')?.value
  const pw = document.querySelector('[data-testid=login-password]')?.value
  if (email && pw) {
    document.querySelector('[data-testid=login-form]')?.classList.add('hidden')
    document.querySelector('[data-testid=dashboard-panel]')?.classList.remove('hidden')
  }
})`,
  },
]

const LESSON_MAP = Object.fromEntries(CYPRESS_LESSONS.map((l) => [l.id, l]))

export function getCypressMeta() {
  return {
    name: 'TestFlow Cypress',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    categories: CYPRESS_CATEGORIES,
    lessons: CYPRESS_LESSONS.map(({ id, category, title, difficulty, summary, tip }) => ({
      id, category, title, difficulty, summary, tip,
    })),
    lessonCount: CYPRESS_LESSONS.length,
    commands: [
      'cy.visit', 'cy.get', 'cy.contains', 'cy.click', 'cy.type', 'cy.clear',
      'cy.check', 'cy.uncheck', 'cy.should', 'cy.url', 'cy.title',
      'cy.intercept', 'cy.wait', 'cy.within', 'cy.eq', 'cy.as',
    ],
    lab: `${SANDBOX_BASE}/cypress/lab.html`,
    docs: 'https://docs.cypress.io/api/table-of-contents',
  }
}

export function listCypressLessons() {
  return CYPRESS_LESSONS.map(({ id, category, title, difficulty, summary, tip, code, sandboxHtml, sandboxScript }) => ({
    id, category, title, difficulty, summary, tip, code, sandboxHtml, sandboxScript: sandboxScript || null,
  }))
}

export function getCypressLesson(id) {
  const lesson = LESSON_MAP[id]
  if (!lesson) return null
  const { sandboxScript, mockResponse, simulateVisit, ...rest } = lesson
  return {
    ...rest,
    sandboxScript: sandboxScript || null,
    mockResponse: mockResponse || null,
    simulateVisit: Boolean(simulateVisit),
    baseUrl: SANDBOX_BASE,
  }
}
