(function () {
  const STORAGE_KEY = 'sandbox-theme'

  function getPreferredTheme() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored === 'light' || stored === 'dark') return stored
    } catch (_) { /* ignore */ }
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  }

  function updateHeroIllustrations(theme) {
    document.querySelectorAll('[data-hero-dark][data-hero-light]').forEach((img) => {
      const next = theme === 'light' ? img.dataset.heroLight : img.dataset.heroDark
      if (next && img.getAttribute('src') !== next) img.setAttribute('src', next)
    })
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    updateHeroIllustrations(theme)
    const btn = document.querySelector('[data-testid="theme-toggle"]')
    if (!btn) return
    const isLight = theme === 'light'
    btn.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode')
    btn.setAttribute('title', isLight ? 'Dark mode' : 'Light mode')
    btn.setAttribute('aria-pressed', isLight ? 'false' : 'true')
    btn.classList.toggle('theme-toggle--light', isLight)
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark'
    const next = current === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch (_) { /* ignore */ }
    applyTheme(next)
  }

  function createToggle() {
    if (document.querySelector('[data-testid="theme-toggle"]')) return

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'theme-toggle'
    btn.setAttribute('data-testid', 'theme-toggle')
    btn.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true"></span>'
    btn.addEventListener('click', toggleTheme)

    const targets = [
      '.landing-nav',
      '.lab-topbar-nav',
      '.site-topbar .topbar-actions',
      '.widgets-header-inner',
      '.site-sidebar-foot',
      '.lab-topbar',
      '.mobile-app-bar',
    ]

    for (const selector of targets) {
      const host = document.querySelector(selector)
      if (host) {
        host.appendChild(btn)
        applyTheme(document.documentElement.getAttribute('data-theme') || getPreferredTheme())
        return
      }
    }

    document.body.appendChild(btn)
    applyTheme(document.documentElement.getAttribute('data-theme') || getPreferredTheme())
  }

  applyTheme(getPreferredTheme())

  try {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (event) => {
      if (localStorage.getItem(STORAGE_KEY)) return
      applyTheme(event.matches ? 'light' : 'dark')
    })
  } catch (_) { /* ignore */ }

  function initThemeUi() {
    createToggle()
    updateHeroIllustrations(document.documentElement.getAttribute('data-theme') || getPreferredTheme())
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initThemeUi)
  } else {
    initThemeUi()
  }
})()
