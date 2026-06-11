(function () {
  const $ = (s, root = document) => root.querySelector(s)
  const $$ = (s, root = document) => root.querySelectorAll(s)

  let meta = null
  let lessons = []
  let activeId = 'get-selector'
  let intercepts = new Map()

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
      html = html.replace(/\bcy\b/g, '<span class="hl-cy">cy</span>')
      html = html.replace(/\.(get|contains|click|type|clear|check|uncheck|should|visit|url|title|intercept|wait|within|eq|first|as|and)\b/g, '.<span class="hl-chain">$1</span>')

      return indent + html
    }).join('\n')
  }

  function log(msg, type = 'info') {
    const panel = $('[data-testid="command-log"]')
    if (!panel) return
    const row = document.createElement('div')
    row.className = `cy-log-row cy-log-row--${type}`
    row.innerHTML = `<span class="cy-log-icon">${type === 'pass' ? '✓' : type === 'fail' ? '✗' : '›'}</span><span class="cy-log-text">${escapeHtml(msg)}</span>`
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
        // eslint-disable-next-line no-new-func
        new Function(lesson.sandboxScript)()
      } catch (e) {
        log(`Sandbox init error: ${e.message}`, 'fail')
      }
    }
    intercepts.clear()
  }

  function parseChains(source) {
    const lines = source.split('\n').filter((l) => {
      const t = l.trim()
      return t && !t.startsWith('//')
    })

    const chains = []
    let current = null

    for (const raw of lines) {
      const line = raw.trim()
      const cyMatch = line.match(/^cy\.(\w+)\((.*)$/) || line.match(/^cy\.(\w+)\(\)(.*)$/)

      if (cyMatch) {
        if (current) chains.push(current)
        const cmd = cyMatch[1]
        let argsStr = cyMatch[2] || ''
        if (argsStr.endsWith(')')) argsStr = argsStr.slice(0, -1)
        current = { root: cmd, args: parseArgs(argsStr), chain: [] }
        continue
      }

      const chainMatch = line.match(/^\.(\w+)\((.*)$/) || line.match(/^\.(\w+)\(\)(.*)$/)
      if (chainMatch && current) {
        let argsStr = chainMatch[2] || ''
        if (argsStr.endsWith(')')) argsStr = argsStr.slice(0, -1)
        current.chain.push({ cmd: chainMatch[1], args: parseArgs(argsStr) })
      }
    }
    if (current) chains.push(current)
    return chains
  }

  function parseArgs(str) {
    if (!str.trim()) return []
    const args = []
    let i = 0
    while (i < str.length) {
      while (str[i] === ' ' || str[i] === ',') i++
      if (i >= str.length) break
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
        const m = str.slice(i).match(/^[\w@.-]+/)
        if (m) { args.push(m[0]); i += m[0].length }
        else i++
      }
    }
    return args
  }

  function queryElements(rootCmd, args, subject) {
    const sandbox = getSandbox()
    if (!sandbox) return []

    if (rootCmd === 'get' && args[0]) {
      return [...sandbox.querySelectorAll(args[0])]
    }
    if (rootCmd === 'contains' && args[0]) {
      const all = [...sandbox.querySelectorAll('*')]
      return all.filter((el) => {
        const text = el.childNodes.length === 1 && el.childNodes[0].nodeType === 3
          ? el.textContent.trim()
          : null
        return text && text.includes(args[0])
      })
    }
    if (subject?.length) return subject
    return []
  }

  function isVisible(el) {
    if (!el) return false
    const style = window.getComputedStyle(el)
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false
    if (el.classList.contains('hidden')) return false
    const rect = el.getBoundingClientRect()
    return rect.width > 0 && rect.height > 0
  }

  async function runChain(chain) {
    const { root, args, chain: steps } = chain
    let subject = []
    let desc = `cy.${root}(${args.map((a) => JSON.stringify(a)).join(', ')})`

    if (root === 'visit') {
      log(`${desc} → navigates to ${args[0] || '/'} (simulated)`, 'info')
      const pathEl = getSandbox()?.querySelector('[data-testid=current-path]')
      if (pathEl) pathEl.textContent = args[0] || '/'
      return true
    }

    if (root === 'intercept') {
      const method = (args[0] || 'GET').toUpperCase()
      const url = args[1] || '*'
      const alias = steps.find((s) => s.cmd === 'as')?.args[0]
      intercepts.set(alias || `${method}:${url}`, { method, url, body: args[2] })
      log(`cy.intercept('${method}', '${url}')${alias ? `.as('${alias}')` : ''}`, 'info')
      return true
    }

    if (root === 'wait') {
      const alias = args[0]?.replace(/^@/, '') || ''
      log(`cy.wait('@${alias}') → stub resolved (simulated)`, 'info')
      await delay(300)
      return true
    }

    if (root === 'url' || root === 'title') {
      subject = [{ simulated: true, kind: root }]
    } else {
      subject = queryElements(root, args, subject)
      log(`${desc} → ${subject.length} element(s)`, subject.length ? 'info' : 'fail')
      if (!subject.length && root !== 'url') {
        throw new Error(`No elements matched: cy.${root}(${JSON.stringify(args[0])})`)
      }
    }

    for (const step of steps) {
      const stepDesc = `.${step.cmd}(${step.args.map((a) => JSON.stringify(a)).join(', ')})`
      subject = await runStep(step, subject, stepDesc)
    }
    return true
  }

  async function runStep(step, subject, stepDesc) {
    const { cmd, args } = step

    if (cmd === 'eq') {
      const idx = args[0] ?? 0
      const el = subject[idx]
      log(`${stepDesc} → element at index ${idx}`, el ? 'info' : 'fail')
      if (!el) throw new Error(`No element at index ${idx}`)
      return [el]
    }

    if (cmd === 'first') {
      log(`${stepDesc} → first of ${subject.length}`, subject[0] ? 'info' : 'fail')
      return subject.slice(0, 1)
    }

    if (cmd === 'within') {
      log(`${stepDesc} → scoped to parent`, 'info')
      const parent = subject[0]
      if (!parent) throw new Error('within() requires a parent element')
      const innerCode = args[0]
      if (typeof innerCode === 'function') return subject
      return subject
    }

    if (cmd === 'as') {
      log(`${stepDesc}`, 'info')
      return subject
    }

    if (cmd === 'click') {
      for (const el of subject) {
        if (el.simulated) continue
        el.click()
        el.classList.add('cy-highlight')
        setTimeout(() => el.classList.remove('cy-highlight'), 600)
      }
      log(`${stepDesc} → clicked ${subject.length} element(s)`, 'pass')
      await delay(150)
      return subject
    }

    if (cmd === 'type') {
      const val = args[0] || ''
      for (const el of subject) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.value = val
          el.dispatchEvent(new Event('input', { bubbles: true }))
        }
      }
      log(`${stepDesc} → typed "${val}"`, 'pass')
      return subject
    }

    if (cmd === 'clear') {
      for (const el of subject) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.value = ''
      }
      log(`${stepDesc}`, 'pass')
      return subject
    }

    if (cmd === 'check') {
      for (const el of subject) {
        if (el.type === 'checkbox' || el.type === 'radio') {
          el.checked = true
          el.dispatchEvent(new Event('change', { bubbles: true }))
        }
      }
      log(`${stepDesc}`, 'pass')
      await delay(100)
      return subject
    }

    if (cmd === 'uncheck') {
      for (const el of subject) {
        if (el.type === 'checkbox') {
          el.checked = false
          el.dispatchEvent(new Event('change', { bubbles: true }))
        }
      }
      log(`${stepDesc}`, 'pass')
      return subject
    }

    if (cmd === 'should' || cmd === 'and') {
      const assertion = args[0] || ''
      const expected = args[1]
      runAssertion(subject, assertion, expected, stepDesc)
      return subject
    }

    log(`${stepDesc} (not fully simulated)`, 'info')
    return subject
  }

  function runAssertion(subject, assertion, expected, stepDesc) {
    const neg = assertion.startsWith('not.')
    const base = neg ? assertion.slice(4) : assertion

    if (base === 'be.visible') {
      const ok = subject.every((el) => el.simulated || isVisible(el))
      const pass = neg ? !ok : ok
      if (!pass) throw new Error(`${stepDesc} failed — visibility`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    if (base === 'be.checked') {
      const ok = subject.every((el) => el.checked)
      const pass = neg ? !ok : ok
      if (!pass) throw new Error(`${stepDesc} failed — checked state`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    if (base === 'be.disabled') {
      const ok = subject.every((el) => el.disabled)
      const pass = neg ? !ok : ok
      if (!pass) throw new Error(`${stepDesc} failed — disabled state`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    if (base === 'disabled') {
      const ok = subject.every((el) => el.disabled)
      const pass = neg ? !ok : ok
      if (!pass) throw new Error(`${stepDesc} failed — disabled state`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    if (base === 'have.length') {
      const ok = subject.length === expected
      if (!ok) throw new Error(`Expected length ${expected}, got ${subject.length}`)
      log(`${stepDesc} ✓ (${subject.length})`, 'pass')
      return
    }

    if (base === 'have.text') {
      const ok = subject.every((el) => (el.textContent || '').trim() === expected)
      if (!ok) throw new Error(`${stepDesc} failed — text mismatch`)
      log(`${stepDesc} ✓ "${expected}"`, 'pass')
      return
    }

    if (base === 'contain') {
      const ok = subject.some((el) => (el.textContent || '').includes(expected))
      if (!ok) throw new Error(`${stepDesc} failed — "${expected}" not found`)
      log(`${stepDesc} ✓ contains "${expected}"`, 'pass')
      return
    }

    if (base === 'have.value') {
      const ok = subject.every((el) => (el.value || '') === expected)
      if (!ok) throw new Error(`${stepDesc} failed — value mismatch`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    if (base === 'include' && subject[0]?.simulated) {
      const pathEl = $('[data-testid=current-path]')
      const current = pathEl?.textContent || location.pathname
      const ok = current.includes(expected)
      if (!ok) throw new Error(`URL should include "${expected}"`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    if (base === 'exist') {
      const pass = neg ? subject.length === 0 : subject.length > 0
      if (!pass) throw new Error(`${stepDesc} failed`)
      log(`${stepDesc} ✓`, 'pass')
      return
    }

    log(`${stepDesc} (assertion simulated as pass)`, 'pass')
  }

  function delay(ms) {
    return new Promise((r) => setTimeout(r, ms))
  }

  async function runCode() {
    clearLog()
    const editor = $('[data-testid="code-editor"]')
    const source = editor?.value || ''
    const lesson = lessons.find((l) => l.id === activeId)
    if (lesson) resetSandbox(lesson)

    log('Running Cypress commands…', 'info')
    const runBtn = $('[data-testid="run-btn"]')
    if (runBtn) runBtn.disabled = true

    try {
      const chains = parseChains(source)
      if (!chains.length) {
        log('No cy.* commands found — add commands like cy.get(...)', 'fail')
        setStatus('fail')
        return
      }
      for (const chain of chains) {
        await runChain(chain)
        await delay(80)
      }
      log('All commands passed ✓', 'pass')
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
    el.className = `cy-run-status cy-run-status--${state}`
    el.textContent = state === 'pass' ? 'Passed' : state === 'fail' ? 'Failed' : 'Ready'
  }

  function selectLesson(id) {
    const lesson = lessons.find((l) => l.id === id)
    if (!lesson) return

    activeId = id
    $$('.cy-lesson-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.lesson === id))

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
      return `<div class="cy-nav-group" data-testid="nav-group-${cat.id}">
        <h4 class="cy-nav-group-title">${cat.icon} ${cat.name}</h4>
        ${items.map((l) =>
          `<button type="button" class="cy-lesson-btn${l.id === activeId ? ' is-active' : ''}" data-lesson="${l.id}" data-testid="lesson-${l.id}">
            <strong>${l.title.replace(/^cy\.\w+\(\)\s*[—–-]\s*/, '')}</strong>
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
    const body = $('.cypress-editor-body')
    const editor = $('[data-testid="code-editor"]')
    const preview = $('.cypress-code-preview')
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
      banner.classList.add('cypress-banner--error')
      banner.textContent = message
    }
    const title = $('[data-testid="lesson-title"]')
    if (title) title.textContent = 'Could not load lessons'
    const nav = $('[data-testid="lesson-nav"]')
    if (nav) {
      nav.innerHTML = `<p class="cy-nav-error">${escapeHtml(message)}</p>`
    }
    setStatus('fail')
  }

  async function init() {
    const params = new URLSearchParams(location.search)
    if (params.get('lesson')) activeId = params.get('lesson')

    try {
      const [metaRes, lessonsRes] = await Promise.all([
        fetch('/api/cypress/meta'),
        fetch('/api/cypress/lessons'),
      ])

      if (!metaRes.ok || !lessonsRes.ok) {
        showInitError(
          'Cypress API unavailable — restart the sandbox with npm start so /api/cypress/* routes are registered.'
        )
        return
      }

      meta = await metaRes.json()
      lessons = await lessonsRes.json()

      if (!Array.isArray(lessons) || !meta?.categories?.length) {
        showInitError('Invalid lesson data from /api/cypress/lessons — check server logs.')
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

  const editorBody = $('.cypress-editor-body')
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
