/**
 * Shared utilities, auth, and shell for /mobile Appium training app
 */

export const $ = (sel, root = document) => root.querySelector(sel)
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

const AUTH_KEY = 'sandbox-mobile-auth'

export function getAuth() {
  try {
    const raw = sessionStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function setAuth(user) {
  sessionStorage.setItem(AUTH_KEY, JSON.stringify(user))
}

export function clearAuth() {
  sessionStorage.removeItem(AUTH_KEY)
  sessionStorage.removeItem('sandbox-mobile-token')
}

export function requireAuth() {
  if (getAuth()) return getAuth()
  const redirect = encodeURIComponent(window.location.pathname + window.location.search)
  window.location.href = `/mobile/login.html?redirect=${redirect}`
  return null
}

export function initShell(pageId) {
  const auth = getAuth()
  if (!auth) return

  $$('.mobile-tab-bar a[data-tab]').forEach((link) => {
    link.classList.toggle('active', link.dataset.tab === pageId)
  })

  const drawerUser = $('[data-testid="drawer-user-name"]')
  if (drawerUser) drawerUser.textContent = auth.name || auth.email

  const profileName = $('[data-testid="profile-name"]')
  if (profileName) profileName.textContent = auth.name || 'Demo User'

  initDrawer()
}

function initDrawer() {
  const menuBtn = $('[data-testid="menu-btn"]')
  const closeBtn = $('[data-testid="drawer-close"]')
  const overlay = $('[data-testid="drawer-overlay"]')
  const drawer = $('[data-testid="drawer"]')

  const open = () => {
    overlay?.classList.add('open')
    drawer?.classList.add('open')
    drawer?.setAttribute('aria-hidden', 'false')
  }
  const close = () => {
    overlay?.classList.remove('open')
    drawer?.classList.remove('open')
    drawer?.setAttribute('aria-hidden', 'true')
  }

  menuBtn?.addEventListener('click', open)
  closeBtn?.addEventListener('click', close)
  overlay?.addEventListener('click', close)

  $('#drawer-logout')?.addEventListener('click', handleLogout)
  $$('[data-testid="profile-logout-btn"]').forEach((btn) => {
    btn.addEventListener('click', handleLogout)
  })
}

function handleLogout(e) {
  e.preventDefault()
  clearAuth()
  window.location.href = '/mobile/index.html'
}

export function showToast(message) {
  let toast = $('[data-testid="mobile-toast"]')
  if (!toast) {
    toast = document.createElement('div')
    toast.className = 'mobile-toast'
    toast.setAttribute('data-testid', 'mobile-toast')
    toast.setAttribute('role', 'alert')
    toast.setAttribute('aria-live', 'polite')
    document.body.appendChild(toast)
  }
  toast.textContent = message
  toast.classList.add('show')
  setTimeout(() => toast.classList.remove('show'), 3000)
}

export function showResult(id, message, type = 'success') {
  const el = $(id)
  if (!el) return
  el.textContent = message
  el.className = `mobile-result visible ${type}`
}

export function clearResult(id) {
  const el = $(id)
  if (!el) return
  el.textContent = ''
  el.className = 'mobile-result'
}

export function setFieldError(input, errorEl, message) {
  if (!input || !errorEl) return
  input.setAttribute('aria-invalid', 'true')
  errorEl.textContent = message
  errorEl.hidden = false
}

export function clearFieldError(input, errorEl) {
  if (!input || !errorEl) return
  input.removeAttribute('aria-invalid')
  errorEl.textContent = ''
  errorEl.hidden = true
}

export function bindFieldErrorClear(input, errorEl) {
  input?.addEventListener('input', () => clearFieldError(input, errorEl))
}

export function validateLoginFields(emailInput, passwordInput, emailError, passwordError) {
  clearFieldError(emailInput, emailError)
  clearFieldError(passwordInput, passwordError)

  let valid = true
  if (!emailInput?.value.trim()) {
    setFieldError(emailInput, emailError, 'Email is required.')
    valid = false
  }
  if (!passwordInput?.value) {
    setFieldError(passwordInput, passwordError, 'Password is required.')
    valid = false
  }
  return valid
}

export const DEMO_CREDENTIALS = {
  email: 'demo@automation.io',
  password: 'Demo123!',
}

/** Appium-friendly: expose test id as accessibility hint via aria-label when missing */
export function enhanceAccessibility() {
  $$('[data-testid]').forEach((el) => {
    if (!el.getAttribute('aria-label') && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') {
      const label = el.getAttribute('data-testid').replace(/-/g, ' ')
      if (!el.textContent?.trim() || el.tagName === 'BUTTON') {
        el.setAttribute('aria-label', label)
      }
    }
  })
}
