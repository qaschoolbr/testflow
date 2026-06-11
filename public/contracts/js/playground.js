(function () {
  const $ = (s) => document.querySelector(s)

  async function api(path, opts = {}) {
    const res = await fetch(path, opts)
    const data = await res.json().catch(() => ({}))
    return { ok: res.ok, data, status: res.status }
  }

  async function loadMeta() {
    const { data } = await api('/api/contracts/meta')
    $('[data-testid="meta-bar"]').textContent =
      `Pact broker sim · ${data.pactCount} pacts · consumers: ${data.consumers.join(', ')}`
  }

  async function loadPacts() {
    const { data } = await api('/api/contracts/pacts')
    $('[data-testid="pacts-output"]').textContent = JSON.stringify(data, null, 2)
  }

  async function verify() {
    const consumer = $('[data-testid="consumer-input"]').value.trim()
    const provider = $('[data-testid="provider-input"]').value.trim()
    const t0 = performance.now()
    const { ok, data } = await api('/api/contracts/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ consumer, provider }),
    })
    $('[data-testid="result-output"]').textContent = JSON.stringify(data, null, 2)
    $('[data-testid="query-status"]').textContent = ok ? `Verified ${Math.round(performance.now() - t0)}ms` : 'Error'
  }

  $('[data-testid="verify-btn"]')?.addEventListener('click', verify)
  $('[data-testid="list-btn"]')?.addEventListener('click', loadPacts)
  $('[data-testid="reset-btn"]')?.addEventListener('click', async () => {
    await api('/api/contracts/reset', { method: 'POST' })
    loadMeta()
    loadPacts()
    $('[data-testid="result-output"]').textContent = 'Reset to seed pacts.'
  })
  $('[data-testid="v1-btn"]')?.addEventListener('click', async () => {
    const { data } = await api('/api/contracts/users/v1')
    $('[data-testid="result-output"]').textContent = JSON.stringify(data, null, 2)
  })
  $('[data-testid="v2-btn"]')?.addEventListener('click', async () => {
    const { data } = await api('/api/contracts/users/v2')
    $('[data-testid="result-output"]').textContent = JSON.stringify(data, null, 2)
  })
  $('[data-testid="diff-btn"]')?.addEventListener('click', async () => {
    const { data } = await api('/api/contracts/users/diff')
    $('[data-testid="result-output"]').textContent = JSON.stringify(data, null, 2)
  })

  loadMeta()
  loadPacts()
})()
