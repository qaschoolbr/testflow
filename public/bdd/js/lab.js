(function () {
  const $ = (s) => document.querySelector(s)
  const $$ = (s) => document.querySelectorAll(s)

  let meta
  let features = []
  let activeId = 'web-login'

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  const KEYWORDS = [
    'Scenario Outline', 'Scenario', 'Feature', 'Background', 'Examples',
    'Given', 'When', 'Then', 'And', 'But',
  ]

  function highlightGherkin(text) {
    return text.split('\n').map((line) => {
      const trimmed = line.trimStart()
      const indent = line.slice(0, line.length - trimmed.length)
      let html = escapeHtml(trimmed)

      if (trimmed.startsWith('#')) {
        return `${indent}<span class="hl-comment">${html}</span>`
      }

      if (trimmed.startsWith('@')) {
        return `${indent}<span class="hl-tag">${html}</span>`
      }

      html = html.replace(/"[^"]*"/g, (m) => `<span class="hl-str">${m}</span>`)

      for (const kw of KEYWORDS) {
        const re = new RegExp(`^${kw}\\b`)
        if (re.test(trimmed)) {
          const cls = kw.toLowerCase().replace(/\s+/g, '-')
          const map = {
            feature: 'hl-feature',
            scenario: 'hl-scenario',
            'scenario-outline': 'hl-scenario',
            background: 'hl-scenario',
            examples: 'hl-scenario',
            given: 'hl-given',
            when: 'hl-when',
            then: 'hl-then',
            and: 'hl-and',
            but: 'hl-and',
          }
          html = html.replace(re, `<span class="${map[cls] || 'hl-scenario'}">${kw}</span>`)
          break
        }
      }

      return indent + html
    }).join('\n')
  }

  function renderLineGutter(lineCount) {
    const gutter = $('[data-testid="line-gutter"]')
    if (!gutter) return
    gutter.innerHTML = Array.from({ length: lineCount }, (_, i) =>
      `<span class="bdd-line-num">${i + 1}</span>`
    ).join('')
  }

  function syncGutterScroll() {
    const wrap = $('.bdd-gherkin-wrap')
    const gutter = $('[data-testid="line-gutter"]')
    if (!wrap || !gutter) return
    gutter.scrollTop = wrap.scrollTop
  }

  function updateUrl(id) {
    const url = new URL(location.href)
    url.searchParams.set('feature', id)
    history.replaceState(null, '', url)
  }

  async function init() {
    const params = new URLSearchParams(location.search)
    if (params.get('feature')) activeId = params.get('feature')

    const [metaRes, featuresRes] = await Promise.all([
      fetch('/api/bdd/meta'),
      fetch('/api/bdd/features'),
    ])
    meta = await metaRes.json()
    features = await featuresRes.json()

    const countEl = $('[data-testid="stat-features"]')
    if (countEl) countEl.textContent = String(meta.features.length)

    renderNav()
    selectFeature(activeId)
  }

  function renderNav() {
    const nav = $('[data-testid="feature-nav"]')
    if (!nav || !meta) return

    nav.innerHTML = meta.features.map((f) =>
      `<button type="button" class="bdd-feature-btn${f.id === activeId ? ' is-active' : ''}" data-feature="${f.id}" data-testid="feature-${f.id}">
        <strong>${f.name}</strong>
        <span>${f.file.split('/').pop()}</span>
      </button>`
    ).join('')

    nav.querySelectorAll('[data-feature]').forEach((btn) => {
      btn.addEventListener('click', () => selectFeature(btn.dataset.feature))
    })
  }

  function getActiveBody() {
    const item = features.find((f) => f.id === activeId)
    return item?.feature || ''
  }

  function selectFeature(id) {
    const feature = meta.features.find((f) => f.id === id)
    const item = features.find((f) => f.id === id)
    if (!feature || !item) return

    activeId = id
    $$('.bdd-feature-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.feature === id))

    const body = item.feature
    const lines = body.split('\n').length

    $('[data-testid="template-file"]').textContent = feature.file
    $('[data-testid="template-summary"]').textContent = feature.summary
    $('[data-testid="stat-lines"]').textContent = String(lines)
    $('[data-testid="template-gherkin"]').innerHTML = highlightGherkin(body)
    $('[data-testid="template-tags"]').innerHTML = feature.tags
      .map((t) => `<span class="bdd-tag">${t}</span>`).join('')
    $('[data-testid="feature-framework"]').textContent = feature.framework

    const portalLink = $('[data-testid="portal-link"]')
    if (portalLink) {
      portalLink.href = feature.portal
      portalLink.textContent = `Open ${feature.portal}`
    }

    renderLineGutter(lines)
    syncGutterScroll()
    updateUrl(id)

    const statusEl = $('[data-testid="copy-status"]')
    if (statusEl) statusEl.textContent = ''
  }

  async function copyFeature() {
    await navigator.clipboard.writeText(getActiveBody())
    const statusEl = $('[data-testid="copy-status"]')
    if (statusEl) {
      statusEl.textContent = 'Copied!'
      setTimeout(() => { statusEl.textContent = '' }, 2000)
    }
  }

  function downloadFeature() {
    const feature = meta.features.find((f) => f.id === activeId)
    const body = getActiveBody()
    const filename = (feature?.file || 'scenario.feature').split('/').pop()
    const blob = new Blob([body], { type: 'text/plain' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename
    a.click()
    URL.revokeObjectURL(a.href)
  }

  $('[data-testid="copy-btn"]')?.addEventListener('click', copyFeature)
  $('[data-testid="download-btn"]')?.addEventListener('click', downloadFeature)
  $('.bdd-gherkin-wrap')?.addEventListener('scroll', syncGutterScroll)

  init()
})()
