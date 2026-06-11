(function () {
  const $ = (s) => document.querySelector(s)
  let socket = null
  let clientId = null
  let reconnectTimer = null
  let messageCount = 0

  const logEl = $('[data-testid="message-log"]')
  const statusEl = $('[data-testid="connection-status"]')
  const clientIdEl = $('[data-testid="client-id"]')
  const countEl = $('[data-testid="message-count"]')

  const PRESETS = {
    ping: { type: 'ping' },
    echo: { type: 'echo', payload: 'hello from lab' },
    delay: { type: 'delay_echo', payload: 'slow response', delayMs: 2000 },
    subscribe: { type: 'subscribe', room: 'orders' },
    publish: { type: 'publish', room: 'orders', payload: { event: 'order.created', id: 'ord-99' } },
  }

  function wsUrl() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:'
    const room = $('[data-testid="room-input"]').value.trim()
    let url = `${proto}//${location.host}/ws/api`
    if (room) url += `?room=${encodeURIComponent(room)}`
    return url
  }

  function log(text, kind = 'sys') {
    const entry = document.createElement('div')
    entry.className = `ws-log-entry ws-log-entry--${kind}`
    entry.dataset.testid = `log-entry-${Date.now()}`
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${text}`
    logEl.prepend(entry)
  }

  function setStatus(connected) {
    statusEl.innerHTML = connected
      ? '<span class="ws-status-dot ws-status-dot--connected"></span>Connected'
      : '<span class="ws-status-dot ws-status-dot--disconnected"></span>Disconnected'
    statusEl.dataset.testid = connected ? 'ws-status-connected' : 'ws-status-disconnected'
    $('[data-testid="connect-btn"]').disabled = connected
    $('[data-testid="disconnect-btn"]').disabled = !connected
    $('[data-testid="send-btn"]').disabled = !connected
  }

  function connect() {
    if (socket?.readyState === WebSocket.OPEN) return
    const url = wsUrl()
    log(`Connecting to ${url}`, 'sys')
    socket = new WebSocket(url)

    socket.addEventListener('open', () => {
      setStatus(true)
      log('Connection opened', 'sys')
      if ($('[data-testid="auto-reconnect"]').checked) clearTimeout(reconnectTimer)
    })

    socket.addEventListener('message', (ev) => {
      messageCount++
      countEl.textContent = String(messageCount)
      try {
        const data = JSON.parse(ev.data)
        if (data.type === 'welcome') {
          clientId = data.clientId
          clientIdEl.textContent = clientId
        }
        log(`← ${ev.data}`, 'in')
      } catch {
        log(`← ${ev.data}`, 'in')
      }
    })

    socket.addEventListener('close', (ev) => {
      setStatus(false)
      clientIdEl.textContent = '—'
      log(`Connection closed (code ${ev.code})`, 'sys')
      if ($('[data-testid="auto-reconnect"]').checked) {
        reconnectTimer = setTimeout(connect, 2000)
        log('Auto-reconnect in 2s…', 'sys')
      }
    })

    socket.addEventListener('error', () => log('WebSocket error', 'err'))
  }

  function disconnect() {
    clearTimeout(reconnectTimer)
    $('[data-testid="auto-reconnect"]').checked = false
    socket?.close()
  }

  function sendRaw(text) {
    if (socket?.readyState !== WebSocket.OPEN) {
      log('Not connected', 'err')
      return
    }
    socket.send(text)
    log(`→ ${text}`, 'out')
  }

  function sendPayload(obj) {
    sendRaw(JSON.stringify(obj))
  }

  function renderPresets() {
    const el = $('[data-testid="preset-list"]')
    el.innerHTML = Object.entries(PRESETS).map(([k, p]) =>
      `<button type="button" class="btn btn-secondary" style="font-size:.78rem" data-preset="${k}" data-testid="preset-${k}">${k}</button>`,
    ).join('')
    el.querySelectorAll('[data-preset]').forEach((b) => {
      b.addEventListener('click', () => {
        $('[data-testid="message-input"]').value = JSON.stringify(PRESETS[b.dataset.preset], null, 2)
      })
    })
  }

  async function loadMeta() {
    const m = await fetch('/api/ws/meta').then((r) => r.json())
    $('[data-testid="endpoint-display"]').textContent = m.endpoint
    $('[data-testid="meta-bar"]').textContent =
      `Active: ${m.activeConnections} · Total connections: ${m.totalConnections} · Messages: ${m.totalMessages}`
  }

  $('[data-testid="connect-btn"]')?.addEventListener('click', connect)
  $('[data-testid="disconnect-btn"]')?.addEventListener('click', disconnect)
  $('[data-testid="send-btn"]')?.addEventListener('click', () => {
    const raw = $('[data-testid="message-input"]').value.trim()
    try {
      JSON.parse(raw)
      sendRaw(raw)
    } catch {
      log('Invalid JSON in message input', 'err')
    }
  })
  $('[data-testid="clear-log-btn"]')?.addEventListener('click', () => {
    logEl.innerHTML = ''
    messageCount = 0
    countEl.textContent = '0'
  })

  renderPresets()
  loadMeta()
  setStatus(false)
})()
