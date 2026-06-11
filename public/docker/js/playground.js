(function () {
  const $ = (s) => document.querySelector(s)
  const PRESETS = {
    images: { command: 'IMAGES', args: [] },
    ps: { command: 'PS', args: [] },
    psAll: { command: 'PS', args: ['-a'] },
    logs: { command: 'LOGS', args: ['sandbox-nginx'] },
    runNginx: { command: 'RUN', args: ['nginx:alpine', '--name', 'web', '-p', '9090:80'] },
    composeUp: { command: 'COMPOSE_UP', args: ['qa-stack'] },
    composePs: { command: 'COMPOSE_PS', args: ['qa-stack'] },
    composeDown: { command: 'COMPOSE_DOWN', args: ['qa-stack'] },
    inspect: { command: 'INSPECT', args: ['sandbox-nginx'] },
    exec: { command: 'EXEC', args: ['sandbox-nginx', 'curl', '-f', 'http://localhost/health'] },
  }

  function renderPresets() {
    const el = $('[data-testid="preset-list"]')
    el.innerHTML = Object.entries(PRESETS).map(([k, p]) =>
      `<button type="button" class="btn btn-secondary preset-btn" data-preset="${k}">${p.command}${p.args.length ? ' ' + p.args[0] : ''}</button>`,
    ).join('')
    el.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => {
      const p = PRESETS[b.dataset.preset]
      $('[data-testid="command-select"]').value = p.command
      $('[data-testid="args-input"]').value = JSON.stringify(p.args)
    }))
  }

  async function refreshContainers() {
    const res = await fetch('/api/docker/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command: 'PS', args: ['-a'] }),
    })
    const data = await res.json()
    $('[data-testid="containers-output"]').textContent = JSON.stringify(data.result ?? data, null, 2)
  }

  async function run() {
    const cmd = $('[data-testid="command-select"]').value
    let args = []
    try { args = JSON.parse($('[data-testid="args-input"]').value || '[]') } catch { alert('Invalid args JSON'); return }
    const t0 = performance.now()
    const res = await fetch('/api/docker/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command: cmd, args }),
    })
    const data = await res.json()
    const ms = Math.round(performance.now() - t0)
    $('[data-testid="result-output"]').textContent = JSON.stringify(data, null, 2)
    $('[data-testid="query-status"]').textContent = res.ok ? `OK ${ms}ms` : 'Error'
    if (res.ok) refreshContainers()
  }

  async function loadMeta() {
    const m = await fetch('/api/docker/meta').then((r) => r.json())
    $('[data-testid="meta-bar"]').textContent =
      `In-memory Docker · ${m.commands.length} commands · ${m.images} images · ${m.running}/${m.containers} running · stacks: ${m.composeStacks.join(', ')}`
  }

  $('[data-testid="run-btn"]')?.addEventListener('click', run)
  $('[data-testid="reset-btn"]')?.addEventListener('click', async () => {
    await fetch('/api/docker/reset', { method: 'POST' })
    loadMeta()
    refreshContainers()
    $('[data-testid="result-output"]').textContent = 'Reset to seed data.'
  })

  renderPresets()
  loadMeta()
  refreshContainers()
})()
