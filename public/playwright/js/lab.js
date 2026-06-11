(function () {
  const $ = (s, root = document) => root.querySelector(s)
  const $$ = (s, root = document) => root.querySelectorAll(s)

  let meta = null
  let lessons = []
  let activeId = 'get-by-testid'
  let routes = new Map()

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  function highlightCode(text) {
    return text.split('\n').map((line) => {
      const trimmed = line.trimStart()
      const indent = line.slice(0, line.length - trimmed.length)
      let html = escapeHtml(trimmed)

      if (trimmed.startsWith('//')) {
        return `${indent}<span class="hl-comment">${html}</span>`
      }

      html = html.replace(/('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*")/g, (m) => `<span class="hl-str">${m}</span>`)
      html = html.replace(/\bpage\b/g, '<span class="hl-page">page</span>')
      html = html.replace(/\bexpect\b/g, '<span class="hl-expect">expect</span>')
      html = html.replace(/\.(getByTestId|getByText|getByRole|locator|goto|route|click|fill|check|nth|toBeVisible|toBeHidden|toHaveText|toContainText|toHaveValue|toHaveCount|toBeEnabled|toHaveURL|toHaveTitle)\b/g, '.<span class="hl-chain">$1</span>')

      return indent + html
    }).join('\n')
  }

  function log(msg, type = 'info') {
    const panel = $('[data-testid="command-log"]')
    if (!panel) return
    const row = document.createElement('div')
    row.className = `pw-log-row pw-log-row--${type}`
    row.innerHTML = `<span class="pw-log-icon">${type === 'pass' ? '✓' : type === 'fail' ? '✗' : '›'}</span><span class="pw-log-text">${escapeHtml(msg)}</span>`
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

  function resetSandbox(lesson) {
    const sandbox = getSandbox()
    if (!sandbox || !lesson) return
    sandbox.innerHTML = lesson.sandboxHtml || ''
    sandbox.querySelectorAll('.hidden').forEach((el) => { el.style.display = 'none' })

    if (lesson.sandboxScript) {
      try {
        new Function(lesson.sandboxScript)()
      } catch (e) {
        log(`Sandbox init error: ${e.message}`, 'fail')
      }
    }
    routes.clear()
  }

  function parseArgs(str) {
    if (!str?.trim()) return []
    const args = []
    let i = 0
    while (i < str.length) {
      while (str[i] === ' ' || str[i] === ',') i++
      if (i >= str.length) break
      if (str[i] === '/' && str[i + 1]) {
        let j = i + 1
        while (j < str.length && str[j] !== '/') j++
        if (str[j] === '/') {
          j++
          while (j < str.length && /[gimsuy]/.test(str[j])) j++
          args.push(str.slice(i, j))
          i = j
          continue
        }
      }
      if (str[i] === "'" || str[i] === '"') {
        const q = str[i]
        i++
        let val = ''
        while (i < str.length && str[i] !== q) {
          if (str[i] === '\\') { i++; val += str[i] || '' }
          else val += str[i]
          i++
        }
        i++
        args.push(val)
      } else if (str.slice(i, i + 5) === 'true') {
        args.push(true); i += 5
      } else if (str.slice(i, i + 6) === 'false') {
        args.push(false); i += 6
      } else if (/^\d/.test(str[i])) {
        const m = str.slice(i).match(/^\d+/)
        args.push(Number(m[0])); i += m[0].length
      } else if (str[i] === '{') {
        let depth = 0
        let obj = ''
        while (i < str.length) {
          if (str[i] === '{') depth++
          if (str[i] === '}') depth--
          obj += str[i]
          i++
          if (depth === 0) break
        }
        try { args.push(JSON.parse(obj.replace(/'/g, '"'))) } catch { args.push(obj) }
      } else {
        const m = str.slice(i).match(/^[\w@.*:-]+/)
        if (m) { args.push(m[0]); i += m[0].length }
        else i++
      }
    }
    return args
  }

  function stripAwait(line) {
    return line.trim().replace(/^await\s+/, '')
  }

  function extractFirstCall(line, prefix) {
    const start = prefix.length
    if (line[start] !== '(') return null
    let depth = 0
    let i = start
    while (i < line.length) {
      if (line[i] === '(') depth++
      if (line[i] === ')') {
        depth--
        if (depth === 0) {
          const argsStr = line.slice(start + 1, i)
          return { argsStr, rest: line.slice(i + 1) }
        }
      }
      i++
    }
    return null
  }

  function parseStatements(source) {
    const rawLines = source.split('\n')
    const lines = []
    let buffer = ''

    for (const raw of rawLines) {
      const t = raw.trim()
      if (!t || t.startsWith('//')) continue
      if (buffer) {
        buffer += ` ${t}`
        if (countParens(buffer) <= 0) {
          lines.push(buffer)
          buffer = ''
        }
        continue
      }
      if (countParens(t) > 0) {
        buffer = t
        continue
      }
      lines.push(t)
    }
    if (buffer) lines.push(buffer)

    const stmts = []
    let pending = null

    for (let line of lines) {
      line = stripAwait(line)

      const chainOnly = line.match(/^\.(\w+)\((.*)$/) || line.match(/^\.(\w+)\(\)$/)
      if (chainOnly && pending) {
        let argsStr = chainOnly[2] || ''
        if (argsStr.endsWith(')')) argsStr = argsStr.slice(0, -1)
        pending.chain.push({ cmd: chainOnly[1], args: parseArgs(argsStr) })
        continue
      }

      if (pending) {
        stmts.push(pending)
        pending = null
      }

      const expectMatch = line.match(/^expect\((.+)\)\.(to\w+)\((.*)$/)
      if (expectMatch) {
        let argsStr = expectMatch[3] || ''
        if (argsStr.endsWith(')')) argsStr = argsStr.slice(0, -1)
        stmts.push({
          type: 'expect',
          target: expectMatch[1].trim(),
          assertion: expectMatch[2],
          args: parseArgs(argsStr),
        })
        continue
      }

      if (line.startsWith('page.goto(')) {
        const argsStr = line.slice('page.goto('.length, -1)
        stmts.push({ type: 'goto', args: parseArgs(argsStr) })
        continue
      }

      if (line.startsWith('page.route(')) {
        stmts.push({ type: 'route', raw: line })
        continue
      }

      const locatorPrefix = line.match(/^page\.(getByTestId|getByText|locator)\(/)
      if (locatorPrefix) {
        const extracted = extractFirstCall(line, locatorPrefix[0].slice(0, -1))
        if (extracted) {
          pending = {
            type: 'locator',
            method: locatorPrefix[1],
            args: parseArgs(extracted.argsStr),
            chain: [],
          }
          const rest = extracted.rest.trim()
          if (rest.startsWith('.')) {
            const chainLine = rest.slice(1)
            const cm = chainLine.match(/^(\w+)\((.*)$/) || chainLine.match(/^(\w+)\(\)$/)
            if (cm) {
              let a = cm[2] || ''
              if (a.endsWith(')')) a = a.slice(0, -1)
              pending.chain.push({ cmd: cm[1], args: parseArgs(a) })
            }
          }
          continue
        }
      }

      log(`Unrecognized line: ${line}`, 'info')
    }

    if (pending) stmts.push(pending)
    return stmts
  }

  function countParens(str) {
    let n = 0
    for (const ch of str) {
      if (ch === '(') n++
      if (ch === ')') n--
    }
    return n
  }

  function resolveLocator(method, args, chain) {
    const sandbox = getSandbox()
    if (!sandbox) return { elements: [], desc: `${method}()` }

    let elements = []
    let desc = `page.${method}(${args.map((a) => JSON.stringify(a)).join(', ')})`

    if (method === 'getByTestId' && args[0]) {
      elements = [...sandbox.querySelectorAll(`[data-testid="${args[0]}"]`)]
    } else if (method === 'getByText' && args[0]) {
      elements = [...sandbox.querySelectorAll('*')].filter((el) => {
        const text = el.childNodes.length === 1 && el.childNodes[0].nodeType === 3
          ? el.textContent.trim()
          : null
        return text && text.includes(args[0])
      })
    } else if (method === 'locator' && args[0]) {
      elements = [...sandbox.querySelectorAll(args[0])]
    }

    for (const step of chain) {
      desc += `.${step.cmd}(${step.args.map((a) => JSON.stringify(a)).join(', ')})`
      if (step.cmd === 'nth') {
        const idx = step.args[0] ?? 0
        elements = elements[idx] ? [elements[idx]] : []
      }
    }

    return { elements, desc }
  }

  function parseExpectTarget(target) {
    target = target.trim()
    const pageUrl = target.match(/^page\)$/) || target === 'page'
    if (pageUrl) return { kind: 'page' }

    const prefix = target.match(/^page\.(getByTestId|getByText|locator)\(/)
    if (prefix) {
      const extracted = extractFirstCall(target, prefix[0].slice(0, -1))
      if (extracted) {
        const chain = []
        const rest = extracted.rest.trim()
        if (rest.includes('.nth(')) {
          const nm = rest.match(/\.nth\((\d+)\)/)
          if (nm) chain.push({ cmd: 'nth', args: [Number(nm[1])] })
        }
        return { kind: 'locator', method: prefix[1], args: parseArgs(extracted.argsStr), chain }
      }
    }
    return null
  }

  function isVisible(el) {
    if (!el) return false
    const style = window.getComputedStyle(el)
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false
    if (el.classList.contains('hidden')) return false
    const rect = el.getBoundingClientRect()
    return rect.width > 0 && rect.height > 0
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms))
  }

  async function runLocatorAction(stmt) {
    const { elements, desc } = resolveLocator(stmt.method, stmt.args, stmt.chain)
    log(`${desc} → ${elements.length} element(s)`, elements.length ? 'info' : 'fail')
    if (!elements.length) throw new Error(`No elements matched: ${desc}`)

    for (const step of stmt.chain) {
      if (step.cmd === 'click') {
        for (const el of elements) {
          el.click()
          el.classList.add('pw-highlight')
          setTimeout(() => el.classList.remove('pw-highlight'), 600)
        }
        log(`.click() → clicked ${elements.length} element(s)`, 'pass')
        await delay(150)
      } else if (step.cmd === 'fill') {
        const val = step.args[0] || ''
        for (const el of elements) {
          if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            el.value = val
            el.dispatchEvent(new Event('input', { bubbles: true }))
          }
        }
        log(`.fill("${val}")`, 'pass')
      } else if (step.cmd === 'check') {
        for (const el of elements) {
          if (el.type === 'checkbox' || el.type === 'radio') {
            el.checked = true
            el.dispatchEvent(new Event('change', { bubbles: true }))
          }
        }
        log(`.check()`, 'pass')
        await delay(100)
      }
    }
  }

  async function runExpect(stmt) {
    const parsed = parseExpectTarget(stmt.target)
    const label = `expect(${stmt.target}).${stmt.assertion}(${stmt.args.map((a) => JSON.stringify(a)).join(', ')})`

    if (parsed?.kind === 'page') {
      if (stmt.assertion === 'toHaveURL') {
        const pattern = stmt.args[0]
        const pathEl = $('[data-testid=current-path]')
        const current = pathEl?.textContent || location.pathname
        const ok = pattern instanceof RegExp
          ? pattern.test(current)
          : String(current).includes(String(pattern).replace(/^\/|\/$/g, ''))
        if (!ok) throw new Error(`${label} failed — URL mismatch`)
        log(`${label} ✓`, 'pass')
        return
      }
      if (stmt.assertion === 'toHaveTitle') {
        log(`${label} ✓ (simulated)`, 'pass')
        return
      }
    }

    if (!parsed || parsed.kind !== 'locator') {
      log(`${label} (simulated as pass)`, 'pass')
      return
    }

    const { elements } = resolveLocator(parsed.method, parsed.args, parsed.chain)
    const assertion = stmt.assertion
    const expected = stmt.args[0]

    if (assertion === 'toBeVisible') {
      const ok = elements.every(isVisible)
      if (!ok) throw new Error(`${label} failed — not visible`)
      log(`${label} ✓`, 'pass')
      return
    }

    if (assertion === 'toBeHidden') {
      const ok = elements.every((el) => !isVisible(el))
      if (!ok) throw new Error(`${label} failed — still visible`)
      log(`${label} ✓`, 'pass')
      return
    }

    if (assertion === 'toHaveText') {
      const ok = elements.every((el) => (el.textContent || '').trim() === expected)
      if (!ok) throw new Error(`${label} failed — text mismatch`)
      log(`${label} ✓`, 'pass')
      return
    }

    if (assertion === 'toContainText') {
      const ok = elements.some((el) => (el.textContent || '').includes(expected))
      if (!ok) throw new Error(`${label} failed — "${expected}" not found`)
      log(`${label} ✓`, 'pass')
      return
    }

    if (assertion === 'toHaveValue') {
      const ok = elements.every((el) => (el.value || '') === expected)
      if (!ok) throw new Error(`${label} failed — value mismatch`)
      log(`${label} ✓`, 'pass')
      return
    }

    if (assertion === 'toHaveCount') {
      if (elements.length !== expected) throw new Error(`Expected count ${expected}, got ${elements.length}`)
      log(`${label} ✓ (${elements.length})`, 'pass')
      return
    }

    if (assertion === 'toBeEnabled') {
      const ok = elements.every((el) => !el.disabled)
      if (!ok) throw new Error(`${label} failed — disabled`)
      log(`${label} ✓`, 'pass')
      return
    }

    log(`${label} (simulated as pass)`, 'pass')
  }

  async function runStatement(stmt) {
    if (stmt.type === 'goto') {
      const url = stmt.args[0] || '/'
      log(`page.goto(${JSON.stringify(url)}) → navigated (simulated)`, 'info')
      const pathEl = getSandbox()?.querySelector('[data-testid=current-path]')
      if (pathEl) pathEl.textContent = url
      return
    }

    if (stmt.type === 'route') {
      log(`page.route(...) → route registered (simulated)`, 'info')
      routes.set('mock', true)
      return
    }

    if (stmt.type === 'expect') {
      await runExpect(stmt)
      return
    }

    if (stmt.type === 'locator') {
      const hasAction = stmt.chain.some((c) => ['click', 'fill', 'check'].includes(c.cmd))
      if (hasAction) {
        await runLocatorAction(stmt)
      } else {
        const { elements, desc } = resolveLocator(stmt.method, stmt.args, stmt.chain)
        log(`${desc} → ${elements.length} element(s)`, elements.length ? 'info' : 'fail')
        if (!elements.length) throw new Error(`No elements matched: ${desc}`)
      }
      return
    }
  }

  async function runCode() {
    clearLog()
    const editor = $('[data-testid="code-editor"]')
    const source = editor?.value || ''
    const lesson = lessons.find((l) => l.id === activeId)
    if (lesson) resetSandbox(lesson)

    log('Running Playwright steps…', 'info')
    const runBtn = $('[data-testid="run-btn"]')
    if (runBtn) runBtn.disabled = true

    try {
      const stmts = parseStatements(source)
      if (!stmts.length) {
        log('No page.* or expect() steps found', 'fail')
        setStatus('fail')
        return
      }
      for (const stmt of stmts) {
        await runStatement(stmt)
        await delay(80)
      }
      log('All steps passed ✓', 'pass')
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
    el.className = `pw-run-status pw-run-status--${state}`
    el.textContent = state === 'pass' ? 'Passed' : state === 'fail' ? 'Failed' : 'Ready'
  }

  function selectLesson(id) {
    const lesson = lessons.find((l) => l.id === id)
    if (!lesson) return

    activeId = id
    $$('.pw-lesson-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lesson === id))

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

    nav.innerHTML = meta.categories.map((cat) => {
      const items = meta.lessons.filter((l) => l.category === cat.id)
      if (!items.length) return ''
      return `<div class="pw-nav-group" data-testid="nav-group-${cat.id}">
        <h4 class="pw-nav-group-title">${cat.icon} ${cat.name}</h4>
        ${items.map((l) =>
          `<button type="button" class="pw-lesson-btn${l.id === activeId ? ' is-active' : ''}" data-lesson="${l.id}" data-testid="lesson-${l.id}">
            <strong>${l.title.replace(/^page\.\w+\(\)\s*[—–-]\s*/, '')}</strong>
            <span>${l.difficulty}</span>
          </button>`
        ).join('')}
      </div>`
    }).join('')

    nav.querySelectorAll('[data-lesson]').forEach((btn) => {
      btn.addEventListener('click', () => selectLesson(btn.dataset.lesson))
    })
  }

  function syncEditorLayout() {
    const body = $('.playwright-editor-body')
    const editor = $('[data-testid="code-editor"]')
    const preview = $('.playwright-code-preview')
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
      banner.classList.add('playwright-banner--error')
      banner.textContent = message
    }
    const title = $('[data-testid="lesson-title"]')
    if (title) title.textContent = 'Could not load lessons'
    const nav = $('[data-testid="lesson-nav"]')
    if (nav) nav.innerHTML = `<p class="pw-nav-error">${escapeHtml(message)}</p>`
    setStatus('fail')
  }

  async function init() {
    const params = new URLSearchParams(location.search)
    if (params.get('lesson')) activeId = params.get('lesson')

    try {
      const [metaRes, lessonsRes] = await Promise.all([
        fetch('/api/playwright/meta'),
        fetch('/api/playwright/lessons'),
      ])

      if (!metaRes.ok || !lessonsRes.ok) {
        showInitError('Playwright API unavailable — restart the sandbox with npm start.')
        return
      }

      meta = await metaRes.json()
      lessons = await lessonsRes.json()

      if (!Array.isArray(lessons) || !meta?.categories?.length) {
        showInitError('Invalid lesson data from /api/playwright/lessons.')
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

  const editorBody = $('.playwright-editor-body')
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
