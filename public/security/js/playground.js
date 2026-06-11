(function () {
  const $ = (s) => document.querySelector(s)
  const $$ = (s) => [...document.querySelectorAll(s)]

  const SCENARIOS = {
    sqli: {
      method: 'GET',
      path: '/api/security/sqli/search',
      query: { q: "' OR 1=1 --" },
      label: "GET /api/security/sqli/search?q=' OR 1=1 --",
      owasp: 'A03:2021 – Injection',
      finding: 'Unsanitized query echoed in SQL-like response — test input validation and parameterized queries.',
      fields: [{ name: 'q', label: 'Search query (q)', type: 'text', value: "' OR 1=1 --" }],
    },
    xss: {
      method: 'GET',
      path: '/api/security/xss/echo',
      query: { input: '<script>alert(1)</script>' },
      label: 'GET /api/security/xss/echo?input=<script>…</script>',
      owasp: 'A03:2021 – Injection',
      finding: 'User input reflected without encoding in htmlPreview field.',
      fields: [{ name: 'input', label: 'Input payload', type: 'text', value: '<script>alert(1)</script>' }],
    },
    idor: {
      method: 'GET',
      path: '/api/security/idor/notes/102',
      label: 'GET /api/security/idor/notes/102',
      owasp: 'A01:2021 – Broken Access Control',
      finding: 'Any note ID returns data without ownership check or auth token.',
      fields: [{ name: 'id', label: 'Note ID', type: 'number', value: '102' }],
    },
    'auth-bypass': {
      method: 'GET',
      path: '/api/security/auth/admin',
      headers: { 'X-Role': 'admin' },
      label: 'GET /api/security/auth/admin + X-Role: admin',
      owasp: 'A07:2021 – Identification and Authentication Failures',
      finding: 'Admin panel accessible via client-controlled X-Role header.',
      fields: [{ name: 'xRole', label: 'X-Role header', type: 'text', value: 'admin' }],
    },
    exposure: {
      method: 'GET',
      path: '/api/security/exposure/config',
      label: 'GET /api/security/exposure/config',
      owasp: 'A02:2021 – Cryptographic Failures',
      finding: 'API returns secrets, keys, and internal URLs in plain JSON.',
      fields: [],
    },
    headers: {
      method: 'GET',
      path: '/api/security/headers/mirror',
      label: 'GET /api/security/headers/mirror',
      owasp: 'A05:2021 – Security Misconfiguration',
      finding: 'Response omits CSP, HSTS, X-Frame-Options, and related headers.',
      fields: [],
    },
    csrf: {
      method: 'POST',
      path: '/api/security/csrf/transfer',
      body: { amount: 500, to: 'attacker@evil.io' },
      label: 'POST /api/security/csrf/transfer',
      owasp: 'A01:2021 – Broken Access Control',
      finding: 'POST transfer accepts requests without CSRF token or SameSite protection.',
      fields: [
        { name: 'amount', label: 'Amount', type: 'number', value: '500' },
        { name: 'to', label: 'Transfer to', type: 'text', value: 'attacker@evil.io' },
      ],
    },
    'jwt-weak': {
      method: 'GET',
      path: '/api/security/jwt/profile',
      headers: { Authorization: 'Bearer eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ0MSIsInJvbGUiOiJhZG1pbiIsImVtYWlsIjoiZm9yZ2VkQGV2aWwuaW8ifQ.' },
      label: 'GET /api/security/jwt/profile + forged JWT',
      owasp: 'A07:2021 – Identification and Authentication Failures',
      finding: 'Accepts unsigned/forged Bearer tokens without signature verification.',
      fields: [{
        name: 'token',
        label: 'Bearer token (payload only)',
        type: 'text',
        value: 'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ1MSIsInJvbGUiOiJhZG1pbiIsImVtYWlsIjoiZm9yZ2VkQGV2aWwuaW8ifQ.',
      }],
    },
  }

  function formatStartedAt(iso) {
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) return iso
    return date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  }

  function renderMetaStats(meta) {
    const probes = $('[data-testid="stats-probes"]')
    const scenario = $('[data-testid="stats-scenario"]')
    const started = $('[data-testid="stats-started"] time')
    if (probes) probes.textContent = String(meta.stats.probesRun)
    if (scenario) {
      const top = Object.entries(meta.stats.byScenario).sort((a, b) => b[1] - a[1])[0]
      scenario.textContent = top ? top[0] : 'none yet'
    }
    if (started) {
      started.dateTime = meta.stats.startedAt
      started.textContent = formatStartedAt(meta.stats.startedAt)
    }
  }

  async function loadStats() {
    try {
      const meta = await fetch('/api/security/meta').then((r) => r.json())
      renderMetaStats(meta)
    } catch {
      /* keep placeholders */
    }
  }

  function renderDynamicFields(scenario) {
    const container = $('[data-testid="dynamic-fields"]')
    if (!container) return
    container.innerHTML = ''
    scenario.fields.forEach((field) => {
      const label = document.createElement('label')
      label.className = 'sec-field'
      label.innerHTML = `<span class="sec-field-label">${field.label}</span>`
      const input = document.createElement('input')
      input.type = field.type
      input.value = field.value
      input.dataset.field = field.name
      input.setAttribute('data-testid', `field-${field.name}`)
      label.appendChild(input)
      container.appendChild(label)
    })
  }

  function setScenario(id) {
    const select = $('[data-testid="scenario-select"]')
    if (select) select.value = id

    $$('.sec-scenario-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.scenario === id)
    })

    const scenario = SCENARIOS[id]
    if (!scenario) return

    const owasp = $('[data-testid="scenario-owasp"]')
    const finding = $('[data-testid="finding-text"]')
    const endpoint = $('[data-testid="scenario-endpoint"]')
    const methodEl = $('[data-testid="scenario-method"]')

    if (owasp) owasp.textContent = scenario.owasp
    if (finding) finding.textContent = scenario.finding
    if (methodEl) {
      methodEl.textContent = scenario.method
      methodEl.className = `sec-method sec-method-${scenario.method.toLowerCase()}`
    }
    if (endpoint) {
      endpoint.innerHTML = `<span class="sec-method sec-method-${scenario.method.toLowerCase()}" data-testid="scenario-method">${scenario.method}</span><code>${scenario.label.replace(/^(GET|POST)\s/, '')}</code>`
    }

    renderDynamicFields(scenario)
  }

  function buildRequest(id) {
    const scenario = SCENARIOS[id]
    const opts = { method: scenario.method, headers: { ...(scenario.headers || {}) } }

    if (id === 'sqli') {
      const q = $(`[data-field="q"]`)?.value ?? scenario.query.q
      return { url: `${scenario.path}?${new URLSearchParams({ q })}`, opts }
    }
    if (id === 'xss') {
      const input = $(`[data-field="input"]`)?.value ?? scenario.query.input
      return { url: `${scenario.path}?${new URLSearchParams({ input })}`, opts }
    }
    if (id === 'idor') {
      const noteId = $(`[data-field="id"]`)?.value ?? '102'
      return { url: `/api/security/idor/notes/${encodeURIComponent(noteId)}`, opts }
    }
    if (id === 'auth-bypass') {
      const role = $(`[data-field="xRole"]`)?.value ?? 'admin'
      opts.headers['X-Role'] = role
      return { url: scenario.path, opts }
    }
    if (id === 'csrf') {
      const amount = Number($(`[data-field="amount"]`)?.value ?? scenario.body.amount)
      const to = $(`[data-field="to"]`)?.value ?? scenario.body.to
      opts.headers['Content-Type'] = 'application/json'
      opts.body = JSON.stringify({ amount, to })
      return { url: scenario.path, opts }
    }
    if (id === 'jwt-weak') {
      const token = $(`[data-field="token"]`)?.value ?? ''
      opts.headers.Authorization = `Bearer ${token}`
      return { url: scenario.path, opts }
    }

    return { url: scenario.path, opts }
  }

  async function run() {
    const id = $('[data-testid="scenario-select"]').value
    const output = $('[data-testid="result-output"]')
    const status = $('[data-testid="run-status"]')
    const meta = $('[data-testid="response-meta"]')
    const runBtn = $('[data-testid="run-btn"]')

    if (!SCENARIOS[id] || !output) return

    runBtn.disabled = true
    if (status) status.textContent = 'Running…'

    const t0 = performance.now()
    const { url, opts } = buildRequest(id)

    try {
      const res = await fetch(url, opts)
      const text = await res.text()
      const ms = Math.round(performance.now() - t0)
      let data
      try {
        data = JSON.parse(text)
      } catch {
        data = text
      }
      output.textContent = JSON.stringify({ status: res.status, clientMs: ms, body: data }, null, 2)
      if (status) status.textContent = `${res.status} · ${ms}ms`
      if (meta) meta.textContent = `${opts.method} ${url} · ${res.status}`
      loadStats()
    } catch (err) {
      output.textContent = JSON.stringify({ error: err.message }, null, 2)
      if (status) status.textContent = 'Error'
    } finally {
      runBtn.disabled = false
    }
  }

  $('[data-testid="run-btn"]')?.addEventListener('click', run)
  $('[data-testid="reset-btn"]')?.addEventListener('click', async () => {
    await fetch('/api/security/reset', { method: 'POST' })
    loadStats()
    const status = $('[data-testid="run-status"]')
    if (status) status.textContent = 'Stats reset'
  })

  $('[data-testid="scenario-select"]')?.addEventListener('change', (e) => {
    setScenario(e.target.value)
  })

  $$('.sec-scenario-chip').forEach((chip) => {
    chip.addEventListener('click', () => setScenario(chip.dataset.scenario))
  })

  const params = new URLSearchParams(location.search)
  const initialScenario = params.get('scenario')
  const selectDefault = $('[data-testid="scenario-select"]')?.value || 'sqli'
  setScenario(SCENARIOS[initialScenario] ? initialScenario : selectDefault)
  loadStats()
})()
