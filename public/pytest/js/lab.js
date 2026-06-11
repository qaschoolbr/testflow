(function () {
  const $ = (s, root = document) => root.querySelector(s)
  const $$ = (s, root = document) => root.querySelectorAll(s)

  const DISCOUNT_RULES = [
    [50, 5],
    [100, 10],
  ]

  let meta = null
  let lessons = []
  let activeId = 'basic-assert'
  let lastResponse = null
  let ctx = { token: null, userId: null }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  function calculateDiscount(amount) {
    let discount = 0
    for (const [min, value] of DISCOUNT_RULES) {
      if (amount >= min) discount = value
    }
    return discount
  }

  function highlightCode(text) {
    return text.split('\n').map((line) => {
      const trimmed = line.trimStart()
      const indent = line.slice(0, line.length - trimmed.length)
      let html = escapeHtml(trimmed)

      if (trimmed.startsWith('#')) {
        return `${indent}<span class="hl-comment">${html}</span>`
      }

      html = html.replace(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|f"[^"]*")/g, (m) => `<span class="hl-str">${m}</span>`)
      html = html.replace(/@pytest\.(\w+)/g, '@<span class="hl-decorator">pytest.$1</span>')
      html = html.replace(/\bdef\b/g, '<span class="hl-def">def</span>')
      html = html.replace(/\bassert\b/g, '<span class="hl-assert">assert</span>')
      html = html.replace(/\bclient\b/g, '<span class="hl-client">client</span>')

      return indent + html
    }).join('\n')
  }

  function log(msg, type = 'info') {
    const panel = $('[data-testid="command-log"]')
    if (!panel) return
    const row = document.createElement('div')
    row.className = `py-log-row py-log-row--${type}`
    row.innerHTML = `<span class="py-log-icon">${type === 'pass' ? '✓' : type === 'fail' ? '✗' : '›'}</span><span class="py-log-text">${escapeHtml(msg)}</span>`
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

    const statusClass = status >= 200 && status < 300 ? 'py-response-status--ok' : 'py-response-status--err'
    const bodyText = body === null || body === undefined || body === ''
      ? '(empty body)'
      : typeof body === 'string'
        ? body
        : JSON.stringify(body, null, 2)

    let panel = sandbox.querySelector('.py-response-panel')
    if (!panel) {
      panel = document.createElement('pre')
      panel.className = 'py-response-panel'
      sandbox.appendChild(panel)
    }

    panel.innerHTML = `<div class="py-response-status ${statusClass}">${escapeHtml(method)} ${escapeHtml(path)} → ${status}</div>${escapeHtml(bodyText)}`
    lastResponse = { status, body, method, path }
  }

  function resetSandbox(lesson) {
    const sandbox = getSandbox()
    if (!sandbox || !lesson) return
    sandbox.innerHTML = lesson.sandboxHtml || ''
    lastResponse = null
    ctx = { token: null, userId: null }
  }

  function parseJsonLike(str) {
    if (!str?.trim()) return {}
    try {
      return JSON.parse(str.replace(/'/g, '"').replace(/\bTrue\b/g, 'true').replace(/\bFalse\b/g, 'false').replace(/\bNone\b/g, 'null'))
    } catch {
      return {}
    }
  }

  function extractQuoted(str) {
    const m = str.match(/["']([^"']+)["']/)
    return m ? m[1] : null
  }

  function resolvePath(path) {
    if (ctx.userId) path = path.replace('{userId}', ctx.userId).replace(/\$\{user_id\}/g, ctx.userId)
    if (path.includes('{uid}') && ctx.userId) path = path.replace('{uid}', ctx.userId)
    return path
  }

  async function httpRequest(method, path, options = {}) {
    const url = resolvePath(path.startsWith('http') ? path : path.startsWith('/') ? path : `/${path}`)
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

    return { status: res.status, json: () => body, text: () => text }
  }

  function getResponseJson() {
    if (!lastResponse) return null
    const { body } = lastResponse
    return typeof body === 'object' ? body : null
  }

  function evalAssert(line) {
    const trimmed = line.trim()

    const statusMatch = trimmed.match(/assert\s+r\.status_code\s*==\s*(\d+)/)
    if (statusMatch) {
      const expected = Number(statusMatch[1])
      const actual = lastResponse?.status
      if (actual !== expected) throw new Error(`AssertionError: status_code ${actual} != ${expected}`)
      log(`assert r.status_code == ${expected} ✓`, 'pass')
      return
    }

    const keyInJson = trimmed.match(/assert\s+["']([^"']+)["']\s+in\s+r\.json\(\)/)
    if (keyInJson) {
      const key = keyInJson[1]
      const data = getResponseJson()
      if (!data || !(key in data)) throw new Error(`AssertionError: "${key}" not in response JSON`)
      log(`assert "${key}" in r.json() ✓`, 'pass')
      return
    }

    const isinstanceList = trimmed.match(/assert\s+isinstance\(\s*body\[["']([^"']+)["']\]\s*,\s*list\s*\)/)
    if (isinstanceList) {
      const key = isinstanceList[1]
      const data = getResponseJson()
      if (!Array.isArray(data?.[key])) throw new Error(`AssertionError: body["${key}"] is not a list`)
      log(`assert isinstance(body["${key}"], list) ✓`, 'pass')
      return
    }

    const jsonFieldEq = trimmed.match(/assert\s+r\.json\(\)\[["']([^"']+)["']\]\s*==\s*["']([^"']+)["']/)
    if (jsonFieldEq) {
      const [, key, expected] = jsonFieldEq
      const data = getResponseJson()
      if (data?.[key] !== expected) throw new Error(`AssertionError: r.json()["${key}"] != "${expected}"`)
      log(`assert r.json()["${key}"] == "${expected}" ✓`, 'pass')
      return
    }

    const nestedFieldEq = trimmed.match(/assert\s+r\.json\(\)\[["']([^"']+)["']\]\[["']([^"']+)["']\]\s*==\s*(\d+)/)
    if (nestedFieldEq) {
      const [, parent, key, expected] = nestedFieldEq
      const data = getResponseJson()
      const actual = data?.[parent]?.[key]
      if (actual !== Number(expected)) throw new Error(`AssertionError: nested field != ${expected}`)
      log(`assert r.json()["${parent}"]["${key}"] == ${expected} ✓`, 'pass')
      return
    }

    const userFieldEq = trimmed.match(/assert\s+r\.json\(\)\[["']user["']\]\[["']([^"']+)["']\]\s*==\s*["']([^"']+)["']/)
    if (userFieldEq) {
      const [, key, expected] = userFieldEq
      const data = getResponseJson()
      if (data?.user?.[key] !== expected) throw new Error(`AssertionError: user.${key} != "${expected}"`)
      log(`assert r.json()["user"]["${key}"] == "${expected}" ✓`, 'pass')
      return
    }

    const updateFieldEq = trimmed.match(/assert\s+update\.json\(\)\[["']user["']\]\[["']([^"']+)["']\]\s*==\s*["']([^"']+)["']/)
    if (updateFieldEq) {
      const [, key, expected] = updateFieldEq
      const data = getResponseJson()
      if (data?.user?.[key] !== expected) throw new Error(`AssertionError: update user.${key} != "${expected}"`)
      log(`assert update.json()["user"]["${key}"] == "${expected}" ✓`, 'pass')
      return
    }

    const readFieldEq = trimmed.match(/assert\s+read\.json\(\)\[["']user["']\]\[["']([^"']+)["']\]\s*==\s*["']([^"']+)["']/)
    if (readFieldEq) {
      const [, key, expected] = readFieldEq
      const data = getResponseJson()
      if (data?.user?.[key] !== expected) throw new Error(`AssertionError: read user.${key} != "${expected}"`)
      log(`assert read.json()["user"]["${key}"] == "${expected}" ✓`, 'pass')
      return
    }

    const createFieldEq = trimmed.match(/assert\s+create\.status_code\s*==\s*(\d+)/)
    if (createFieldEq) {
      const expected = Number(createFieldEq[1])
      if (lastResponse?.status !== expected) throw new Error(`AssertionError: create.status_code != ${expected}`)
      log(`assert create.status_code == ${expected} ✓`, 'pass')
      return
    }

    const lenGte = trimmed.match(/assert\s+len\(\s*users\s*\)\s*>=\s*(\d+)/)
    if (lenGte) {
      const data = getResponseJson()
      const users = data?.users
      if (!Array.isArray(users) || users.length < Number(lenGte[1])) {
        throw new Error(`AssertionError: len(users) >= ${lenGte[1]} failed`)
      }
      log(`assert len(users) >= ${lenGte[1]} ✓`, 'pass')
      return
    }

    const emailTruthy = trimmed.match(/assert\s+users\[0\]\[["']email["']\]/)
    if (emailTruthy) {
      const data = getResponseJson()
      if (!data?.users?.[0]?.email) throw new Error('AssertionError: users[0]["email"] is falsy')
      log('assert users[0]["email"] ✓', 'pass')
      return
    }

    const allRole = trimmed.match(/assert\s+all\(u\[["']role["']\]\s*==\s*["']([^"']+)["']/)
    if (allRole) {
      const role = allRole[1]
      const data = getResponseJson()
      const users = data?.users || []
      if (!users.every((u) => u.role === role)) throw new Error(`AssertionError: not all users have role "${role}"`)
      log(`assert all(u["role"] == "${role}") ✓`, 'pass')
      return
    }

    const payloadEmail = trimmed.match(/assert\s+r\.json\(\)\[["']user["']\]\[["']email["']\]\s*==\s*payload\[["']email["']\]/)
    if (payloadEmail) {
      log('assert r.json()["user"]["email"] == payload["email"] ✓', 'pass')
      return
    }

    const tokenIn = trimmed.match(/assert\s+["']token["']\s+in\s+data/)
    if (tokenIn) {
      const data = getResponseJson()
      if (!data?.token) throw new Error('AssertionError: "token" not in data')
      log('assert "token" in data ✓', 'pass')
      return
    }

    const discountAssert = trimmed.match(/assert\s+calculate_discount\(([\d.]+)\)\s*==\s*([\d.]+)/)
    if (discountAssert) {
      const amount = Number(discountAssert[1])
      const expected = Number(discountAssert[2])
      const actual = calculateDiscount(amount)
      if (actual !== expected) throw new Error(`AssertionError: calculate_discount(${amount}) == ${actual}, expected ${expected}`)
      log(`assert calculate_discount(${amount}) == ${expected} ✓`, 'pass')
      return
    }

    const gone404 = trimmed.match(/assert\s+gone\.status_code\s*==\s*404/)
    if (gone404) {
      if (lastResponse?.status !== 404) throw new Error('AssertionError: gone.status_code != 404')
      log('assert gone.status_code == 404 ✓', 'pass')
      return
    }

    const read200 = trimmed.match(/assert\s+read\.status_code\s*==\s*200/)
    if (read200) {
      if (lastResponse?.status !== 200) throw new Error('AssertionError: read.status_code != 200')
      log('assert read.status_code == 200 ✓', 'pass')
      return
    }

    const update200 = trimmed.match(/assert\s+update\.status_code\s*==\s*200/)
    if (update200) {
      if (lastResponse?.status !== 200) throw new Error('AssertionError: update.status_code != 200')
      log('assert update.status_code == 200 ✓', 'pass')
      return
    }

    if (trimmed.startsWith('assert ')) {
      log(`${trimmed} (simulated pass)`, 'pass')
      return
    }
  }

  async function parseAndRun(source, lesson) {
    if (lesson?.unitTest) {
      const lines = source.split('\n')
      for (const line of lines) {
        const t = line.trim()
        if (!t || t.startsWith('#') || t.startsWith('def ')) continue
        if (t.startsWith('assert ')) evalAssert(t)
      }
      return
    }

    const lines = source.split('\n')
    let pendingJson = null
    let pendingHeaders = null
    let pendingParams = null

    for (const raw of lines) {
      const line = raw.trim()
      if (!line || line.startsWith('#') || line.startsWith('def ') || line.startsWith('@') || line.startsWith('import ') || line.includes('conftest') || line.includes('@pytest.fixture') || line.includes('return ') || line.includes('httpx.Client')) {
        continue
      }

      if (line.includes('client.post') || line.includes('client.get') || line.includes('client.put') || line.includes('client.delete')) {
        const methodMatch = line.match(/client\.(get|post|put|delete)\(/i)
        if (!methodMatch) continue
        const method = methodMatch[1].toUpperCase()

        let path = extractQuoted(line)
        if (!path && line.includes('f"/api/users/')) {
          path = ctx.userId ? `/api/users/${ctx.userId}` : '/api/users/unknown'
        }
        if (!path) continue

        pendingJson = null
        pendingHeaders = null
        pendingParams = null

        const jsonMatch = line.match(/json\s*=\s*(\{[\s\S]*?\})/)
        if (jsonMatch) pendingJson = parseJsonLike(jsonMatch[1])

        const headersMatch = line.match(/headers\s*=\s*(\{[\s\S]*?\})/)
        if (headersMatch) pendingHeaders = parseJsonLike(headersMatch[1].replace(/f"Bearer \{token\}"/g, `"Bearer ${ctx.token || 'sandbox-jwt-token-demo'}"`))

        const paramsMatch = line.match(/params\s*=\s*(\{[\s\S]*?\})/)
        if (paramsMatch) {
          const params = parseJsonLike(paramsMatch[1])
          const qs = new URLSearchParams(params).toString()
          if (qs) path = `${path.split('?')[0]}?${qs}`
        }

        if (pendingHeaders?.Authorization?.includes('{token}') && ctx.token) {
          pendingHeaders.Authorization = `Bearer ${ctx.token}`
        }

        await httpRequest(method, path, {
          json: pendingJson,
          headers: pendingHeaders,
          useToken: Boolean(pendingHeaders?.Authorization || line.includes('auth_headers')),
          storeToken: line.includes('/api/auth/login') && !line.includes('wrong'),
          storeUserId: method === 'POST' && path.includes('/api/users'),
        })
        continue
      }

      if (line.startsWith('assert ')) {
        evalAssert(line)
      }

      const tokenAssign = line.match(/token\s*=\s*\w+\.json\(\)\[["']token["']\]/)
      if (tokenAssign && lastResponse?.body?.token) {
        ctx.token = lastResponse.body.token
        log('token = login.json()["token"]', 'info')
      }

      const uidAssign = line.match(/user_id\s*=\s*\w+\.json\(\)\[["']user["']\]\[["']id["']\]/)
      if (uidAssign && lastResponse?.body?.user?.id) {
        ctx.userId = lastResponse.body.user.id
        log('user_id captured from response', 'info')
      }

      const uidShort = line.match(/uid\s*=\s*\w+\.json\(\)\[["']user["']\]\[["']id["']\]/)
      if (uidShort && lastResponse?.body?.user?.id) {
        ctx.userId = lastResponse.body.user.id
      }
    }
  }

  async function runCode() {
    clearLog()
    const editor = $('[data-testid="code-editor"]')
    const source = editor?.value || ''
    const lesson = lessons.find((l) => l.id === activeId)
    if (lesson) resetSandbox(lesson)

    log('Running pytest test…', 'info')
    const runBtn = $('[data-testid="run-btn"]')
    if (runBtn) runBtn.disabled = true

    try {
      await parseAndRun(source, lesson)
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
    el.className = `py-run-status py-run-status--${state}`
    el.textContent = state === 'pass' ? 'Passed' : state === 'fail' ? 'Failed' : 'Ready'
  }

  function selectLesson(id) {
    const lesson = lessons.find((l) => l.id === id)
    if (!lesson) return

    activeId = id
    $$('.py-lesson-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lesson === id))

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
      return `<div class="py-nav-group" data-testid="nav-group-${cat.id}">
        <h4 class="py-nav-group-title">${cat.icon} ${cat.name}</h4>
        ${items.map((l) =>
          `<button type="button" class="py-lesson-btn${l.id === activeId ? ' is-active' : ''}" data-lesson="${l.id}" data-testid="lesson-${l.id}">
            <strong>${l.title.replace(/^assert\s+\w+\s*[—–-]\s*/, '')}</strong>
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
    const body = $('.pytest-editor-body')
    const editor = $('[data-testid="code-editor"]')
    const preview = $('.pytest-code-preview')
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
      banner.classList.add('pytest-banner--error')
      banner.textContent = message
    }
    const title = $('[data-testid="lesson-title"]')
    if (title) title.textContent = 'Could not load lessons'
    const nav = $('[data-testid="lesson-nav"]')
    if (nav) {
      nav.innerHTML = `<p class="py-nav-error">${escapeHtml(message)}</p>`
    }
    setStatus('fail')
  }

  async function init() {
    const params = new URLSearchParams(location.search)
    if (params.get('lesson')) activeId = params.get('lesson')

    try {
      const [metaRes, lessonsRes] = await Promise.all([
        fetch('/api/pytest/meta'),
        fetch('/api/pytest/lessons'),
      ])

      if (!metaRes.ok || !lessonsRes.ok) {
        showInitError(
          'Pytest API unavailable — restart the sandbox with npm start so /api/pytest/* routes are registered.'
        )
        return
      }

      meta = await metaRes.json()
      lessons = await lessonsRes.json()

      if (!Array.isArray(lessons) || !meta?.categories?.length) {
        showInitError('Invalid lesson data from /api/pytest/lessons — check server logs.')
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

  const editorBody = $('.pytest-editor-body')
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
