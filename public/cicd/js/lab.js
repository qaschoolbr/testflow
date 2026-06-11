(function () {
  const $ = (s) => document.querySelector(s)
  const $$ = (s) => document.querySelectorAll(s)

  const PROVIDER_META = {
    github: { icon: 'GH', label: 'GitHub Actions' },
    gitlab: { icon: 'GL', label: 'GitLab CI' },
    jenkins: { icon: 'JK', label: 'Jenkins' },
    azure: { icon: 'AZ', label: 'Azure DevOps' },
    circleci: { icon: 'CC', label: 'CircleCI' },
    bitbucket: { icon: 'BB', label: 'Bitbucket' },
  }

  let meta
  let templates = []
  let activeId = 'github'
  let defaultBaseUrl = 'http://localhost:5050'

  function escapeHtml(text) {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
  }

  function getBaseUrl() {
    const input = $('[data-testid="base-url-input"]')
    const value = input?.value?.trim()
    return value || defaultBaseUrl
  }

  function applyBaseUrl(template) {
    return template
      .split(defaultBaseUrl).join(getBaseUrl())
      .split('http://localhost:5050').join(getBaseUrl())
  }

  function highlightYaml(text) {
    return text.split('\n').map((line) => {
      const escaped = escapeHtml(line)
      if (/^\s*#/.test(line)) return `<span class="hl-comment">${escaped}</span>`

      let html = escaped
      // Quote strings and URLs before key spans — otherwise "hl-key" inside class="hl-key" gets matched
      html = html.replace(/"[^"]*"/g, (m) => `<span class="hl-str">${m}</span>`)
      html = html.replace(/'[^']*'/g, (m) => `<span class="hl-str">${m}</span>`)
      html = html.replace(/(https?:\/\/\S+)/g, (m) => `<span class="hl-url">${m}</span>`)
      html = html.replace(
        /^(\s*)([a-zA-Z0-9_.-]+)(:)/,
        (_, indent, key, colon) => `${indent}<span class="hl-key">${key}</span>${colon}`
      )
      html = html.replace(/: (true|false)\b/g, ': <span class="hl-bool">$1</span>')
      html = html.replace(/: (\d+)\b/g, ': <span class="hl-num">$1</span>')
      return html
    }).join('\n')
  }

  function detectJobs(template, providerId) {
    const jobs = []
    if (providerId === 'gitlab') {
      const stageMatch = template.match(/stages:\s*\n((?:\s*-\s*.+\n)+)/)
      if (stageMatch) {
        stageMatch[1].split('\n').forEach((line) => {
          const m = line.match(/-\s*(.+)/)
          if (m) jobs.push(m[1].trim())
        })
      }
    }
    if (providerId === 'github') {
      const jobsBlock = template.match(/jobs:\s*\n([\s\S]*?)(?:\n\S|\s*$)/)
      if (jobsBlock) {
        jobsBlock[1].split('\n').forEach((line) => {
          const m = line.match(/^\s{2}([a-z0-9_-]+):/)
          if (m) jobs.push(m[1])
        })
      }
    }
    if (providerId === 'jenkins') {
      const re = /stage\('([^']+)'\)/g
      let match
      while ((match = re.exec(template)) !== null) jobs.push(match[1])
    }
    if (providerId === 'azure') {
      const re = /- stage: (\S+)/g
      let match
      while ((match = re.exec(template)) !== null) jobs.push(match[1])
    }
    if (providerId === 'circleci') {
      jobs.push('health', 'api')
    }
    if (providerId === 'bitbucket') {
      const re = /name: ([^\n]+)/g
      let match
      while ((match = re.exec(template)) !== null) jobs.push(match[1].trim())
    }
    return jobs.length ? jobs : ['prepare', 'test', 'report']
  }

  function renderLineGutter(lineCount) {
    const gutter = $('[data-testid="line-gutter"]')
    if (!gutter) return
    gutter.innerHTML = Array.from({ length: lineCount }, (_, i) =>
      `<span class="cicd-line-num">${i + 1}</span>`
    ).join('')
  }

  function syncGutterScroll() {
    const wrap = $('.cicd-yaml-wrap')
    const gutter = $('[data-testid="line-gutter"]')
    if (!wrap || !gutter) return
    gutter.scrollTop = wrap.scrollTop
  }

  function renderPipelineStages(jobs) {
    const el = $('[data-testid="pipeline-stages"]')
    if (!el) return
    el.innerHTML = jobs.map((job, i) =>
      `<div class="cicd-pipeline-step">
        <span class="cicd-pipeline-step-num">${i + 1}</span>
        <span class="cicd-pipeline-step-name">${escapeHtml(job)}</span>
      </div>`
    ).join('')
  }

  function updateStats(template, jobs) {
    const lines = template.split('\n').length
    const linesEl = $('[data-testid="stat-lines"]')
    const jobsEl = $('[data-testid="stat-jobs"]')
    if (linesEl) linesEl.textContent = String(lines)
    if (jobsEl) jobsEl.textContent = String(jobs.length)
    renderLineGutter(lines)
    syncGutterScroll()
  }

  function updateUrl(id) {
    const url = new URL(location.href)
    url.searchParams.set('provider', id)
    history.replaceState(null, '', url)
  }

  async function init() {
    const params = new URLSearchParams(location.search)
    if (params.get('provider')) activeId = params.get('provider')

    const [metaRes, templatesRes] = await Promise.all([
      fetch('/api/cicd/meta'),
      fetch('/api/cicd/templates'),
    ])
    meta = await metaRes.json()
    templates = await templatesRes.json()
    defaultBaseUrl = meta.baseUrl || defaultBaseUrl

    const baseInput = $('[data-testid="base-url-input"]')
    if (baseInput) baseInput.value = defaultBaseUrl

    const providersEl = $('[data-testid="stat-providers"]')
    if (providersEl) providersEl.textContent = String(meta.providers.length)

    renderTabs()
    selectProvider(activeId)
  }

  function renderTabs() {
    const nav = $('[data-testid="provider-nav"]')
    if (!nav || !meta) return

    nav.innerHTML = meta.providers.map((p) => {
      const pm = PROVIDER_META[p.id] || { icon: 'CI', label: p.name }
      const shortFile = p.file.length > 28 ? `…${p.file.slice(-26)}` : p.file
      return `<button type="button" class="cicd-provider-btn cicd-provider-btn--${p.id}${p.id === activeId ? ' is-active' : ''}" data-provider="${p.id}" data-testid="provider-${p.id}">
        <span class="cicd-provider-icon">${pm.icon}</span>
        <span class="cicd-provider-info">
          <span class="cicd-provider-name">${p.name}</span>
          <span class="cicd-provider-file">${shortFile}</span>
        </span>
      </button>`
    }).join('')

    nav.querySelectorAll('[data-provider]').forEach((btn) => {
      btn.addEventListener('click', () => selectProvider(btn.dataset.provider))
    })
  }

  function getActiveTemplate() {
    const tmpl = templates.find((t) => t.id === activeId)
    return tmpl ? applyBaseUrl(tmpl.template) : ''
  }

  function selectProvider(id) {
    const provider = meta.providers.find((p) => p.id === id)
    const tmpl = templates.find((t) => t.id === id)
    if (!provider || !tmpl) return

    activeId = id
    $$('.cicd-provider-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.provider === id)
    })

    const pm = PROVIDER_META[id] || { icon: 'CI', label: provider.name }
    const yaml = applyBaseUrl(tmpl.template)
    const jobs = detectJobs(yaml, id)

    const fileEl = $('[data-testid="template-file"]')
    const summaryEl = $('[data-testid="template-summary"]')
    const tagsEl = $('[data-testid="template-tags"]')
    const yamlEl = $('[data-testid="template-yaml"]')
    const iconEl = $('[data-testid="provider-icon"]')
    const nameEl = $('[data-testid="provider-name"]')
    const slugEl = $('[data-testid="provider-slug"]')

    if (fileEl) fileEl.textContent = provider.file
    if (summaryEl) summaryEl.textContent = provider.summary
    if (tagsEl) {
      tagsEl.innerHTML = provider.tags.map((t) => `<span class="cicd-tag">${t}</span>`).join('')
    }
    if (yamlEl) yamlEl.innerHTML = highlightYaml(yaml)
    if (iconEl) {
      iconEl.textContent = pm.icon
      iconEl.className = `cicd-provider-hero-icon cicd-provider-hero-icon--${id}`
    }
    if (nameEl) nameEl.textContent = provider.name
    if (slugEl) slugEl.textContent = provider.slug

    updateStats(yaml, jobs)
    renderPipelineStages(jobs)
    updateUrl(id)

    const statusEl = $('[data-testid="copy-status"]')
    if (statusEl) statusEl.textContent = ''
  }

  function refreshYaml() {
    const yamlEl = $('[data-testid="template-yaml"]')
    if (!yamlEl) return
    const yaml = getActiveTemplate()
    yamlEl.innerHTML = highlightYaml(yaml)
    const jobs = detectJobs(yaml, activeId)
    updateStats(yaml, jobs)
    renderPipelineStages(jobs)
  }

  async function copyYaml() {
    const statusEl = $('[data-testid="copy-status"]')
    await navigator.clipboard.writeText(getActiveTemplate())
    if (statusEl) {
      statusEl.textContent = 'Copied!'
      setTimeout(() => { statusEl.textContent = '' }, 2000)
    }
  }

  function downloadYaml() {
    const provider = meta.providers.find((p) => p.id === activeId)
    const yaml = getActiveTemplate()
    const filename = (provider?.file || 'pipeline.yml').split('/').pop()
    const blob = new Blob([yaml], { type: 'text/yaml' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename
    a.click()
    URL.revokeObjectURL(a.href)
  }

  function setHealthBadge(state, text) {
    const badge = $('[data-testid="health-badge"]')
    if (!badge) return
    badge.className = `cicd-health-badge cicd-health-badge--${state}`
    badge.textContent = text
  }

  async function healthCheck() {
    const outEl = $('[data-testid="health-output"]')
    const btn = $('[data-testid="health-btn"]')
    setHealthBadge('idle', 'Health: checking…')
    if (btn) btn.disabled = true

    const t0 = performance.now()
    try {
      const res = await fetch('/health')
      const body = await res.json()
      const ms = Math.round(performance.now() - t0)
      const payload = { status: res.status, ms, body }
      if (outEl) outEl.textContent = JSON.stringify(payload, null, 2)
      if (res.ok) {
        setHealthBadge('ok', `Health: ${res.status} OK · ${ms}ms`)
      } else {
        setHealthBadge('fail', `Health: ${res.status} failed`)
      }
    } catch (err) {
      if (outEl) outEl.textContent = JSON.stringify({ error: err.message }, null, 2)
      setHealthBadge('fail', 'Health: unreachable')
    } finally {
      if (btn) btn.disabled = false
    }
  }

  $('[data-testid="copy-btn"]')?.addEventListener('click', copyYaml)
  $('[data-testid="download-btn"]')?.addEventListener('click', downloadYaml)
  $('[data-testid="health-btn"]')?.addEventListener('click', healthCheck)
  $('[data-testid="base-url-input"]')?.addEventListener('input', refreshYaml)
  $('.cicd-yaml-wrap')?.addEventListener('scroll', syncGutterScroll)

  init()
})()
