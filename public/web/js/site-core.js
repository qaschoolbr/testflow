/**
 * Shared utilities, auth, and shell for /web multi-page site
 */

export const $ = (sel, root = document) => root.querySelector(sel)
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

const AUTH_KEY = 'sandbox-auth'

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
  sessionStorage.removeItem('sandbox-token')
}

export function requireAuth() {
  if (getAuth()) return getAuth()
  const redirect = encodeURIComponent(window.location.pathname + window.location.search)
  window.location.href = `/web/login.html?redirect=${redirect}`
  return null
}

export function initShell(pageId) {
  const auth = getAuth()
  if (!auth) return

  const userEl = $('[data-testid="topbar-user-name"]')
  if (userEl) userEl.textContent = auth.name || auth.email

  $$('.site-nav a[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === pageId)
  })

  $('#nav-logout')?.addEventListener('click', (e) => {
    e.preventDefault()
    clearAuth()
    window.location.href = '/web/index.html'
  })
}

export function showToast(message, type = 'success') {
  let container = $('#toast-container')
  if (!container) {
    container = document.createElement('div')
    container.id = 'toast-container'
    container.setAttribute('aria-live', 'polite')
    document.body.appendChild(container)
  }
  const el = document.createElement('div')
  el.className = `toast toast-${type}`
  el.setAttribute('role', 'alert')
  el.setAttribute('data-testid', 'toast-message')
  el.textContent = message
  container.appendChild(el)
  setTimeout(() => el.remove(), 3500)
}

export function showResult(id, message, type = 'success') {
  const el = $(id)
  if (!el) return
  el.textContent = message
  el.className = `result-visible result-${type}`
}

export function clearResult(id) {
  const el = $(id)
  if (!el) return
  el.textContent = ''
  el.className = ''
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

// ── Notifications ─────────────────────────────────────────────────────────────
const NOTIF_KEY = 'sandbox-notifications'

const DEFAULT_NOTIFS = [
  { id: 'n1', title: 'New team member', body: 'Alice QA joined the workspace.', read: false, time: '2m ago' },
  { id: 'n2', title: 'Dashboard refreshed', body: 'Real-time data updated successfully.', read: false, time: '15m ago' },
  { id: 'n3', title: 'Settings saved', body: 'Your profile changes were applied.', read: true, time: '1h ago' },
  { id: 'n4', title: 'API health check', body: 'All endpoints returned 200 OK.', read: true, time: '3h ago' },
]

export function getNotifications() {
  try {
    const raw = sessionStorage.getItem(NOTIF_KEY)
    return raw ? JSON.parse(raw) : DEFAULT_NOTIFS.map((n) => ({ ...n }))
  } catch {
    return DEFAULT_NOTIFS.map((n) => ({ ...n }))
  }
}

export function saveNotifications(list) {
  sessionStorage.setItem(NOTIF_KEY, JSON.stringify(list))
}

export function initNotifications() {
  const bell = $('#notif-bell')
  const badge = $('#notif-badge')
  const dropdown = $('#notif-dropdown')
  const list = $('#notif-list')
  const markAll = $('#notif-mark-all')
  if (!bell || !dropdown || !list) return

  function render() {
    const notifs = getNotifications()
    const unread = notifs.filter((n) => !n.read).length
    badge.textContent = unread > 0 ? String(unread) : ''
    badge.style.display = unread > 0 ? 'inline-flex' : 'none'
    bell.setAttribute('aria-label', `Notifications${unread ? ` (${unread} unread)` : ''}`)

    if (notifs.length === 0) {
      list.innerHTML = '<li class="notif-empty" data-testid="notif-empty">No notifications</li>'
      return
    }

    list.innerHTML = notifs.map((n) => `
      <li class="notif-item${n.read ? ' is-read' : ''}" data-id="${n.id}" data-testid="notif-item-${n.id}" role="listitem">
        <span class="notif-dot" aria-hidden="true"></span>
        <div class="notif-item-content">
          <strong>${n.title}</strong>
          <span>${n.body}</span>
          <time>${n.time}</time>
        </div>
        <button class="notif-mark-btn" data-id="${n.id}" data-testid="notif-read-${n.id}" aria-label="Mark as read">✓</button>
      </li>`).join('')

    list.querySelectorAll('.notif-mark-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation()
        const updated = getNotifications().map((n) => n.id === btn.dataset.id ? { ...n, read: true } : n)
        saveNotifications(updated)
        render()
      })
    })
  }

  bell.addEventListener('click', (e) => {
    e.stopPropagation()
    const open = bell.getAttribute('aria-expanded') === 'true'
    bell.setAttribute('aria-expanded', String(!open))
    dropdown.hidden = open
    if (!open) render()
  })

  markAll?.addEventListener('click', () => {
    saveNotifications(getNotifications().map((n) => ({ ...n, read: true })))
    render()
  })

  document.addEventListener('click', (e) => {
    if (!bell.contains(e.target) && !dropdown.contains(e.target)) {
      dropdown.hidden = true
      bell.setAttribute('aria-expanded', 'false')
    }
  })

  render()
}
