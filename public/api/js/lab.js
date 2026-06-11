(function () {
  const $ = (sel, root = document) => root.querySelector(sel)
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

  const STORAGE_KEY = 'api-lab-env-local'
  const HISTORY_KEY = 'api-lab-history'
  const MAX_HISTORY = 20

  let meta = null
  let collections = []
  let activeCollectionId = null
  let activeRequestId = null
  let envVars = {}
  let lastResponseHeaders = {}

  function loadEnv() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')
      envVars = { ...getDefaultEnv(), ...saved }
    } catch {
      envVars = getDefaultEnv()
    }
  }

  function saveEnv() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(envVars))
  }

  function getDefaultEnv() {
    const env = meta?.environments?.[0]
    return env ? { ...env.variables } : {
      baseUrl: '',
      email: 'demo@automation.io',
      password: 'Demo123!',
      token: '',
      userId: '1',
    }
  }

  function interpolate(value) {
    if (typeof value !== 'string') return value
    return value.replace(/\{\{(\w+)\}\}/g, (_, key) => (envVars[key] ?? ''))
  }

  function interpolateDeep(input) {
    if (typeof input === 'string') return interpolate(input)
    if (Array.isArray(input)) return input.map(interpolateDeep)
    if (input && typeof input === 'object') {
      return Object.fromEntries(
        Object.entries(input).map(([k, v]) => [k, interpolateDeep(v)]),
      )
    }
    return input
  }

  function getByPath(obj, path) {
    return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj)
  }

  function applyCapture(capture, body) {
    if (!capture || !body || typeof body !== 'object') return
    Object.entries(capture).forEach(([varName, jsonPath]) => {
      const val = getByPath(body, jsonPath)
      if (val !== undefined && val !== null) {
        envVars[varName] = String(val)
      }
    })
    saveEnv()
    renderEnvVars()
  }

  function setStatus(text, type = 'ready') {
    const el = $('[data-testid="run-status"]')
    if (!el) return
    if (type === 'ready' || !text) {
      el.hidden = true
      el.textContent = ''
      return
    }
    el.hidden = false
    el.textContent = text
    el.className = `api-lab-run-status api-run-status--${type}`
  }

  function renderToolbarMeta() {
    const el = $('[data-testid="lab-meta"]')
    if (!el || !meta) return
    el.textContent = `${meta.requestCount} requests · ${meta.collectionCount} collections · same-origin sandbox`
  }

  function setResponseStatus(status, ms) {
    const badge = $('[data-testid="response-status"]')
    const timing = $('[data-testid="response-timing"]')
    if (!badge) return
    if (!status) {
      badge.textContent = '—'
      badge.className = 'api-lab-status-badge api-status-badge--idle'
      if (timing) timing.textContent = ''
      return
    }
    badge.textContent = String(status)
    badge.className = `api-lab-status-badge ${status >= 200 && status < 300 ? 'api-status-badge--ok' : 'api-status-badge--err'}`
    if (timing) timing.textContent = ms != null ? `${ms} ms` : ''
  }

  function formatJson(value) {
    try {
      return JSON.stringify(typeof value === 'string' ? JSON.parse(value) : value, null, 2)
    } catch {
      return typeof value === 'string' ? value : JSON.stringify(value, null, 2)
    }
  }

  function readEditor(testId, fallback = {}) {
    const raw = $(`[data-testid="${testId}"]`)?.value?.trim()
    if (!raw) return fallback
    try {
      return JSON.parse(raw)
    } catch {
      throw new Error(`Invalid JSON in ${testId}`)
    }
  }

  function writeEditor(testId, value) {
    const el = $(`[data-testid="${testId}"]`)
    if (!el) return
    if (value == null || (typeof value === 'object' && !Object.keys(value).length)) {
      el.value = ''
      return
    }
    el.value = formatJson(value)
  }

  function buildUrl(path, query) {
    const base = interpolate(envVars.baseUrl || '')
    let url = interpolate(path)
    if (base && url.startsWith('/')) url = `${base.replace(/\/$/, '')}${url}`
    if (query && Object.keys(query).length) {
      const params = new URLSearchParams(interpolateDeep(query))
      url += `?${params}`
    }
    return url
  }

  async function sendRequest(overrides = {}) {
    const method = overrides.method || $('[data-testid="method-select"]')?.value || 'GET'
    const path = overrides.path || $('[data-testid="url-input"]')?.value || '/health'
    const methodsWithoutParams = ['DELETE']
    const methodsWithoutBody = ['GET', 'HEAD', 'DELETE']
    const query = methodsWithoutParams.includes(method)
      ? {}
      : (overrides.query ?? readEditor('params-editor', {}))
    const headers = overrides.headers ?? readEditor('headers-editor', {})
    const bodyRaw = methodsWithoutBody.includes(method)
      ? null
      : (overrides.body ?? readEditor('body-editor', null))

    const url = buildUrl(path, query)
    const opts = { method, headers: interpolateDeep(headers) }

    if (bodyRaw) {
      opts.body = formatJson(interpolateDeep(bodyRaw))
      if (!opts.headers['Content-Type'] && !opts.headers['content-type']) {
        opts.headers['Content-Type'] = 'application/json'
      }
    }

    setStatus('Sending…', 'run')
    setResponseStatus(null)
    const t0 = performance.now()

    try {
      const res = await fetch(url, opts)
      const ms = Math.round(performance.now() - t0)
      const text = await res.text()
      let body
      try {
        body = text ? JSON.parse(text) : null
      } catch {
        body = text
      }

      lastResponseHeaders = Object.fromEntries(res.headers.entries())
      $('[data-testid="response-body"]').textContent = body != null
        ? (typeof body === 'string' ? body : formatJson(body))
        : '(empty)'
      $('[data-testid="response-headers"]').textContent = formatJson(lastResponseHeaders)
      setResponseStatus(res.status, ms)
      setStatus(`${res.status} · ${ms}ms`, res.ok ? 'ok' : 'err')

      if (overrides.capture) applyCapture(overrides.capture, body)

      pushHistory({ method, path, status: res.status, ms })
      return { ok: res.ok, status: res.status, body, ms }
    } catch (err) {
      const ms = Math.round(performance.now() - t0)
      $('[data-testid="response-body"]').textContent = err.message
      setResponseStatus('ERR', ms)
      setStatus(err.message, 'err')
      return { ok: false, error: err.message, ms }
    }
  }

  function pushHistory(entry) {
    let history = []
    try {
      history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
    } catch { /* ignore */ }
    history.unshift({ ...entry, at: new Date().toISOString() })
    history = history.slice(0, MAX_HISTORY)
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
    renderHistory()
  }

  function renderHistory() {
    const list = $('[data-testid="history-list"]')
    if (!list) return
    let history = []
    try {
      history = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]')
    } catch { /* ignore */ }

    if (!history.length) {
      list.innerHTML = '<li class="api-lab-history-item">No requests yet</li>'
      return
    }

    list.innerHTML = history.map((h) => `
      <li class="api-lab-history-item" data-history-method="${h.method}" data-history-path="${h.path}">
        <span>${h.status}</span> ${h.method} ${h.path} <span>(${h.ms}ms)</span>
      </li>
    `).join('')
  }

  function renderEnvVars() {
    const wrap = $('[data-testid="env-vars"]')
    if (!wrap) return
    const keys = ['baseUrl', 'email', 'password', 'token', 'userId']
    wrap.innerHTML = keys.map((key) => `
      <div class="api-lab-env-row">
        <label for="env-${key}">${key}</label>
        <input id="env-${key}" type="${key === 'password' ? 'password' : 'text'}" data-env-key="${key}" value="${escapeAttr(envVars[key] ?? '')}" />
      </div>
    `).join('')
  }

  function escapeAttr(str) {
    return String(str).replace(/"/g, '&quot;').replace(/</g, '&lt;')
  }

  function syncEnvFromInputs() {
    $$('[data-env-key]').forEach((input) => {
      envVars[input.dataset.envKey] = input.value
    })
    saveEnv()
  }

  function renderCollections() {
    const nav = $('[data-testid="collection-nav"]')
    if (!nav) return

    nav.innerHTML = collections.map((col) => `
      <div class="api-lab-collection-group" data-testid="collection-${col.id}">
        <span class="api-lab-collection-name">${col.name}</span>
        ${col.requests.map((req) => `
          <button type="button" class="api-lab-request-btn${activeCollectionId === col.id && activeRequestId === req.id ? ' is-active' : ''}"
            data-collection="${col.id}" data-request="${req.id}" data-testid="req-${col.id}-${req.id}">
            <span class="api-lab-method-tag api-lab-method-tag--${req.method}">${req.method}</span>
            <span>${req.name}</span>
          </button>
        `).join('')}
      </div>
    `).join('')

    nav.querySelectorAll('.api-lab-request-btn').forEach((btn) => {
      btn.addEventListener('click', () => loadRequest(btn.dataset.collection, btn.dataset.request))
    })
  }

  const TAB_VISIBILITY = {
    GET: { params: true, headers: true, body: false },
    POST: { params: true, headers: true, body: true },
    PUT: { params: true, headers: true, body: true },
    PATCH: { params: true, headers: true, body: true },
    DELETE: { params: false, headers: true, body: false },
  }

  function getPreferredTab(method) {
    const normalized = String(method || 'GET').toUpperCase()
    const visibility = TAB_VISIBILITY[normalized] || TAB_VISIBILITY.GET
    if (visibility.params) return 'params'
    if (visibility.headers) return 'headers'
    return 'body'
  }

  function activateRequestTab(name) {
    $$('.api-lab-tab').forEach((tab) => {
      if (tab.hidden) return
      const active = tab.dataset.tab === name
      tab.classList.toggle('is-active', active)
      tab.setAttribute('aria-selected', active ? 'true' : 'false')
    })
    $$('.api-lab-tab-panel').forEach((panel) => {
      const available = !panel.hidden
      const active = available && panel.dataset.panel === name
      panel.classList.toggle('is-active', active)
    })
  }

  function syncRequestTabs(method, { preferParams = false } = {}) {
    const normalized = String(method || 'GET').toUpperCase()
    const visibility = TAB_VISIBILITY[normalized] || TAB_VISIBILITY.GET

    $$('.api-lab-tab').forEach((tab) => {
      const tabName = tab.dataset.tab
      const show = visibility[tabName] ?? true
      tab.hidden = !show
      if (!show) {
        tab.classList.remove('is-active')
        tab.setAttribute('aria-selected', 'false')
      }
    })

    $$('.api-lab-tab-panel').forEach((panel) => {
      const show = visibility[panel.dataset.panel] ?? true
      panel.hidden = !show
      panel.classList.remove('is-active')
    })

    let tabName
    if (preferParams) {
      tabName = getPreferredTab(normalized)
    } else {
      const current = $('.api-lab-tab.is-active:not([hidden])')
      tabName = current && visibility[current.dataset.tab]
        ? current.dataset.tab
        : getPreferredTab(normalized)
    }
    activateRequestTab(tabName)
  }

  function applyMethodSelectStyle(method, options = {}) {
    const select = $('[data-testid="method-select"]')
    if (!select) return
    select.classList.remove(
      'api-lab-method-select--GET',
      'api-lab-method-select--POST',
      'api-lab-method-select--PUT',
      'api-lab-method-select--PATCH',
      'api-lab-method-select--DELETE',
    )
    const normalized = String(method || 'GET').toUpperCase()
    if (['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].includes(normalized)) {
      select.classList.add(`api-lab-method-select--${normalized}`)
    }
    syncRequestTabs(normalized, options)
  }

  function initMethodSelect() {
    const select = $('[data-testid="method-select"]')
    if (!select) return
    applyMethodSelectStyle(select.value, { preferParams: true })
    select.addEventListener('change', () => applyMethodSelectStyle(select.value))
  }

  async function loadRequest(collectionId, requestId) {
    activeCollectionId = collectionId
    activeRequestId = requestId
    renderCollections()

    const res = await fetch(`/api/api-lab/collections/${collectionId}/requests/${requestId}`)
    if (!res.ok) {
      setStatus('Failed to load request', 'err')
      return
    }
    const req = await res.json()

    $('[data-testid="request-name"]').textContent = req.name
    $('[data-testid="request-desc"]').textContent = req.description || ''
    $('[data-testid="method-select"]').value = req.method
    applyMethodSelectStyle(req.method, { preferParams: true })
    $('[data-testid="url-input"]').value = req.path

    writeEditor('params-editor', req.query || {})
    writeEditor('headers-editor', req.headers || {})
    writeEditor('body-editor', req.body ?? null)

    state.currentCapture = req.capture || null
    setStatus('')
    setResponseStatus(null)
    $('[data-testid="response-body"]').textContent = 'Send a request to see the response.'
  }

  const state = { currentCapture: null }

  async function runCurrentRequest() {
    syncEnvFromInputs()
    return sendRequest({ capture: state.currentCapture })
  }

  async function runCollection() {
    syncEnvFromInputs()
    setStatus('Running collection…', 'run')

    for (const col of collections) {
      for (const reqSummary of col.requests) {
        const res = await fetch(`/api/api-lab/collections/${col.id}/requests/${reqSummary.id}`)
        if (!res.ok) continue
        const req = await res.json()
        await loadRequest(col.id, req.id)
        await sendRequest({
          method: req.method,
          path: req.path,
          query: req.query,
          headers: req.headers,
          body: req.body,
          capture: req.capture,
        })
        await new Promise((r) => setTimeout(r, 150))
      }
    }

    setStatus('Collection finished', 'ok')
  }

  function initTabs() {
    $$('.api-lab-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        if (tab.hidden) return
        activateRequestTab(tab.dataset.tab)
      })
    })

    $$('.api-lab-res-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const name = tab.dataset.resTab
        $$('.api-lab-res-tab').forEach((t) => t.classList.toggle('is-active', t === tab))
        $('[data-testid="response-body"]').hidden = name !== 'body'
        $('[data-testid="response-headers"]').hidden = name !== 'headers'
      })
    })
  }

  async function init() {
    try {
      const [metaRes, colRes] = await Promise.all([
        fetch('/api/api-lab/meta'),
        fetch('/api/api-lab/collections'),
      ])
      if (!metaRes.ok || !colRes.ok) throw new Error('Failed to load lab data')
      meta = await metaRes.json()
      collections = await colRes.json()
    } catch (err) {
      setStatus(err.message, 'err')
      return
    }

    loadEnv()
    renderToolbarMeta()
    renderEnvVars()
    renderCollections()
    renderHistory()
    initTabs()
    initMethodSelect()

    const first = collections[0]?.requests[0]
    if (first) await loadRequest(collections[0].id, first.id)

    $('[data-testid="send-btn"]')?.addEventListener('click', () => runCurrentRequest())
    $('[data-testid="run-collection-btn"]')?.addEventListener('click', () => runCollection())
    $('[data-testid="clear-history-btn"]')?.addEventListener('click', () => {
      localStorage.removeItem(HISTORY_KEY)
      renderHistory()
    })
    $('[data-testid="save-env-btn"]')?.addEventListener('click', () => {
      syncEnvFromInputs()
      setStatus('Variables saved', 'ok')
    })

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        e.preventDefault()
        runCurrentRequest()
      }
    })
  }

  document.addEventListener('DOMContentLoaded', init)
})()
