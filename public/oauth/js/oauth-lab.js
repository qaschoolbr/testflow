(function () {
  const STORAGE_KEY = 'sandbox-oauth-lab'
  const state = loadState()

  const els = {
    grantSelect: document.querySelector('[data-testid="grant-select"]'),
    clientSelect: document.querySelector('[data-testid="client-select"]'),
    scopeInput: document.querySelector('[data-testid="scope-input"]'),
    usernameInput: document.querySelector('[data-testid="username-input"]'),
    passwordInput: document.querySelector('[data-testid="password-input"]'),
    pkceToggle: document.querySelector('[data-testid="pkce-toggle"]'),
    runBtn: document.querySelector('[data-testid="run-flow-btn"]'),
    authCodeBtn: document.querySelector('[data-testid="start-auth-code-btn"]'),
    protectedBtn: document.querySelector('[data-testid="call-protected-btn"]'),
    introspectBtn: document.querySelector('[data-testid="introspect-btn"]'),
    userinfoBtn: document.querySelector('[data-testid="userinfo-btn"]'),
    resetBtn: document.querySelector('[data-testid="reset-lab-btn"]'),
    tokenOutput: document.querySelector('[data-testid="token-output"]'),
    responseOutput: document.querySelector('[data-testid="response-output"]'),
    tokenDisplay: document.querySelector('[data-testid="active-token-display"]'),
    status: document.querySelector('[data-testid="lab-status"]'),
    clientMeta: document.querySelector('[data-testid="client-meta"]'),
  }

  let meta = null
  let pkceVerifier = null

  init()

  async function init() {
    try {
      meta = await fetchJson('/api/oauth/meta')
      populateClients()
      applyState()
      handleCallbackParams()
      updateTokenDisplay()
    } catch (err) {
      setStatus('err', err.message)
    }
  }

  function loadState() {
    try {
      return JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}')
    } catch {
      return {}
    }
  }

  function saveState() {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    updateTokenDisplay()
  }

  function populateClients() {
    if (!meta?.clients) return
    els.clientSelect.innerHTML = meta.clients.map((c) =>
      `<option value="${c.clientId}">${c.name} (${c.tokenType})</option>`,
    ).join('')
    els.usernameInput.value = meta.demoUser?.email || ''
    els.passwordInput.value = meta.demoUser?.password || ''
    onClientChange()
  }

  function applyState() {
    if (state.clientId) els.clientSelect.value = state.clientId
    if (state.grantType) els.grantSelect.value = state.grantType
    if (state.scope) els.scopeInput.value = state.scope
    if (state.tokenResponse) {
      els.tokenOutput.textContent = JSON.stringify(state.tokenResponse, null, 2)
    }
    if (state.lastResponse) {
      els.responseOutput.textContent = JSON.stringify(state.lastResponse, null, 2)
    }
    onClientChange()
  }

  function getSelectedClient() {
    return meta?.clients?.find((c) => c.clientId === els.clientSelect.value)
  }

  function onClientChange() {
    const client = getSelectedClient()
    if (!client) return
    els.scopeInput.value = client.scopes.join(' ')
    els.pkceToggle.checked = !!client.pkceRequired
    els.pkceToggle.disabled = client.pkceRequired
    els.clientMeta.textContent = `Grants: ${client.grantTypes.join(', ')} · Token: ${client.tokenType}${client.pkceRequired ? ' · PKCE required' : ''}`
    state.clientId = client.clientId
    saveState()
  }

  function handleCallbackParams() {
    const params = new URLSearchParams(window.location.search)
    const code = params.get('code')
    if (!code) return
    state.authCode = code
    state.pkceVerifier = sessionStorage.getItem('sandbox-oauth-pkce-verifier')
    saveState()
    setStatus('ok', 'Authorization code received — exchange it below')
    els.grantSelect.value = 'authorization_code'
    window.history.replaceState({}, '', '/oauth/lab.html')
  }

  function updateTokenDisplay() {
    const token = state.tokenResponse?.access_token
    if (!token) {
      els.tokenDisplay.innerHTML = '<span>No active token — run a flow first</span>'
      return
    }
    const type = state.tokenResponse.token_type || 'Bearer'
    const format = state.tokenResponse.token_format || state.selectedTokenType || 'unknown'
    els.tokenDisplay.innerHTML = `
      <strong>Active token</strong> (${format}, ${type})
      <code data-testid="active-token-value">${token}</code>
    `
  }

  function setStatus(kind, msg) {
    els.status.className = `oauth-status oauth-status--${kind}`
    els.status.textContent = msg
  }

  async function fetchJson(url, options) {
    const res = await fetch(url, options)
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      const msg = data.error_description || data.error?.message || data.error || res.statusText
      throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg))
    }
    return data
  }

  function buildAuthHeaders(tokenResponse) {
    const token = tokenResponse?.access_token
    const format = tokenResponse?.token_format || getSelectedClient()?.tokenType
    if (format === 'api_key') {
      return { 'X-API-Key': token }
    }
    return { Authorization: `Bearer ${token}` }
  }

  els.clientSelect?.addEventListener('change', onClientChange)
  els.grantSelect?.addEventListener('change', () => {
    state.grantType = els.grantSelect.value
    saveState()
  })

  els.runBtn?.addEventListener('click', async () => {
    const grant = els.grantSelect.value
    const client = getSelectedClient()
    if (!client) return

    setStatus('ready', 'Running…')
    state.grantType = grant
    state.clientId = client.clientId
    state.scope = els.scopeInput.value

    try {
      let body
      if (grant === 'authorization_code') {
        if (!state.authCode) throw new Error('No authorization code — start auth code flow first')
        body = {
          grant_type: 'authorization_code',
          code: state.authCode,
          client_id: client.clientId,
          redirect_uri: 'http://localhost:5050/oauth/lab.html',
        }
        if (client.hasSecret) body.client_secret = getClientSecret(client.clientId)
        if (state.pkceVerifier) body.code_verifier = state.pkceVerifier
      } else if (grant === 'client_credentials') {
        body = {
          grant_type: 'client_credentials',
          client_id: client.clientId,
          client_secret: getClientSecret(client.clientId),
          scope: els.scopeInput.value,
        }
      } else if (grant === 'refresh_token') {
        if (!state.tokenResponse?.refresh_token) throw new Error('No refresh_token — obtain tokens first')
        body = {
          grant_type: 'refresh_token',
          refresh_token: state.tokenResponse.refresh_token,
          client_id: client.clientId,
          client_secret: getClientSecret(client.clientId),
        }
      } else if (grant === 'password') {
        body = {
          grant_type: 'password',
          username: els.usernameInput.value,
          password: els.passwordInput.value,
          client_id: client.clientId,
          client_secret: getClientSecret(client.clientId),
          scope: els.scopeInput.value,
        }
      } else {
        throw new Error('Unknown grant type')
      }

      const tokenResponse = await fetchJson('/oauth/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      state.tokenResponse = tokenResponse
      state.selectedTokenType = client.tokenType
      state.authCode = null
      els.tokenOutput.textContent = JSON.stringify(tokenResponse, null, 2)
      setStatus('ok', `Token issued (${client.tokenType})`)
      saveState()
    } catch (err) {
      setStatus('err', err.message)
    }
  })

  els.authCodeBtn?.addEventListener('click', async () => {
    const client = getSelectedClient()
    if (!client) return

    const redirectUri = 'http://localhost:5050/oauth/lab.html'
    const scope = els.scopeInput.value || client.scopes.join(' ')
    const stateParam = crypto.randomUUID()
    sessionStorage.setItem('sandbox-oauth-state', stateParam)

    const params = new URLSearchParams({
      client_id: client.clientId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope,
      state: stateParam,
    })

    if (els.pkceToggle.checked || client.pkceRequired) {
      pkceVerifier = generateVerifier()
      sessionStorage.setItem('sandbox-oauth-pkce-verifier', pkceVerifier)
      state.pkceVerifier = pkceVerifier
      params.set('code_challenge', await sha256Base64Url(pkceVerifier))
      params.set('code_challenge_method', 'S256')
    }

    window.location.href = `/oauth/authorize.html?${params}`
  })

  els.protectedBtn?.addEventListener('click', async () => {
    if (!state.tokenResponse?.access_token) {
      setStatus('err', 'No access token')
      return
    }
    try {
      const headers = buildAuthHeaders(state.tokenResponse)
      const data = await fetchJson('/api/oauth/protected', { headers })
      state.lastResponse = data
      els.responseOutput.textContent = JSON.stringify(data, null, 2)
      setStatus('ok', 'Protected resource OK')
      saveState()
    } catch (err) {
      setStatus('err', err.message)
    }
  })

  els.userinfoBtn?.addEventListener('click', async () => {
    if (!state.tokenResponse?.access_token) {
      setStatus('err', 'No access token')
      return
    }
    try {
      const headers = buildAuthHeaders(state.tokenResponse)
      const data = await fetchJson('/api/oauth/userinfo', { headers })
      state.lastResponse = data
      els.responseOutput.textContent = JSON.stringify(data, null, 2)
      setStatus('ok', 'Userinfo OK')
      saveState()
    } catch (err) {
      setStatus('err', err.message)
    }
  })

  els.introspectBtn?.addEventListener('click', async () => {
    if (!state.tokenResponse?.access_token) {
      setStatus('err', 'No access token')
      return
    }
    try {
      const data = await fetchJson('/api/oauth/introspect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: state.tokenResponse.access_token }),
      })
      state.lastResponse = data
      els.responseOutput.textContent = JSON.stringify(data, null, 2)
      setStatus('ok', data.active ? 'Token active' : 'Token inactive')
      saveState()
    } catch (err) {
      setStatus('err', err.message)
    }
  })

  els.resetBtn?.addEventListener('click', () => {
    sessionStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem('sandbox-oauth-pkce-verifier')
    sessionStorage.removeItem('sandbox-oauth-state')
    state.authCode = null
    state.tokenResponse = null
    state.lastResponse = null
    els.tokenOutput.textContent = 'Run a grant flow to see token response.'
    els.responseOutput.textContent = 'Call protected resource, userinfo, or introspect.'
    updateTokenDisplay()
    setStatus('ready', 'Lab reset')
  })

  function getClientSecret(clientId) {
    const secrets = {
      'sandbox-web': 'web-secret-demo',
      'sandbox-service': 'service-secret-demo',
      'sandbox-legacy': 'legacy-secret-demo',
      'sandbox-mobile': 'mobile-secret-demo',
    }
    return secrets[clientId] || ''
  }

  function generateVerifier() {
    const arr = new Uint8Array(32)
    crypto.getRandomValues(arr)
    return btoa(String.fromCharCode(...arr)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }

  async function sha256Base64Url(verifier) {
    const data = new TextEncoder().encode(verifier)
    const hash = await crypto.subtle.digest('SHA-256', data)
    return btoa(String.fromCharCode(...new Uint8Array(hash))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  }
})()
