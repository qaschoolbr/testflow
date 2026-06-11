/**
 * Automation Sandbox — interactive behaviors for demo UI
 */

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

// ─── Toast ───────────────────────────────────────────────────────────────────
function showToast(message, type = 'success') {
  const container = $('#toast-container')
  const el = document.createElement('div')
  el.className = `toast toast-${type}`
  el.setAttribute('role', 'alert')
  el.setAttribute('data-testid', 'toast-message')
  el.textContent = message
  container.appendChild(el)
  setTimeout(() => el.remove(), 3500)
}

// ─── Result boxes ────────────────────────────────────────────────────────────
function showResult(id, message, type = 'success') {
  const el = $(id)
  el.textContent = message
  el.className = `result-visible result-${type}`
  el.setAttribute('data-testid', `${id.replace('#', '')}-visible`)
}

// ─── Login (client-side mock + optional API) ─────────────────────────────────
$('#login-form')?.addEventListener('submit', async (e) => {
  e.preventDefault()
  const email = $('#login-email').value
  const password = $('#login-password').value
  const useApi = $('#login-use-api').checked

  if (useApi) {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error?.message ?? 'Login failed')
      showResult('#login-result', `API login OK — token: ${data.token.slice(0, 20)}…`, 'success')
      sessionStorage.setItem('sandbox-token', data.token)
    } catch (err) {
      showResult('#login-result', err.message, 'error')
    }
  } else if (email === 'demo@automation.io' && password === 'Demo123!') {
    showResult('#login-result', `Welcome, ${email}! (client-side validation)`, 'success')
    $('#login-form').setAttribute('data-logged-in', 'true')
  } else {
    showResult('#login-result', 'Invalid credentials. Use demo@automation.io / Demo123!', 'error')
  }
})

// ─── Registration form ─────────────────────────────────────────────────────────
$('#registration-form')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const name = $('#reg-name').value.trim()
  const email = $('#reg-email').value.trim()
  const terms = $('#reg-terms').checked
  if (!terms) {
    showResult('#form-result', 'You must accept the terms.', 'error')
    return
  }
  showResult('#form-result', `Registered: ${name} <${email}>`, 'success')
  showToast('Registration submitted!')
})

// ─── Modal ───────────────────────────────────────────────────────────────────
const modalOverlay = $('#modal-overlay')
$('#open-modal-btn')?.addEventListener('click', () => {
  modalOverlay.classList.add('open')
  modalOverlay.setAttribute('aria-hidden', 'false')
  $('#modal-confirm-btn')?.focus()
})
$('#close-modal-btn')?.addEventListener('click', closeModal)
$('#modal-cancel-btn')?.addEventListener('click', closeModal)
modalOverlay?.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal()
})
$('#modal-confirm-btn')?.addEventListener('click', () => {
  showToast('Modal confirmed!', 'success')
  closeModal()
})

function closeModal() {
  modalOverlay.classList.remove('open')
  modalOverlay.setAttribute('aria-hidden', 'true')
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalOverlay?.classList.contains('open')) closeModal()
})

// ─── Native dialogs ────────────────────────────────────────────────────────────
$('#alert-btn')?.addEventListener('click', () => {
  window.alert('This is a native alert dialog.')
})
$('#confirm-btn')?.addEventListener('click', () => {
  const ok = window.confirm('Do you confirm this action?')
  showResult('#dialog-result', ok ? 'Confirmed via native dialog.' : 'Cancelled.', ok ? 'success' : 'info')
})

// ─── Tabs ────────────────────────────────────────────────────────────────────
$$('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tabId = btn.dataset.tab
    $$('.tab-btn').forEach((b) => b.setAttribute('aria-selected', 'false'))
    $$('.tab-panel').forEach((p) => p.classList.remove('active'))
    btn.setAttribute('aria-selected', 'true')
    $(`#${tabId}`)?.classList.add('active')
  })
})

// ─── Accordion ───────────────────────────────────────────────────────────────
$$('.accordion-trigger').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const panel = trigger.nextElementSibling
    const isOpen = panel.classList.toggle('open')
    trigger.setAttribute('aria-expanded', String(isOpen))
  })
})

// ─── Counter ─────────────────────────────────────────────────────────────────
let counter = 0
const counterDisplay = $('#counter-value')
$('#counter-increment')?.addEventListener('click', () => {
  counter += 1
  counterDisplay.textContent = String(counter)
  counterDisplay.setAttribute('data-count', String(counter))
})
$('#counter-decrement')?.addEventListener('click', () => {
  counter = Math.max(0, counter - 1)
  counterDisplay.textContent = String(counter)
  counterDisplay.setAttribute('data-count', String(counter))
})
$('#counter-reset')?.addEventListener('click', () => {
  counter = 0
  counterDisplay.textContent = '0'
  counterDisplay.setAttribute('data-count', '0')
})

// ─── Dynamic content ─────────────────────────────────────────────────────────
$('#load-dynamic-btn')?.addEventListener('click', async () => {
  const box = $('#dynamic-content')
  box.textContent = 'Loading…'
  box.classList.remove('loaded')
  await new Promise((r) => setTimeout(r, 1500))
  box.textContent = `Dynamic content loaded at ${new Date().toLocaleTimeString()}`
  box.classList.add('loaded')
  box.setAttribute('data-loaded', 'true')
})

// ─── API fetch demo ──────────────────────────────────────────────────────────
$('#fetch-users-btn')?.addEventListener('click', async () => {
  const result = $('#api-result')
  result.style.display = 'block'
  result.className = 'result-visible result-info'
  result.innerHTML = '<span class="spinner"></span> Fetching…'
  try {
    const res = await fetch('/api/users')
    const data = await res.json()
    result.className = 'result-visible result-success'
    result.textContent = `Fetched ${data.total} users: ${data.users.map((u) => u.name).join(', ')}`
  } catch {
    result.className = 'result-visible result-error'
    result.textContent = 'API request failed.'
  }
})

$('#fetch-slow-btn')?.addEventListener('click', async () => {
  const result = $('#api-result')
  result.style.display = 'block'
  result.className = 'result-visible result-info'
  result.textContent = 'Waiting for slow endpoint (2s)…'
  const start = Date.now()
  const res = await fetch('/api/slow')
  const data = await res.json()
  result.className = 'result-visible result-success'
  result.textContent = `${data.message} (${Date.now() - start}ms)`
})

// ─── Table filter & sort ───────────────────────────────────────────────────────
const tableData = [
  { id: 1, name: 'Alice QA', role: 'admin', status: 'active' },
  { id: 2, name: 'Bob Tester', role: 'user', status: 'active' },
  { id: 3, name: 'Carol SDET', role: 'user', status: 'inactive' },
  { id: 4, name: 'Dave Dev', role: 'admin', status: 'active' },
  { id: 5, name: 'Eve Engineer', role: 'user', status: 'active' },
  { id: 6, name: 'Frank QA', role: 'user', status: 'inactive' },
]

let sortCol = 'name'
let sortAsc = true
let currentPage = 1
const pageSize = 3

function renderTable() {
  const search = ($('#table-search')?.value ?? '').toLowerCase()
  let rows = tableData.filter((r) => r.name.toLowerCase().includes(search))
  rows.sort((a, b) => {
    const av = a[sortCol], bv = b[sortCol]
    return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
  })
  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
  currentPage = Math.min(currentPage, totalPages)
  const pageRows = rows.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  const tbody = $('#users-table tbody')
  tbody.innerHTML = pageRows.map((r) => `
    <tr data-testid="user-row-${r.id}">
      <td>${r.id}</td>
      <td>${r.name}</td>
      <td>${r.role}</td>
      <td><span class="badge" data-status="${r.status}">${r.status}</span></td>
    </tr>
  `).join('')

  $('#page-info').textContent = `Page ${currentPage} of ${totalPages}`
  $('#prev-page').disabled = currentPage <= 1
  $('#next-page').disabled = currentPage >= totalPages
  $('#table-row-count').textContent = `${rows.length} row(s)`
}

$('#table-search')?.addEventListener('input', () => { currentPage = 1; renderTable() })
$('#sort-name')?.addEventListener('click', () => {
  if (sortCol === 'name') sortAsc = !sortAsc
  else { sortCol = 'name'; sortAsc = true }
  renderTable()
})
$('#prev-page')?.addEventListener('click', () => { currentPage -= 1; renderTable() })
$('#next-page')?.addEventListener('click', () => { currentPage += 1; renderTable() })
renderTable()

// ─── Item list (filter) ────────────────────────────────────────────────────────
const items = ['Cypress', 'Playwright', 'pytest', 'REST Assured', 'Vitest', 'Selenium', 'Jest', 'Supertest']
$('#item-search')?.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase()
  const list = $('#item-list')
  list.innerHTML = items
    .filter((i) => i.toLowerCase().includes(q))
    .map((i) => `<li data-testid="item-${i.toLowerCase().replace(/\s/g, '-')}">${i}</li>`)
    .join('')
})

// ─── Switch toggle ───────────────────────────────────────────────────────────
$('#notifications-switch')?.addEventListener('click', function () {
  const checked = this.getAttribute('aria-checked') === 'true'
  this.setAttribute('aria-checked', String(!checked))
  $('#switch-status').textContent = !checked ? 'On' : 'Off'
})

// ─── Range slider ──────────────────────────────────────────────────────────────
$('#volume-slider')?.addEventListener('input', (e) => {
  $('#volume-value').textContent = e.target.value
})

// ─── Progress bar ──────────────────────────────────────────────────────────────
$('#progress-start')?.addEventListener('click', () => {
  const bar = $('#download-progress')
  let val = 0
  bar.value = 0
  const interval = setInterval(() => {
    val += 10
    bar.value = val
    if (val >= 100) {
      clearInterval(interval)
      showToast('Download complete!', 'success')
    }
  }, 200)
})

// ─── Drag and drop ─────────────────────────────────────────────────────────────
const dropZone = $('#drop-zone')
dropZone?.addEventListener('dragover', (e) => {
  e.preventDefault()
  dropZone.classList.add('drag-over')
})
dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'))
dropZone?.addEventListener('drop', (e) => {
  e.preventDefault()
  dropZone.classList.remove('drag-over')
  dropZone.classList.add('dropped')
  const file = e.dataTransfer.files[0]
  dropZone.textContent = file ? `Dropped: ${file.name}` : 'File dropped!'
  dropZone.setAttribute('data-dropped', 'true')
})

// ─── File upload ───────────────────────────────────────────────────────────────
$('#file-upload')?.addEventListener('change', (e) => {
  const file = e.target.files[0]
  if (file) {
    showResult('#upload-result', `Selected: ${file.name} (${file.size} bytes)`, 'success')
  }
})

// ─── Disabled / loading button ───────────────────────────────────────────────
$('#loading-btn')?.addEventListener('click', async function () {
  this.disabled = true
  this.innerHTML = '<span class="spinner"></span> Loading…'
  await new Promise((r) => setTimeout(r, 2000))
  this.disabled = false
  this.textContent = 'Done!'
  showToast('Loading button finished.')
  setTimeout(() => { this.textContent = 'Simulate Loading' }, 1500)
})

// ─── Shadow DOM ──────────────────────────────────────────────────────────────
const shadowHost = $('#shadow-host')
if (shadowHost && !shadowHost.shadowRoot) {
  const shadow = shadowHost.attachShadow({ mode: 'open' })
  shadow.innerHTML = `
    <style>
      button { background: #3b82f6; color: #fff; border: none; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; font: inherit; }
    </style>
    <p style="margin:0 0 0.5rem;color:#8b9cb3;font-size:0.85rem;">Content inside Shadow DOM</p>
    <button type="button" data-testid="shadow-button">Shadow Button</button>
  `
  shadow.querySelector('button')?.addEventListener('click', () => {
    showToast('Shadow DOM button clicked!', 'success')
  })
}

// ─── iframe message ────────────────────────────────────────────────────────────
window.addEventListener('message', (e) => {
  if (e.data?.type === 'sandbox-iframe-click') {
    showResult('#iframe-result', `Message from iframe: ${e.data.message}`, 'info')
  }
})

// Init item list
$('#item-search')?.dispatchEvent(new Event('input'))
