(function () {
  const $ = (s) => document.querySelector(s)
  const $$ = (s) => document.querySelectorAll(s)

  let challengeId = null
  let lastCode = null
  let meta = null
  let countdownTimer = null
  let currentStep = 1

  function setOutput(data) {
    const el = $('[data-testid="mfa-output"]')
    if (!el) return
    el.textContent = typeof data === 'string' ? data : JSON.stringify(data, null, 2)
  }

  function setStatus(msg, ok = true) {
    const el = $('[data-testid="mfa-status"]')
    if (!el) return
    el.textContent = msg
    el.dataset.state = ok ? 'ok' : 'error'
  }

  function setStep(step) {
    currentStep = step
    $$('[data-step-panel]').forEach((panel) => {
      const panelStep = Number(panel.dataset.stepPanel)
      panel.classList.toggle('hidden', panelStep !== step)
      panel.classList.toggle('is-active', panelStep === step)
    })
    $$('[data-testid^="flow-step-"]').forEach((item, i) => {
      const stepNum = i + 1
      item.classList.toggle('is-active', stepNum === step)
      item.classList.toggle('is-done', stepNum < step)
    })
  }

  function resetFlow() {
    challengeId = null
    setStep(1)
    $('[data-testid="mfa-code-input"]').value = ''
    $('[data-testid="mfa-token-display"]').textContent = '—'
    setStatus('')
    stopCountdown()
  }

  function stopCountdown() {
    if (countdownTimer) {
      clearInterval(countdownTimer)
      countdownTimer = null
    }
    const badge = $('[data-testid="totp-countdown"]')
    if (badge) {
      badge.textContent = 'TOTP: —'
      badge.className = 'mfa-totp-badge mfa-totp-badge--idle'
    }
  }

  async function updateCountdown() {
    try {
      const data = await fetch('/api/mfa/test-code').then((r) => r.json())
      lastCode = data.code
      const badge = $('[data-testid="totp-countdown"]')
      if (!badge) return
      const secs = data.validForSeconds ?? 0
      badge.textContent = `TOTP: ${data.code} · ${secs}s`
      badge.className = 'mfa-totp-badge'
      if (secs <= 5) badge.classList.add('mfa-totp-badge--urgent')
      else badge.classList.add('mfa-totp-badge--active')
    } catch {
      stopCountdown()
    }
  }

  function startCountdown() {
    stopCountdown()
    updateCountdown()
    countdownTimer = setInterval(updateCountdown, 1000)
  }

  async function loadMeta() {
    meta = await fetch('/api/mfa/meta').then((r) => r.json())
    const bar = $('[data-testid="meta-bar"]')
    if (bar) {
      bar.textContent =
        `TOTP ${meta.digits} digits · ${meta.period}s window · test user: ${meta.demoUser} · ${meta.note}`
    }
    const digitsEl = $('[data-testid="stat-digits-value"]')
    const periodEl = $('[data-testid="stat-period-value"]')
    const secretEl = $('[data-testid="demo-secret"]')
    if (digitsEl) digitsEl.textContent = String(meta.digits)
    if (periodEl) periodEl.textContent = `${meta.period}s`
    if (secretEl && meta.demoSecret) secretEl.textContent = meta.demoSecret
  }

  $('[data-testid="mfa-step1-btn"]')?.addEventListener('click', async () => {
    const email = $('[data-testid="mfa-email"]').value
    const password = $('[data-testid="mfa-password"]').value
    const res = await fetch('/api/mfa/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    setOutput(data)
    if (!res.ok) {
      setStatus(data.error?.message || 'Login failed', false)
      return
    }
    challengeId = data.challengeId
    setStep(2)
    startCountdown()
    setStatus('Step 1 complete — enter TOTP code')
    $('[data-testid="mfa-challenge-msg"]').textContent =
      data.message || 'Enter the 6-digit code from your authenticator app.'
  })

  $('[data-testid="mfa-step2-btn"]')?.addEventListener('click', async () => {
    const code = $('[data-testid="mfa-code-input"]').value.trim()
    if (!challengeId) {
      setStatus('Complete step 1 first', false)
      return
    }
    const res = await fetch('/api/mfa/login/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ challengeId, code }),
    })
    const data = await res.json()
    setOutput(data)
    if (!res.ok) {
      setStatus(data.error?.message || 'Verification failed', false)
      return
    }
    stopCountdown()
    setStep(3)
    $('[data-testid="mfa-token-display"]').textContent = data.token
    setStatus(`Logged in as ${data.user.email}`)
  })

  $('[data-testid="fetch-code-btn"]')?.addEventListener('click', async () => {
    const data = await fetch('/api/mfa/test-code').then((r) => r.json())
    lastCode = data.code
    setOutput(data)
    setStatus(`Test code fetched — valid for ${data.validForSeconds}s`)
  })

  $('[data-testid="fill-code-btn"]')?.addEventListener('click', async () => {
    if (!lastCode) {
      const data = await fetch('/api/mfa/test-code').then((r) => r.json())
      lastCode = data.code
      setOutput(data)
    }
    $('[data-testid="mfa-code-input"]').value = lastCode
    setStatus('Test code filled into input')
  })

  $('[data-testid="copy-output-btn"]')?.addEventListener('click', async () => {
    const text = $('[data-testid="mfa-output"]')?.textContent?.trim()
    if (!text || text === '—') {
      setStatus('Nothing to copy', false)
      return
    }
    await navigator.clipboard.writeText(text)
    setStatus('JSON copied to clipboard')
  })

  $('[data-testid="reset-lab-btn"]')?.addEventListener('click', () => {
    resetFlow()
    setOutput('—')
    setStatus('Login flow reset')
  })

  $('[data-testid="restart-flow-btn"]')?.addEventListener('click', () => {
    resetFlow()
    setStatus('Ready for a new login')
  })

  $('[data-testid="reset-state-btn"]')?.addEventListener('click', async () => {
    const data = await fetch('/api/mfa/reset', { method: 'POST' }).then((r) => r.json())
    setOutput(data)
    resetFlow()
    setStatus('API state reset to seed')
  })

  $('[data-testid="mfa-code-input"]')?.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6)
  })

  loadMeta()
})()
