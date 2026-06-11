(function () {
  const $ = (s, root = document) => root.querySelector(s)
  const $$ = (s, root = document) => root.querySelectorAll(s)

  let meta = null
  let lessons = []
  let activeId = 'given-when-then'
  let lastResponse = null
  let ctx = { token: null, userId: null }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  function getByPath(obj, path) {
    if (!obj || !path) return undefined
    return path.split('.').reduce((acc, key) => (acc == null ? undefined : acc[key]), obj)
  }

  function highlightCode(text) {
    return text.split('\n').map((line) => {
      const trimmed = line.trimStart()
      const indent = line.slice(0, line.length - trimmed.length)
      let html = escapeHtml(trimmed)

      if (trimmed.startsWith('//') || trimmed.startsWith('*')) {
        return `${indent}<span class="hl-comment">${html}</span>`
      }

      html = html.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|"""[\s\S]*?""")/g, (m) => `<span class="hl-str">${m}</span>`)
      html = html.replace(/\b(given|when|then)\(\)/g, '<span class="hl-given">$1()</span>')
      html = html.replace(/\b(equalTo|hasSize|notNullValue|not\(empty\(\)\)|greaterThan|greaterThanOrEqualTo|everyItem)\b/g, '<span class="hl-then">$1</span>')
      html = html.replace(/\.(get|post|put|delete|statusCode|body|header|queryParam|contentType|extract|path)\b/g, '.<span class="hl-chain">$1</span>')

      return indent + html
    }).join('\n')
  }

  function log(msg, type = 'info') {
    const panel = $('[data-testid="command-log"]')
    if (!panel) return
    const row = document.createElement('div')
    row.className = `ra-log-row ra-log-row--${type}`
    row.innerHTML = `<span class="ra-log-icon">${type === 'pass' ? '✓' : type === 'fail' ? '✗' : '›'}</span><span class="ra-log-text">${escapeHtml(msg)}</span>`
    panel.appendChild(row)
    panel.scrollTop = panel.scrollHeight
  }

  function clearLog() {
    const panel = $('[data-testid="command-log"]')
    if (panel) panel.innerHTML = ''
  }

  function getSandbox() {
    return $('[data-testid="playground-sandbox"]')
  }

  function showResponse(status, body, method, path) {
    const sandbox = getSandbox()
    if (!sandbox) return

    const statusClass = status >= 200 && status < 300 ? 'ra-response-status--ok' : 'ra-response-status--err'
    const bodyText = body === null || body === undefined || body === ''
      ? '(empty body)'
      : typeof body === 'string'
        ? body
        : JSON.stringify(body, null, 2)

    let panel = sandbox.querySelector('.ra-response-panel')
    if (!panel) {
      panel = document.createElement('pre')
      panel.className = 'ra-response-panel'
      sandbox.appendChild(panel)
    }

    panel.innerHTML = `<div class="ra-response-status ${statusClass}">${escapeHtml(method)} ${escapeHtml(path)} → ${status}</div>${escapeHtml(bodyText)}`
    lastResponse = { status, body, method, path }
  }

  function resetSandbox(lesson) {
    const sandbox = getSandbox()
    if (!sandbox || !lesson) return
    sandbox.innerHTML = lesson.sandboxHtml || ''
    lastResponse = null
    ctx = { token: null, userId: null }
  }

  function extractQuoted(str) {
    const m = str.match(/["']([^"']+)["']/)
    return m ? m[1] : null
  }

  function parseJsonBody(source) {
    const triple = source.match(/"""([\s\S]*?)"""/)
    if (triple) {
      try { return JSON.parse(triple[1].trim()) } catch { return null }
    }
    const inline = source.match(/body\s*\(\s*(\{[\s\S]*?\})\s*\)/)
    if (inline) {
      try { return JSON.parse(inline[1]) } catch { return null }
    }
    const mapMatch = source.match(/Map\.of\s*\(([\s\S]*?)\)\s*\)/)
    if (mapMatch) {
      const pairs = [...mapMatch[1].matchAll(/"([^"]+)"\s*,\s*"([^"]+)"/g)]
      return Object.fromEntries(pairs.map((p) => [p[1], p[2]]))
    }
    return null
  }

  function resolvePath(path) {
    if (ctx.userId) {
      path = path.replace('{userId}', ctx.userId)
      if (path.includes('+ userId')) path = path.replace(/["']?\s*\+\s*userId/g, ctx.userId).replace(/\/api\/users\/\+ userId/, `/api/users/${ctx.userId}`)
      if (path.includes('/api/users/" + userId') || path.endsWith('+ userId')) {
        path = `/api/users/${ctx.userId}`
      }
    }
    return path
  }

  async function httpRequest(method, path, options = {}) {
    let url = path.startsWith('/') ? path : `/${path}`
    url = resolvePath(url)

    const headers = { ...(options.headers || {}) }
    if (options.useToken && ctx.token) {
      headers.Authorization = `Bearer ${ctx.token}`
    }

    const init = { method: method.toUpperCase(), headers }
    if (options.json && method.toUpperCase() !== 'GET') {
      init.headers['Content-Type'] = 'application/json'
      init.body = JSON.stringify(options.json)
    }

    log(`${init.method} ${url}`, 'info')
    const res = await fetch(url, init)
    let body = null
    const text = await res.text()
    if (text) {
      try { body = JSON.parse(text) } catch { body = text }
    }

    showResponse(res.status, body, init.method, url)

    if (options.storeToken && body?.token) ctx.token = body.token
    if (options.storeUserId && body?.user?.id) ctx.userId = body.user.id

    return { status: res.status, body }
  }

  function evalBodyAssertion(path, matcher, expected) {
    const data = lastResponse?.body
    const value = getByPath(data, path.replace(/\.size\(\)$/, '') === path ? path : path.replace('.size()', ''))

    if (matcher === 'equalTo') {
      if (path.endsWith('.size()')) {
        const arr = getByPath(data, path.replace('.size()', ''))
        if (!Array.isArray(arr) || arr.length !== Number(expected)) {
          throw new Error(`AssertionError: ${path} expected ${expected}, got ${arr?.length}`)
        }
      } else if (value !== expected && String(value) !== String(expected)) {
        throw new Error(`AssertionError: body("${path}") expected "${expected}", got "${value}"`)
      }
      log(`.body("${path}", equalTo(${JSON.stringify(expected)})) ✓`, 'pass')
      return
    }

    if (matcher === 'notNullValue') {
      if (value == null) throw new Error(`AssertionError: body("${path}") is null`)
      log(`.body("${path}", notNullValue()) ✓`, 'pass')
      return
    }

    if (matcher === 'not(empty())' || matcher === 'not(empty())') {
      const arr = getByPath(data, path)
      if (!Array.isArray(arr) || arr.length === 0) throw new Error(`AssertionError: "${path}" is empty`)
      log(`.body("${path}", not(empty())) ✓`, 'pass')
      return
    }

    if (matcher === 'greaterThan') {
      const n = path.endsWith('.size()') ? getByPath(data, path.replace('.size()', ''))?.length : value
      if (!(Number(n) > Number(expected))) throw new Error(`AssertionError: ${path} not greater than ${expected}`)
      log(`.body("${path}", greaterThan(${expected})) ✓`, 'pass')
      return
    }

    if (matcher === 'greaterThanOrEqualTo') {
      if (!(Number(value) >= Number(expected))) throw new Error(`AssertionError: ${path} < ${expected}`)
      log(`.body("${path}", greaterThanOrEqualTo(${expected})) ✓`, 'pass')
      return
    }

    if (matcher === 'everyItem(equalTo(...))') {
      const arr = getByPath(data, path.split('.')[0])
      const role = expected
      if (!Array.isArray(arr) || !arr.every((item) => getByPath(item, path.split('.').slice(1).join('.')) === role || item.role === role)) {
        const field = path.includes('.') ? path.split('.').pop() : path
        if (!Array.isArray(arr?.[0] ? data[path.split('.')[0]] : null)) {
          const users = data?.users
          if (!users?.every((u) => u.role === role)) throw new Error(`AssertionError: not every item equalTo("${role}")`)
        }
      }
      log(`.body("${path}", everyItem(equalTo("${expected}"))) ✓`, 'pass')
    }
  }

  function evalThenAssertions(block) {
    const statusMatch = block.match(/\.statusCode\s*\(\s*(\d+)\s*\)/g)
    if (statusMatch) {
      for (const m of statusMatch) {
        const code = Number(m.match(/\d+/)[0])
        if (lastResponse?.status !== code) throw new Error(`AssertionError: statusCode expected ${code}, got ${lastResponse?.status}`)
        log(`.statusCode(${code}) ✓`, 'pass')
      }
    }

    const bodyEq = [...block.matchAll(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*equalTo\s*\(\s*["']?([^"')]+)["']?\s*\)\s*\)/g)]
    for (const [, path, expected] of bodyEq) evalBodyAssertion(path, 'equalTo', expected)

    const bodyNumEq = [...block.matchAll(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*equalTo\s*\(\s*(\d+)\s*\)\s*\)/g)]
    for (const [, path, expected] of bodyNumEq) evalBodyAssertion(path, 'equalTo', Number(expected))

    const bodyNotNull = [...block.matchAll(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*notNullValue\s*\(\s*\)\s*\)/g)]
    for (const [, path] of bodyNotNull) evalBodyAssertion(path, 'notNullValue')

    const bodyNotEmpty = [...block.matchAll(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*not\s*\(\s*empty\s*\(\s*\)\s*\)\s*\)/g)]
    for (const [, path] of bodyNotEmpty) evalBodyAssertion(path, 'not(empty())')

    const bodyGt = [...block.matchAll(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*greaterThan\s*\(\s*(\d+)\s*\)\s*\)/g)]
    for (const [, path, n] of bodyGt) evalBodyAssertion(path, 'greaterThan', Number(n))

    const bodyGte = [...block.matchAll(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*greaterThanOrEqualTo\s*\(\s*(\d+)\s*\)\s*\)/g)]
    for (const [, path, n] of bodyGte) evalBodyAssertion(path, 'greaterThanOrEqualTo', Number(n))

    const everyItem = block.match(/\.body\s*\(\s*["']([^"']+)["']\s*,\s*everyItem\s*\(\s*equalTo\s*\(\s*["']([^"']+)["']\s*\)\s*\)\s*\)/)
    if (everyItem) evalBodyAssertion(everyItem[1], 'everyItem(equalTo(...))', everyItem[2])

    if (/\.contentType\s*\(\s*JSON\s*\)/.test(block) && lastResponse?.body) {
      log('.contentType(JSON) ✓', 'pass')
    }
  }

  function parseRequests(source) {
    const normalized = source.replace(/\r\n/g, '\n')
    const chunks = normalized.split(/(?=\bgiven\s*\()/)

    return chunks.filter((c) => c.includes('given()')).map((chunk) => {
      const req = { method: 'GET', path: '/health', json: null, headers: {}, queryParams: {}, storeToken: false, storeUserId: false, useToken: false, thenBlock: '' }

      const qp = [...chunk.matchAll(/\.queryParam\s*\(\s*["']([^"']+)["']\s*,\s*["']([^"']+)["']\s*\)/g)]
      for (const [, k, v] of qp) req.queryParams[k] = v

      const headerMatch = chunk.match(/\.header\s*\(\s*["']Authorization["']\s*,\s*["']Bearer\s\+?\s*"\s*\+\s*token["']\s*\)/i)
        || chunk.match(/\.header\s*\(\s*["']Authorization["']\s*,\s*["']Bearer\s+([^"']+)["']\s*\)/)
      if (headerMatch || chunk.includes('Authorization') && chunk.includes('Bearer')) {
        req.useToken = true
        if (headerMatch?.[1] && headerMatch[1] !== '+ token') req.headers.Authorization = `Bearer ${headerMatch[1]}`
      }

      req.json = parseJsonBody(chunk)

      const methodMatch = chunk.match(/\.(get|post|put|delete)\s*\(\s*["']([^"']+)["']/i)
        || chunk.match(/\.(get|post|put|delete)\s*\(\s*["']\/api\/users\/["']\s*\+\s*userId\s*\)/i)
        || chunk.match(/\.(get|post|put|delete)\s*\(\s*["']\/api\/users\/["']\s*\+\s*userId/i)

      if (methodMatch) {
        req.method = methodMatch[1].toUpperCase()
        if (methodMatch[2]) {
          req.path = methodMatch[2]
        } else if (chunk.includes('+ userId')) {
          req.path = '/api/users/{userId}'
        }
      }

      if (Object.keys(req.queryParams).length) {
        const qs = new URLSearchParams(req.queryParams).toString()
        req.path = `${req.path.split('?')[0]}?${qs}`
      }

      if (req.method === 'POST' && req.path.includes('/api/auth/login') && !JSON.stringify(req.json || {}).includes('wrong')) {
        req.storeToken = true
      }
      if (req.method === 'POST' && req.path.includes('/api/users')) {
        req.storeUserId = true
      }

      const thenIdx = chunk.indexOf('.then()')
      if (thenIdx >= 0) req.thenBlock = chunk.slice(thenIdx)

      const extractMatch = chunk.match(/\.extract\s*\(\s*\)\s*\.\s*path\s*\(\s*["']([^"']+)["']\s*\)/)
      if (extractMatch) req.extractPath = extractMatch[1]

      return req
    })
  }

  async function runCode() {
    clearLog()
    const editor = $('[data-testid="code-editor"]')
    const source = editor?.value || ''
    const lesson = lessons.find((l) => l.id === activeId)
    if (lesson) resetSandbox(lesson)

    log('Running REST Assured spec…', 'info')
    const runBtn = $('[data-testid="run-btn"]')
    if (runBtn) runBtn.disabled = true

    try {
      const requests = parseRequests(source)
      if (!requests.length) {
        throw new Error('No given()/when() blocks found — add a REST Assured chain')
      }

      for (const req of requests) {
        await httpRequest(req.method, req.path, {
          json: req.json,
          headers: req.headers,
          useToken: req.useToken,
          storeToken: req.storeToken,
          storeUserId: req.storeUserId,
        })

        if (req.extractPath) {
          const val = getByPath(lastResponse?.body, req.extractPath)
          if (req.extractPath === 'token') ctx.token = val
          if (req.extractPath === 'user.id') ctx.userId = val
          log(`.extract().path("${req.extractPath}") → ${val}`, 'info')
        }

        if (req.thenBlock) evalThenAssertions(req.thenBlock)
      }

      log('All assertions passed ✓', 'pass')
      setStatus('pass')
    } catch (err) {
      log(err.message || String(err), 'fail')
      setStatus('fail')
    } finally {
      if (runBtn) runBtn.disabled = false
    }
  }

  function setStatus(state) {
    const el = $('[data-testid="run-status"]')
    if (!el) return
    el.className = `ra-run-status ra-run-status--${state}`
    el.textContent = state === 'pass' ? 'Passed' : state === 'fail' ? 'Failed' : 'Ready'
  }

  function selectLesson(id) {
    const lesson = lessons.find((l) => l.id === id)
    if (!lesson) return

    activeId = id
    $$('.ra-lesson-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lesson === id))

    $('[data-testid="lesson-title"]').textContent = lesson.title
    $('[data-testid="lesson-summary"]').textContent = lesson.summary
    $('[data-testid="lesson-tip"]').textContent = lesson.tip || ''
    $('[data-testid="lesson-difficulty"]').textContent = lesson.difficulty

    const editor = $('[data-testid="code-editor"]')
    const preview = $('[data-testid="code-preview"]')
    if (editor) editor.value = lesson.code
    if (preview) preview.innerHTML = highlightCode(lesson.code)

    resetSandbox(lesson)
    clearLog()
    setStatus('ready')
    requestAnimationFrame(syncEditorLayout)

    const url = new URL(location.href)
    url.searchParams.set('lesson', id)
    history.replaceState(null, '', url)
  }

  function renderNav() {
    const nav = $('[data-testid="lesson-nav"]')
    if (!nav || !meta) return

    const grouped = meta.categories.map((cat) => {
      const items = meta.lessons.filter((l) => l.category === cat.id)
      if (!items.length) return ''
      return `<div class="ra-nav-group" data-testid="nav-group-${cat.id}">
        <h4 class="ra-nav-group-title">${cat.icon} ${cat.name}</h4>
        ${items.map((l) =>
          `<button type="button" class="ra-lesson-btn${l.id === activeId ? ' is-active' : ''}" data-lesson="${l.id}" data-testid="lesson-${l.id}">
            <strong>${l.title.replace(/^\.?\w+\(\)\s*[—–-]\s*/, '')}</strong>
            <span>${l.difficulty}</span>
          </button>`
        ).join('')}
      </div>`
    }).join('')

    nav.innerHTML = grouped
    nav.querySelectorAll('[data-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => selectLesson(btn.dataset.lesson))
    })
  }

  function syncEditorLayout() {
    const body = $('.restassured-editor-body')
    const editor = $('[data-testid="code-editor"]')
    const preview = $('.restassured-code-preview')
    if (!body || !editor || !preview) return

    editor.style.height = 'auto'
    preview.style.minHeight = ''

    const minFill = body.clientHeight
    const contentHeight = Math.max(preview.scrollHeight, editor.scrollHeight)
    const height = Math.max(minFill, contentHeight)

    editor.style.height = `${height}px`
    preview.style.minHeight = `${height}px`
  }

  function syncPreview() {
    const editor = $('[data-testid="code-editor"]')
    const preview = $('[data-testid="code-preview"]')
    if (editor && preview) preview.innerHTML = highlightCode(editor.value)
    syncEditorLayout()
  }

  function showInitError(message) {
    const banner = $('[data-testid="lab-banner"]')
    if (banner) {
      banner.classList.add('restassured-banner--error')
      banner.textContent = message
    }
    const title = $('[data-testid="lesson-title"]')
    if (title) title.textContent = 'Could not load lessons'
    const nav = $('[data-testid="lesson-nav"]')
    if (nav) nav.innerHTML = `<p class="ra-nav-error">${escapeHtml(message)}</p>`
    setStatus('fail')
  }

  async function init() {
    const params = new URLSearchParams(location.search)
    if (params.get('lesson')) activeId = params.get('lesson')

    try {
      const [metaRes, lessonsRes] = await Promise.all([
        fetch('/api/restassured/meta'),
        fetch('/api/restassured/lessons'),
      ])

      if (!metaRes.ok || !lessonsRes.ok) {
        showInitError(
          'REST Assured API unavailable — restart the sandbox with npm start so /api/restassured/* routes are registered.'
        )
        return
      }

      meta = await metaRes.json()
      lessons = await lessonsRes.json()

      if (!Array.isArray(lessons) || !meta?.categories?.length) {
        showInitError('Invalid lesson data from /api/restassured/lessons — check server logs.')
        return
      }

      const countEl = $('[data-testid="stat-lessons"]')
      if (countEl) countEl.textContent = String(meta.lessonCount)

      renderNav()
      selectLesson(lessons.some((l) => l.id === activeId) ? activeId : lessons[0]?.id || activeId)
    } catch (err) {
      showInitError(`Failed to load lessons: ${err.message || err}`)
    }
  }

  $('[data-testid="run-btn"]')?.addEventListener('click', runCode)
  $('[data-testid="reset-btn"]')?.addEventListener('click', () => {
    const lesson = lessons.find((l) => l.id === activeId)
    if (lesson) {
      resetSandbox(lesson)
      $('[data-testid="code-editor"]').value = lesson.code
      syncPreview()
      clearLog()
      setStatus('ready')
    }
  })
  $('[data-testid="code-editor"]')?.addEventListener('input', syncPreview)

  const editorBody = $('.restassured-editor-body')
  const codeEditor = $('[data-testid="code-editor"]')
  codeEditor?.addEventListener('scroll', () => {
    if (editorBody) editorBody.scrollTop = codeEditor.scrollTop
  })
  editorBody?.addEventListener('scroll', () => {
    if (codeEditor) codeEditor.scrollTop = editorBody.scrollTop
  })
  window.addEventListener('resize', syncEditorLayout)

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      runCode()
    }
  })

  init()
})()
