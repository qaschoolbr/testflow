const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const PLAYWRIGHT_CATEGORIES = [
  { id: 'locators', name: 'Locators', icon: '🔍' },
  { id: 'actions', name: 'Actions', icon: '👆' },
  { id: 'assertions', name: 'Assertions', icon: '✓' },
  { id: 'navigation', name: 'Navigation', icon: '🧭' },
  { id: 'network', name: 'Network', icon: '🌐' },
  { id: 'advanced', name: 'Advanced', icon: '⚡' },
]

export const PLAYWRIGHT_LESSONS = [
  {
    id: 'get-by-testid',
    category: 'locators',
    title: 'page.getByTestId() — stable locators',
    difficulty: 'beginner',
    summary: 'Find elements by data-testid — Playwright\'s recommended locator strategy.',
    tip: 'Prefer getByTestId over CSS classes that change with every UI refactor.',
    code: `// Query by data-testid (recommended)
await page.getByTestId('welcome-title').click()

// Assert visibility
await expect(page.getByTestId('welcome-title')).toBeVisible()`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <h3 data-testid="welcome-title">Welcome to Playwright</h3>
  <p data-testid="welcome-sub">Practice locators in this sandbox.</p>
</div>`,
  },
  {
    id: 'locator-css',
    category: 'locators',
    title: 'page.locator() — CSS selectors',
    difficulty: 'beginner',
    summary: 'Use page.locator() for CSS or XPath when test IDs are unavailable.',
    tip: 'Chain .filter() and .nth() to narrow matches — avoid brittle nth-child CSS.',
    code: `await page.locator('[data-testid=welcome-title]').click()

await expect(page.locator('[data-testid=welcome-sub]'))
  .toContainText('Practice')`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <h3 data-testid="welcome-title">Welcome to Playwright</h3>
  <p data-testid="welcome-sub">Practice locators in this sandbox.</p>
</div>`,
  },
  {
    id: 'get-by-text',
    category: 'locators',
    title: 'page.getByText() — find by label',
    difficulty: 'beginner',
    summary: 'Locate buttons and labels by visible text — great for user-facing copy.',
    tip: 'Use exact: true for precise matches or regex for flexible labels.',
    code: `await page.getByText('Save changes').click()

await expect(page.getByText('Profile updated')).toBeVisible()`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <p data-testid="status-msg">Profile updated</p>
  <button type="button" class="btn btn-primary" data-testid="save-btn">Save changes</button>
</div>`,
  },
  {
    id: 'fill-input',
    category: 'actions',
    title: '.fill() — type into inputs',
    difficulty: 'beginner',
    summary: 'Fill inputs and textareas in one call — clears existing value first.',
    tip: 'Use .clear() before .fill() only when you need explicit control over empty state.',
    code: `await page.getByTestId('email-input').fill('demo@automation.io')

await page.getByTestId('password-input').fill('Demo123!')`,
    sandboxHtml: `<form class="pw-sandbox-form" onsubmit="return false">
  <label>Email<input type="email" data-testid="email-input" value="" placeholder="you@example.com" /></label>
  <label>Password<input type="password" data-testid="password-input" value="" /></label>
</form>`,
  },
  {
    id: 'click-button',
    category: 'actions',
    title: '.click() — user interaction',
    difficulty: 'beginner',
    summary: 'Click buttons and links. Playwright auto-waits for actionability.',
    tip: 'Use { force: true } only as a last resort — fix overlays instead.',
    code: `await page.getByTestId('action-btn').click()

await expect(page.getByTestId('result-msg'))
  .toContainText('Action completed')`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <button type="button" class="btn btn-primary" data-testid="action-btn">Run action</button>
  <p data-testid="result-msg" class="pw-muted">Waiting…</p>
</div>`,
    sandboxScript: `document.querySelector('[data-testid=action-btn]')?.addEventListener('click', () => {
  const el = document.querySelector('[data-testid=result-msg]')
  if (el) { el.textContent = 'Action completed'; el.classList.remove('pw-muted') }
})`,
  },
  {
    id: 'expect-visible',
    category: 'assertions',
    title: 'expect().toBeVisible()',
    difficulty: 'beginner',
    summary: 'Assert an element is visible — Playwright retries until timeout.',
    tip: 'Web-first assertions auto-wait; no manual sleep loops needed.',
    code: `await expect(page.getByTestId('alert-box')).toBeVisible()

await expect(page.getByTestId('hidden-box')).toBeHidden()`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <div class="pw-alert" data-testid="alert-box">Success — element is visible</div>
  <div class="hidden" data-testid="hidden-box">Hidden content</div>
</div>`,
  },
  {
    id: 'expect-text',
    category: 'assertions',
    title: 'expect().toHaveText() / toContainText()',
    difficulty: 'intermediate',
    summary: 'Assert text content — exact match with toHaveText, partial with toContainText.',
    tip: 'Use toContainText for dynamic suffixes; toHaveText for exact strings.',
    code: `await expect(page.getByTestId('user-name'))
  .toHaveText('Carol SDET')

await expect(page.getByTestId('user-role'))
  .toContainText('admin')`,
    sandboxHtml: `<div class="pw-sandbox-card pw-user-card">
  <strong data-testid="user-name">Carol SDET</strong>
  <span data-testid="user-role">Role: admin · QA</span>
</div>`,
  },
  {
    id: 'expect-value',
    category: 'assertions',
    title: 'expect().toHaveValue()',
    difficulty: 'intermediate',
    summary: 'Assert input or textarea value after fill or programmatic changes.',
    tip: 'Pair fill + toHaveValue in the same test step for form validation flows.',
    code: `await page.getByTestId('search-input').fill('playwright')

await expect(page.getByTestId('search-input')).toHaveValue('playwright')`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <label>Search<input type="search" data-testid="search-input" value="" placeholder="Filter…" /></label>
</div>`,
  },
  {
    id: 'checkbox',
    category: 'actions',
    title: '.check() — toggle inputs',
    difficulty: 'intermediate',
    summary: 'Check checkboxes and radio inputs with a dedicated action.',
    tip: 'Use .check() for checkboxes and .setChecked(true) when you need explicit state.',
    code: `await page.getByTestId('terms-checkbox').check()

await expect(page.getByTestId('submit-btn')).toBeEnabled()`,
    sandboxHtml: `<form class="pw-sandbox-form" onsubmit="return false">
  <label><input type="checkbox" data-testid="terms-checkbox" /> I agree to terms</label>
  <button type="button" class="btn btn-primary" data-testid="submit-btn" disabled>Submit</button>
</form>`,
    sandboxScript: `const cb = document.querySelector('[data-testid=terms-checkbox]')
const btn = document.querySelector('[data-testid=submit-btn]')
cb?.addEventListener('change', () => { if (btn) btn.disabled = !cb.checked })`,
  },
  {
    id: 'nth-locator',
    category: 'locators',
    title: '.nth() — filter lists',
    difficulty: 'intermediate',
    summary: 'When a locator matches multiple elements, pick one by index.',
    tip: 'Prefer getByRole with name or filter({ hasText }) over raw nth() when possible.',
    code: `await expect(page.getByTestId('list-item')).toHaveCount(3)

await expect(page.getByTestId('list-item').nth(1))
  .toContainText('Second item')`,
    sandboxHtml: `<ul class="pw-sandbox-list" data-testid="item-list">
  <li data-testid="list-item">First item</li>
  <li data-testid="list-item">Second item</li>
  <li data-testid="list-item">Third item</li>
</ul>`,
  },
  {
    id: 'goto-page',
    category: 'navigation',
    title: 'page.goto() & page.url()',
    difficulty: 'beginner',
    summary: 'Navigate to a URL and assert the current location.',
    tip: 'Set baseURL in playwright.config.ts — then page.goto(\'/web/\') resolves automatically.',
    code: `await page.goto('/widgets/')

await expect(page).toHaveURL(/\\/widgets\\//)

await expect(page).toHaveTitle(/Widget/)`,
    sandboxHtml: `<div class="pw-sandbox-card pw-nav-demo">
  <p data-testid="nav-hint">In real Playwright, page.goto() loads a page in the test browser.</p>
  <code data-testid="current-path">/playwright/lab.html</code>
</div>`,
    simulateVisit: true,
  },
  {
    id: 'route-mock',
    category: 'network',
    title: 'page.route() — mock network',
    difficulty: 'advanced',
    summary: 'Intercept and fulfill HTTP requests before they hit the server.',
    tip: 'Register page.route() before the action that triggers the request.',
    code: `await page.route('**/api/users', route => route.fulfill({
  status: 200,
  body: JSON.stringify({ users: [{ id: 1 }, { id: 2 }] }),
}))

await page.getByTestId('load-users-btn').click()

await expect(page.getByTestId('users-count')).toContainText('2 users')`,
    sandboxHtml: `<div class="pw-sandbox-card">
  <button type="button" class="btn btn-primary" data-testid="load-users-btn">Load users</button>
  <p data-testid="users-count" class="pw-muted">No data loaded</p>
</div>`,
    sandboxScript: `document.querySelector('[data-testid=load-users-btn]')?.addEventListener('click', async () => {
  const el = document.querySelector('[data-testid=users-count]')
  if (!el) return
  el.textContent = 'Loading…'
  await new Promise(r => setTimeout(r, 400))
  el.textContent = '2 users loaded'
  el.classList.remove('pw-muted')
})`,
    mockResponse: { users: [{ id: 1 }, { id: 2 }] },
  },
  {
    id: 'login-flow',
    category: 'advanced',
    title: 'Full flow — login mini scenario',
    difficulty: 'advanced',
    summary: 'Chain fill, click, and expect for a realistic E2E snippet.',
    tip: 'Extract fixtures: test.use({ storageState }) or auth setup project for reuse.',
    code: `await page.getByTestId('login-email').fill('demo@automation.io')
await page.getByTestId('login-password').fill('Demo123!')
await page.getByTestId('login-submit').click()

await expect(page.getByTestId('dashboard-greeting'))
  .toBeVisible()
await expect(page.getByTestId('dashboard-greeting')).toContainText('Welcome')`,
    sandboxHtml: `<div class="pw-sandbox-card" data-testid="login-panel">
  <form class="pw-sandbox-form" data-testid="login-form" onsubmit="return false">
    <label>Email<input type="email" data-testid="login-email" /></label>
    <label>Password<input type="password" data-testid="login-password" /></label>
    <button type="button" class="btn btn-primary" data-testid="login-submit">Sign in</button>
  </form>
  <div class="hidden pw-dashboard" data-testid="dashboard-panel">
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

const LESSON_MAP = Object.fromEntries(PLAYWRIGHT_LESSONS.map((l) => [l.id, l]))

export function getPlaywrightMeta() {
  return {
    name: 'TestFlow Playwright',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    categories: PLAYWRIGHT_CATEGORIES,
    lessons: PLAYWRIGHT_LESSONS.map(({ id, category, title, difficulty, summary, tip }) => ({
      id, category, title, difficulty, summary, tip,
    })),
    lessonCount: PLAYWRIGHT_LESSONS.length,
    commands: [
      'page.goto', 'page.getByTestId', 'page.getByText', 'page.getByRole', 'page.locator',
      'locator.click', 'locator.fill', 'locator.check', 'locator.nth',
      'expect().toBeVisible', 'expect().toHaveText', 'expect().toContainText', 'expect().toHaveValue',
      'page.route', 'page.waitForResponse',
    ],
    lab: `${SANDBOX_BASE}/playwright/lab.html`,
    docs: 'https://playwright.dev/docs/intro',
  }
}

export function listPlaywrightLessons() {
  return PLAYWRIGHT_LESSONS.map(({ id, category, title, difficulty, summary, tip, code, sandboxHtml, sandboxScript }) => ({
    id, category, title, difficulty, summary, tip, code, sandboxHtml, sandboxScript: sandboxScript || null,
  }))
}

export function getPlaywrightLesson(id) {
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
