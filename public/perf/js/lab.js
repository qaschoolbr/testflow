(function () {
  const $ = (s) => document.querySelector(s)
  const $$ = (s) => [...document.querySelectorAll(s)]

  const SCENARIOS = {
    delay: { method: 'GET', path: '/api/perf/delay', query: { ms: 500 }, label: 'GET /api/perf/delay?ms=500' },
    payload: { method: 'GET', path: '/api/perf/payload', query: { size: 2048 }, label: 'GET /api/perf/payload?size=2048' },
    spike: { method: 'GET', path: '/api/perf/spike', query: { probability: 0.5 }, label: 'GET /api/perf/spike?probability=0.5' },
    paged: { method: 'GET', path: '/api/perf/paged', query: { page: 1, pageSize: 20 }, label: 'GET /api/perf/paged?page=1&pageSize=20' },
    concurrent: { method: 'POST', path: '/api/perf/concurrent', body: { workers: 3, iterations: 5 }, label: 'POST /api/perf/concurrent' },
    chunked: { method: 'GET', path: '/api/perf/chunked', query: { chunks: 5, chunkSize: 256 }, label: 'GET /api/perf/chunked?chunks=5&chunkSize=256' },
  }

  function formatBytes(bytes) {
    const n = Number(bytes) || 0
    if (n === 0) return '0 B'
    const units = ['B', 'KB', 'MB', 'GB']
    const i = Math.min(Math.floor(Math.log(n) / Math.log(1024)), units.length - 1)
    const value = n / 1024 ** i
    return `${i === 0 ? value : value.toFixed(1)} ${units[i]}`
  }

  function formatStartedAt(iso) {
    const date = new Date(iso)
    if (Number.isNaN(date.getTime())) return iso
    return date.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  }

  function renderStats(meta) {
    const s = meta.stats
    const requests = $('[data-testid="stats-requests"]')
    const bytes = $('[data-testid="stats-bytes"]')
    const started = $('[data-testid="stats-started"] time')
    if (requests) requests.textContent = String(s.totalRequests)
    if (bytes) bytes.textContent = formatBytes(s.totalBytesSent)
    if (started) {
      started.dateTime = s.startedAt
      started.textContent = formatStartedAt(s.startedAt)
    }
  }

  function showStatsError(message) {
    const bar = $('[data-testid="stats-bar"]')
    if (!bar) return
    bar.innerHTML = `<div class="perf-stats-inner perf-stats-inner--error"><p>${message}</p></div>`
  }

  async function loadStats() {
    const bar = $('[data-testid="stats-bar"]')
    if (!bar) return
    try {
      const m = await fetch('/api/perf/meta').then((r) => r.json())
      renderStats(m)
    } catch {
      showStatsError('Unable to load stats from /api/perf/meta')
    }
  }

  function setScenario(id) {
    const select = $('[data-testid="scenario-select"]')
    if (select) select.value = id

    $$('.perf-scenario-chip').forEach((chip) => {
      chip.classList.toggle('is-active', chip.dataset.scenario === id)
    })

    const scenario = SCENARIOS[id]
    const endpoint = $('[data-testid="scenario-endpoint"]')
    const methodEl = $('[data-testid="scenario-method"]')
    if (!scenario || !endpoint) return

    if (methodEl) {
      methodEl.textContent = scenario.method
      methodEl.className = `perf-method perf-method-${scenario.method.toLowerCase()}`
    }

    endpoint.innerHTML = `<span class="perf-method perf-method-${scenario.method.toLowerCase()}" data-testid="scenario-method">${scenario.method}</span><code>${scenario.label.replace(/^(GET|POST)\s/, '')}</code>`
  }

  async function run() {
    const id = $('[data-testid="scenario-select"]').value
    const s = SCENARIOS[id]
    const status = $('[data-testid="run-status"]')
    const output = $('[data-testid="result-output"]')
    const runBtn = $('[data-testid="run-btn"]')

    if (!s || !output) return

    runBtn.disabled = true
    if (status) status.textContent = 'Running…'

    const t0 = performance.now()
    let url = s.path
    if (s.query) url += `?${new URLSearchParams(s.query)}`

    const opts = { method: s.method }
    if (s.body) {
      opts.headers = { 'Content-Type': 'application/json' }
      opts.body = JSON.stringify(s.body)
    }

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
    await fetch('/api/perf/reset', { method: 'POST' })
    loadStats()
    const status = $('[data-testid="run-status"]')
    if (status) status.textContent = 'Stats reset'
  })

  $('[data-testid="scenario-select"]')?.addEventListener('change', (e) => {
    setScenario(e.target.value)
  })

  $$('.perf-scenario-chip').forEach((chip) => {
    chip.addEventListener('click', () => setScenario(chip.dataset.scenario))
  })

  setScenario($('[data-testid="scenario-select"]')?.value || 'delay')
  loadStats()
})()
