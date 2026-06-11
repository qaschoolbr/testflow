const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page

  if (page === 'lab-issues') {
    initAxeScan()
    initBadModal()
    initBadFakeButton()
    initSectionNav()
  }

  if (page === 'lab-fixed') {
    initGoodModal()
    initFixedAxeScan()
    initSectionNav()
  }
})

async function initAxeScan() {
  const btn = $('[data-testid="run-axe-btn"]')
  const panel = $('[data-testid="axe-results"]')
  if (!btn || !panel) return

  btn.addEventListener('click', async () => {
    btn.disabled = true
    btn.textContent = 'Scanning…'

    try {
      if (typeof axe === 'undefined') {
        panel.innerHTML = '<p class="axe-empty">axe-core not loaded.</p>'
        return
      }

      const results = await axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] },
      })

      renderAxeResults(results)
    } catch (err) {
      panel.innerHTML = `<p class="axe-empty">Scan error: ${err.message}</p>`
    } finally {
      btn.disabled = false
      btn.textContent = 'Run axe scan'
    }
  })
}

function renderAxeResults(results) {
  const panel = $('[data-testid="axe-results"]')
  const violations = results.violations || []
  const passes = results.passes || []

  panel.innerHTML = `
    <div class="axe-summary">
      <span><span class="violations-count">${violations.length}</span> violations</span>
      <span><span class="passes-count">${passes.length}</span> passes</span>
    </div>
    <ul class="axe-violation-list" data-testid="axe-violation-list">
      ${violations.length === 0
        ? '<li class="axe-empty">No violations found (unexpected on this page!)</li>'
        : violations.map((v) => `
          <li class="axe-violation-item" data-testid="axe-violation-${v.id}">
            <strong>${v.id}</strong> · ${v.impact} · ${v.nodes.length} node(s)
            <span>${v.description}</span>
          </li>`).join('')}
    </ul>`

  panel.setAttribute('data-violations-count', String(violations.length))
}

function initBadModal() {
  const openBtn = $('[data-testid="bad-modal-open"]')
  const closeBtn = $('[data-testid="bad-modal-close"]')
  const backdrop = $('[data-testid="bad-modal-backdrop"]')
  if (!openBtn || !backdrop) return

  openBtn.addEventListener('click', () => {
    backdrop.hidden = false
  })
  closeBtn?.addEventListener('click', () => {
    backdrop.hidden = true
  })
}

function initBadFakeButton() {
  const fakeBtn = $('[data-testid="bad-fake-button"]')
  fakeBtn?.addEventListener('click', () => {
    alert('Clicked via mouse only — no keyboard support!')
  })
}

function initSectionNav() {
  const links = $$('.a11y-section-nav-link')
  const sections = links
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean)

  if (!links.length || !sections.length) return

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === id)
    })
  }

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = document.getElementById(link.dataset.section)
      if (!target) return
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActive(link.dataset.section)
    })
  })

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: [0, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
  } else {
    setActive(sections[0].id)
  }
}

function initFixedAxeScan() {
  const btn = $('[data-testid="run-axe-btn"]')
  const panel = $('[data-testid="axe-results-fixed"]')
  if (!btn || !panel) return

  btn.addEventListener('click', async () => {
    btn.disabled = true
    btn.textContent = 'Scanning…'

    try {
      if (typeof axe === 'undefined') {
        panel.innerHTML = '<p class="axe-empty">axe-core not loaded.</p>'
        return
      }

      const results = await axe.run(document, {
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
      })

      const violations = results.violations || []
      const passes = results.passes || []
      const v = violations.length

      panel.innerHTML = `
        <div class="axe-summary">
          <span><span class="${v ? 'violations-count' : 'passes-count'}">${v}</span> violations</span>
          <span><span class="passes-count">${passes.length}</span> passes</span>
        </div>
        ${v === 0
          ? '<p class="axe-success">No WCAG violations — well done!</p>'
          : `<ul class="axe-violation-list" data-testid="axe-violation-list">${violations.map((x) => `
              <li class="axe-violation-item" data-testid="axe-violation-${x.id}">
                <strong>${x.id}</strong>
                <span>${x.description}</span>
              </li>`).join('')}</ul>`}`

      panel.setAttribute('data-violations-count', String(v))
    } catch (err) {
      panel.innerHTML = `<p class="axe-empty">Scan error: ${err.message}</p>`
    } finally {
      btn.disabled = false
      btn.textContent = 'Run axe scan'
    }
  })
}

function initGoodModal() {
  const openBtn = $('[data-testid="good-modal-open"]')
  const closeBtn = $('[data-testid="good-modal-close"]')
  const backdrop = $('[data-testid="good-modal-backdrop"]')
  const modal = $('[data-testid="good-modal"]')
  if (!openBtn || !backdrop || !modal) return

  let lastFocus = null

  const open = () => {
    lastFocus = document.activeElement
    backdrop.hidden = false
    backdrop.setAttribute('aria-hidden', 'false')
    closeBtn?.focus()
  }

  const close = () => {
    backdrop.hidden = true
    backdrop.setAttribute('aria-hidden', 'true')
    lastFocus?.focus()
  }

  openBtn.addEventListener('click', open)
  closeBtn?.addEventListener('click', close)

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close()
  })

  document.addEventListener('keydown', (e) => {
    if (backdrop.hidden) return
    if (e.key === 'Escape') close()
    if (e.key === 'Tab') trapFocus(e, modal)
  })
}

function trapFocus(e, container) {
  const focusable = $$('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
    .filter((el) => !el.disabled && el.offsetParent !== null)
  if (focusable.length === 0) return

  const first = focusable[0]
  const last = focusable[focusable.length - 1]

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}
