/**
 * Page-specific behaviors for /web multi-page site
 */
import {
  $, $$, showToast, showResult, clearResult, setAuth, getAuth, requireAuth, initShell, DEMO_CREDENTIALS,
  bindFieldErrorClear, validateLoginFields,
  initNotifications,
} from './site-core.js'

const page = document.body.dataset.page

if (page && page !== 'landing' && page !== 'login' && page !== 'register' && !page.startsWith('error-')) {
  requireAuth()
  initShell(page)
  initNotifications()
}

// ─── Dashboard page ────────────────────────────────────────────────────────────
if (page === 'dashboard') {
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const auth = getAuth()
  const name = auth?.name || auth?.email || 'Demo User'
  const greetEl = $('#dash-greeting')
  if (greetEl) greetEl.textContent = `${greeting}, ${name}`

  const runModal = $('#run-modal')
  $('#btn-new-run')?.addEventListener('click', () => {
    runModal?.classList.add('open')
    runModal?.setAttribute('aria-hidden', 'false')
    $('#run-suite')?.focus()
  })
  $('#run-modal-cancel')?.addEventListener('click', () => {
    runModal?.classList.remove('open')
    runModal?.setAttribute('aria-hidden', 'true')
  })
  $('#run-modal-confirm')?.addEventListener('click', () => {
    const suite = $('#run-suite')?.value
    const env = $('#run-env')?.value
    runModal?.classList.remove('open')
    runModal?.setAttribute('aria-hidden', 'true')
    showToast(`${suite} run queued on ${env}`, 'success')
  })
  runModal?.addEventListener('click', (e) => {
    if (e.target === runModal) { runModal.classList.remove('open'); runModal.setAttribute('aria-hidden', 'true') }
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && runModal?.classList.contains('open')) {
      runModal.classList.remove('open'); runModal.setAttribute('aria-hidden', 'true')
    }
  })
}

// ─── Login ───────────────────────────────────────────────────────────────────
if (page === 'login') {
  if (getAuth()) {
    window.location.href = '/web/dashboard.html'
  }

  const emailInput = $('#login-email')
  const passwordInput = $('#login-password')
  const emailError = $('#login-email-error')
  const passwordError = $('#login-password-error')

  bindFieldErrorClear(emailInput, emailError)
  bindFieldErrorClear(passwordInput, passwordError)

  const params = new URLSearchParams(window.location.search)
  const redirect = params.get('redirect') || '/web/dashboard.html'

  $('#login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    clearResult('#login-result')

    if (!validateLoginFields(emailInput, passwordInput, emailError, passwordError)) {
      (emailInput?.value.trim() ? passwordInput : emailInput)?.focus()
      return
    }

    const email = emailInput.value.trim()
    const password = passwordInput.value
    const useApi = $('#login-use-api')?.checked

    const finish = (user, token) => {
      setAuth({ email: user.email, name: user.name || user.email, token })
      if (token) sessionStorage.setItem('sandbox-token', token)
      showResult('#login-result', 'Login successful! Redirecting…', 'success')
      setTimeout(() => { window.location.href = redirect }, 600)
    }

    if (useApi) {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error?.message ?? 'Login failed')
        finish(data.user, data.token)
      } catch (err) {
        showResult('#login-result', err.message, 'error')
      }
    } else if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      finish({ email, name: 'Demo User' }, 'sandbox-jwt-token-demo')
    } else {
      showResult('#login-result', 'Invalid credentials. Use demo@automation.io / Demo123!', 'error')
    }
  })
}

// ─── Register ────────────────────────────────────────────────────────────────
if (page === 'register') {
  $('#registration-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const name = $('#reg-name').value.trim()
    const email = $('#reg-email').value.trim()
    if (!$('#reg-terms').checked) {
      showResult('#form-result', 'You must accept the terms.', 'error')
      return
    }
    showResult('#form-result', `Account created for ${name}. You can sign in now.`, 'success')
    showToast('Registration complete!')
    setTimeout(() => { window.location.href = '/web/login.html' }, 1500)
  })
}

// ─── Widgets page (Oficina port) ───────────────────────────────────────────────
if (page === 'widgets') {
  const jobs = {
    amazon: { title: 'Amazon', role: 'Senior QA Engineer', lang: 'Java', salary: 'R$ 8.000,00', location: 'São Paulo', note: 'Senior automation engineer for fintech products.' },
    apple: { title: 'Apple', role: 'QA Leader', lang: 'Python', salary: 'R$ 10.000,00', location: 'San Francisco', note: 'Lead QA across multiple squads.' },
    google: { title: 'Google', role: 'QA Consultant', lang: 'JavaScript', salary: 'R$ 3.400,00', location: 'São Paulo', note: 'Minimum 2 years corporate consulting experience.' },
  }

  const jobModal = $('#job-modal-overlay')
  $$('.job-detail-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const job = jobs[btn.dataset.job]
      if (!job) return
      $('#job-modal-title').textContent = `Company: ${job.title}`
      $('#job-modal-body').innerHTML = `
        <p><strong>Role:</strong> ${job.role}</p>
        <p><strong>Location:</strong> ${job.location}</p>
        <p><strong>Language:</strong> ${job.lang}</p>
        <p><strong>Salary:</strong> ${job.salary}</p>
        <hr style="border:none;border-top:1px solid var(--border);margin:0.75rem 0;">
        <p style="color:var(--muted);font-size:0.9rem;">${job.note}</p>`
      jobModal.classList.add('open')
      jobModal.setAttribute('aria-hidden', 'false')
    })
  })
  $('#job-modal-close')?.addEventListener('click', () => {
    jobModal.classList.remove('open')
    jobModal.setAttribute('aria-hidden', 'true')
  })
  jobModal?.addEventListener('click', (e) => {
    if (e.target === jobModal) {
      jobModal.classList.remove('open')
      jobModal.setAttribute('aria-hidden', 'true')
    }
  })

  // File upload
  $('#customFile')?.addEventListener('change', function () {
    const label = $('#file-label')
    const btn = $('#upload')
    const name = this.files[0]?.name ?? ''
    if (label) {
      label.textContent = name || 'Select file…'
      label.classList.toggle('has-file', !!name)
    }
    if (btn) btn.disabled = !name
  })
  $('#upload')?.addEventListener('click', () => {
    showResult('#upload-widget-result', 'File uploaded successfully!', 'success')
    showToast('Upload complete!')
  })

  // Native select toggle
  $('#companies-toggle')?.addEventListener('click', function () {
    const sel = $('#dropdown')
    const disabled = sel.disabled
    sel.disabled = !disabled
    this.textContent = disabled ? 'Disable' : 'Enable'
  })

  // Select2 — wait for jQuery
  if (window.$ && window.$.fn.select2) {
    window.$('.select-os').select2({ width: '100%' })
    window.$('.select-os-multi').select2({ width: '100%' })

    $('#os-toggle')?.addEventListener('click', function () {
      const sel = window.$('.select-os')
      const disabled = sel.prop('disabled')
      sel.prop('disabled', !disabled).trigger('change.select2')
      this.textContent = disabled ? 'Disable' : 'Enable'
    })
    $('#os-multi-toggle')?.addEventListener('click', function () {
      const sel = window.$('.select-os-multi')
      const disabled = sel.prop('disabled')
      sel.prop('disabled', !disabled).trigger('change.select2')
      this.textContent = disabled ? 'Disable' : 'Enable'
    })
  }

  // Cadastro form
  const cadastroFields = ['#nome', '#sobrenome', '#cadastro-email']
  const checkCadastro = () => {
    const filled = cadastroFields.every((sel) => $(sel)?.value.trim())
    const btn = $('#cadastrar')
    if (btn) btn.disabled = !filled
  }
  cadastroFields.forEach((sel) => $(sel)?.addEventListener('input', checkCadastro))
  $('#cadastro')?.addEventListener('submit', (e) => {
    e.preventDefault()
    showResult('#cadastro-result', 'Registration successful!', 'success')
    showToast('Cadastro realizado!')
  })

  // Alerts
  $('#alert-native')?.addEventListener('click', () => {
    const msg = 'I am a native alert!'
    window.alert(msg)
    $('#confirmacao').textContent = msg
  })
  $('#confirm-native')?.addEventListener('click', () => {
    const ok = window.confirm('Click OK to confirm.')
    $('#confirmacao').textContent = ok ? 'Confirmed.' : 'Cancelled.'
  })
  $('#prompt-native')?.addEventListener('click', () => {
    const age = window.prompt('What is your age?')
    $('#confirmacao').textContent = age ? `You are ${age} years old.` : 'No age provided.'
  })
  $('#sweet-alert')?.addEventListener('click', () => {
    if (window.Swal) {
      window.Swal.fire('Congratulations!', 'You now know all alert types.', 'success')
    }
  })

  // Drag swap
  let dragSrc = null
  $$('#drags .drag-box').forEach((box) => {
    box.addEventListener('dragstart', (e) => {
      dragSrc = box
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/html', box.innerHTML)
    })
    box.addEventListener('dragenter', () => box.classList.add('over'))
    box.addEventListener('dragleave', () => box.classList.remove('over'))
    box.addEventListener('dragover', (e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move' })
    box.addEventListener('drop', (e) => {
      e.stopPropagation()
      box.classList.remove('over')
      if (dragSrc && dragSrc !== box) {
        const tmp = box.innerHTML
        box.innerHTML = dragSrc.innerHTML
        dragSrc.innerHTML = e.dataTransfer.getData('text/html') || tmp
      }
      return false
    })
  })

  // Random field
  const randomTypes = ['dia', 'mes', 'ano']
  const randomLabels = { dia: 'Day of birth', mes: 'Month of birth', ano: 'Year of birth' }
  const pickRandom = () => {
    const t = randomTypes[Math.floor(Math.random() * randomTypes.length)]
    const label = $('#randomico')
    if (label) {
      label.innerHTML = `<strong>${randomLabels[t]}</strong>`
      label.dataset.randomType = t
    }
    const field = $('.random')
    if (field) field.id = t
  }
  pickRandom()

  $('.random')?.addEventListener('input', function () {
    $('#random-ok').disabled = !this.value
  })
  $('#random-ok')?.addEventListener('click', () => {
    const val = $('.random')?.value
    $('#random-text').textContent = val ? `You entered: ${val}` : ''
  })

  // Keyboard
  const keyNames = {
    8: 'BACKSPACE', 9: 'TAB', 13: 'ENTER', 16: 'SHIFT', 17: 'CONTROL', 18: 'ALT',
    27: 'ESCAPE', 32: 'SPACE', 37: 'LEFT', 38: 'UP', 39: 'RIGHT', 40: 'DOWN',
  }
  for (let i = 48; i <= 57; i++) keyNames[i] = String(i - 48)
  for (let i = 65; i <= 90; i++) keyNames[i] = String.fromCharCode(i)
  for (let i = 112; i <= 123; i++) keyNames[i] = `F${i - 111}`

  $('#keyboard')?.addEventListener('keydown', (e) => {
    e.preventDefault()
    const field = $('#keyboard')
    if (field) field.value = ''
    const name = keyNames[e.which] ?? keyNames[e.keyCode] ?? `Code ${e.which}`
    $('#key-text').textContent = `You pressed: ${name}`
  })
}

// ─── Components page ─────────────────────────────────────────────────────────
if (page === 'components') {
  const modalOverlay = $('#modal-overlay')
  $('#open-modal-btn')?.addEventListener('click', () => {
    modalOverlay.classList.add('open')
    modalOverlay.setAttribute('aria-hidden', 'false')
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
    modalOverlay?.classList.remove('open')
    modalOverlay?.setAttribute('aria-hidden', 'true')
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay?.classList.contains('open')) closeModal()
  })

  $('#alert-btn')?.addEventListener('click', () => window.alert('This is a native alert dialog.'))
  $('#confirm-btn')?.addEventListener('click', () => {
    const ok = window.confirm('Do you confirm this action?')
    showResult('#dialog-result', ok ? 'Confirmed.' : 'Cancelled.', ok ? 'success' : 'info')
  })
  $('#prompt-btn')?.addEventListener('click', () => {
    const val = window.prompt('Enter your name:')
    showResult('#dialog-result', val ? `Hello, ${val}!` : 'Prompt cancelled.', val ? 'success' : 'info')
  })
  $('#toast-btn')?.addEventListener('click', () => showToast('Toast from Components page!'))

  $$('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.dataset.tab
      $$('.tab-btn').forEach((b) => b.setAttribute('aria-selected', 'false'))
      $$('.tab-panel').forEach((p) => p.classList.remove('active'))
      btn.setAttribute('aria-selected', 'true')
      $(`#${tabId}`)?.classList.add('active')
    })
  })

  $$('.accordion-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const panel = trigger.nextElementSibling
      const isOpen = panel.classList.toggle('open')
      trigger.setAttribute('aria-expanded', String(isOpen))
    })
  })

  $('#loading-btn')?.addEventListener('click', async function () {
    this.disabled = true
    this.innerHTML = '<span class="spinner"></span> Loading…'
    await new Promise((r) => setTimeout(r, 2000))
    this.disabled = false
    this.textContent = 'Done!'
    showToast('Loading finished.')
    setTimeout(() => { this.textContent = 'Simulate Loading' }, 1500)
  })
}

// ─── Settings page ─────────────────────────────────────────────────────────────
if (page === 'settings') {
  $('#settings-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    showResult('#form-result', 'Profile saved successfully.', 'success')
    showToast('Profile saved!')
  })

  $('#password-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const curr = $('#password-current')?.value
    const next = $('#password-new')?.value
    const res = $('#password-result')
    if (!curr || !next) { showResult('#password-result', 'Both fields are required.', 'error'); return }
    if (next.length < 8) { showResult('#password-result', 'New password must be at least 8 characters.', 'error'); return }
    showResult('#password-result', 'Password updated successfully.', 'success')
    $('#password-current').value = ''
    $('#password-new').value = ''
  })

  $('#twofa-switch')?.addEventListener('click', function () {
    const checked = this.getAttribute('aria-checked') === 'true'
    this.setAttribute('aria-checked', String(!checked))
    $('#twofa-status').textContent = !checked ? 'Enabled' : 'Disabled'
    showToast(!checked ? '2FA enabled.' : '2FA disabled.')
  })

  $('#copy-token-btn')?.addEventListener('click', () => {
    const val = $('#api-key-display')?.textContent ?? ''
    navigator.clipboard?.writeText(val).catch(() => {})
    showToast('Token copied to clipboard.')
    const r = $('#token-result')
    if (r) { r.textContent = 'Copied.'; r.className = 'result-visible result-success'; setTimeout(() => { r.textContent = '' }, 2000) }
  })

  $('#rotate-token-btn')?.addEventListener('click', () => {
    const newToken = `tf-${Math.random().toString(36).slice(2, 10)}-${Math.random().toString(36).slice(2, 10)}`
    const disp = $('#api-key-display')
    if (disp) disp.textContent = newToken
    showToast('API token rotated.', 'success')
  })

  $('#save-webhook-btn')?.addEventListener('click', () => {
    const url = $('#webhook-url')?.value.trim()
    const r = $('#webhook-result')
    if (!url) { if (r) { r.textContent = 'Enter a URL first.'; r.className = 'result-visible result-error' }; return }
    if (r) { r.textContent = `Webhook saved: ${url}`; r.className = 'result-visible result-success' }
    showToast('Webhook URL saved.')
  })

  $('#delete-account-btn')?.addEventListener('click', () => {
    const ok = window.confirm('Delete your account? This action cannot be undone.')
    if (ok) showToast('Account deletion requested (demo — no actual data removed).', 'success')
  })

  $('#notifications-switch')?.addEventListener('click', function () {
    const checked = this.getAttribute('aria-checked') === 'true'
    this.setAttribute('aria-checked', String(!checked))
    $('#switch-status').textContent = !checked ? 'On' : 'Off'
  })

  $('#volume-slider')?.addEventListener('input', (e) => {
    $('#volume-value').textContent = e.target.value
  })

  $('#file-upload')?.addEventListener('change', (e) => {
    const file = e.target.files[0]
    if (file) showResult('#upload-result', `Selected: ${file.name} (${file.size} bytes)`, 'success')
  })
}

// ─── Team page ─────────────────────────────────────────────────────────────────
if (page === 'team') {
  const AVATAR_COLORS = ['#3b82f6','#6366f1','#8b5cf6','#ec4899','#f59e0b','#22c55e','#06b6d4']
  function avatarColor(name) { let h = 0; for (const c of name) h = (h * 31 + c.charCodeAt(0)) % AVATAR_COLORS.length; return AVATAR_COLORS[h] }
  function initials(name) { return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase() }

  const tableData = [
    { id: 1, name: 'Alice QA', email: 'alice@testflow.io', role: 'admin', department: 'Quality', status: 'active', lastActive: '2 min ago' },
    { id: 2, name: 'Bob Tester', email: 'bob@testflow.io', role: 'user', department: 'QA', status: 'active', lastActive: '1 hour ago' },
    { id: 3, name: 'Carol SDET', email: 'carol@testflow.io', role: 'sdet', department: 'Automation', status: 'inactive', lastActive: '3 days ago' },
    { id: 4, name: 'Dave Dev', email: 'dave@testflow.io', role: 'admin', department: 'Engineering', status: 'active', lastActive: '5 min ago' },
    { id: 5, name: 'Eve Engineer', email: 'eve@testflow.io', role: 'sdet', department: 'Automation', status: 'active', lastActive: '30 min ago' },
    { id: 6, name: 'Frank QA', email: 'frank@testflow.io', role: 'user', department: 'QA', status: 'inactive', lastActive: '1 week ago' },
  ]
  let sortCol = 'name', sortAsc = true, currentPage = 1
  const pageSize = 4

  const ROLE_BADGE = { admin: 'badge--info', sdet: 'badge--warning', user: '' }
  const ROLE_LABEL = { admin: 'Admin', sdet: 'SDET', user: 'Member' }

  function renderTable() {
    const search = ($('#table-search')?.value ?? '').toLowerCase()
    const roleF = $('#role-filter')?.value ?? ''
    const statusF = $('#status-filter')?.value ?? ''
    let rows = tableData.filter((r) => {
      const matchSearch = r.name.toLowerCase().includes(search) || r.email.toLowerCase().includes(search)
      const matchRole = !roleF || r.role === roleF
      const matchStatus = !statusF || r.status === statusF
      return matchSearch && matchRole && matchStatus
    })
    rows.sort((a, b) => {
      const av = a[sortCol], bv = b[sortCol]
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av))
    })
    const totalPages = Math.max(1, Math.ceil(rows.length / pageSize))
    currentPage = Math.min(currentPage, totalPages)
    const pageRows = rows.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    const color = (r) => avatarColor(r.name)
    $('#users-table tbody').innerHTML = pageRows.map((r) => `
      <tr data-testid="user-row-${r.id}" data-id="${r.id}">
        <td>
          <div style="display:flex;align-items:center;gap:0.65rem;">
            <span class="user-avatar" style="background:${color(r)};" data-testid="avatar-${r.id}" aria-hidden="true">${initials(r.name)}</span>
            <div>
              <span data-testid="cell-name-${r.id}" style="display:block;font-size:0.875rem;font-weight:500;">${r.name}</span>
              <span style="font-size:0.775rem;color:var(--muted);">${r.department}</span>
            </div>
          </div>
        </td>
        <td data-testid="cell-email-${r.id}" style="font-size:0.825rem;color:var(--muted);">${r.email}</td>
        <td data-testid="cell-role-${r.id}">
          <span class="badge ${ROLE_BADGE[r.role] || ''}" data-role="${r.role}">${ROLE_LABEL[r.role] || r.role}</span>
        </td>
        <td data-testid="cell-department-${r.id}" style="font-size:0.825rem;color:var(--muted);">${r.department}</td>
        <td>
          <span class="status-indicator" data-testid="cell-status-${r.id}" data-status="${r.status}">
            <span class="status-dot status-dot--${r.status}" aria-hidden="true"></span>
            ${r.status}
          </span>
        </td>
        <td data-testid="cell-lastactive-${r.id}" style="font-size:0.775rem;color:var(--muted);">${r.lastActive}</td>
        <td><button type="button" class="edit-row-btn" data-id="${r.id}" data-testid="edit-row-${r.id}" aria-label="Edit ${r.name}">Edit</button></td>
      </tr>`).join('')
    $('#page-info').textContent = `Page ${currentPage} of ${totalPages}`
    $('#prev-page').disabled = currentPage <= 1
    $('#next-page').disabled = currentPage >= totalPages
    $('#table-row-count').textContent = `${rows.length} row(s)`

    $$('.edit-row-btn').forEach((btn) => {
      btn.addEventListener('click', () => startInlineEdit(parseInt(btn.dataset.id)))
    })
  }

  function startInlineEdit(id) {
    const rec = tableData.find((r) => r.id === id)
    if (!rec) return
    const tr = $(`[data-testid="user-row-${id}"]`)
    if (!tr) return
    tr.innerHTML = `
      <td>${rec.id}</td>
      <td><input class="inline-edit" data-testid="edit-name-${id}" value="${rec.name}" aria-label="Edit name" /></td>
      <td><select class="inline-edit" data-testid="edit-role-${id}" aria-label="Edit role">
        <option value="admin"${rec.role === 'admin' ? ' selected' : ''}>admin</option>
        <option value="user"${rec.role === 'user' ? ' selected' : ''}>user</option>
      </select></td>
      <td><span class="badge" data-status="${rec.status}">${rec.status}</span></td>
      <td>
        <div style="display:flex;gap:0.3rem;">
          <button type="button" class="btn btn-primary row-save-btn" data-id="${id}" data-testid="save-row-${id}">Save</button>
          <button type="button" class="btn btn-secondary row-save-btn" data-testid="cancel-row-${id}" onclick="void 0">Cancel</button>
        </div>
      </td>`
    tr.querySelector(`[data-testid="save-row-${id}"]`)?.addEventListener('click', () => {
      const nameVal = tr.querySelector(`[data-testid="edit-name-${id}"]`)?.value.trim()
      const roleVal = tr.querySelector(`[data-testid="edit-role-${id}"]`)?.value
      if (nameVal) rec.name = nameVal
      if (roleVal) rec.role = roleVal
      showToast(`${rec.name} updated.`, 'success')
      renderTable()
    })
    tr.querySelector(`[data-testid="cancel-row-${id}"]`)?.addEventListener('click', renderTable)
  }

  $('#table-search')?.addEventListener('input', () => { currentPage = 1; renderTable() })
  $('#role-filter')?.addEventListener('change', () => { currentPage = 1; renderTable() })
  $('#status-filter')?.addEventListener('change', () => { currentPage = 1; renderTable() })
  $('#sort-name')?.addEventListener('click', () => {
    if (sortCol === 'name') sortAsc = !sortAsc
    else { sortCol = 'name'; sortAsc = true }
    renderTable()
  })
  $('#prev-page')?.addEventListener('click', () => { currentPage -= 1; renderTable() })
  $('#next-page')?.addEventListener('click', () => { currentPage += 1; renderTable() })
  renderTable()

  // Invite modal
  const inviteModal = $('#invite-modal')
  $('#invite-btn')?.addEventListener('click', () => {
    inviteModal?.classList.add('open')
    inviteModal?.setAttribute('aria-hidden', 'false')
    $('#invite-name')?.focus()
  })
  const closeInvite = () => {
    inviteModal?.classList.remove('open')
    inviteModal?.setAttribute('aria-hidden', 'true')
    $('#invite-name').value = ''
    $('#invite-email').value = ''
    const err = $('#invite-error')
    if (err) { err.style.display = 'none'; err.textContent = '' }
  }
  $('#invite-cancel')?.addEventListener('click', closeInvite)
  inviteModal?.addEventListener('click', (e) => { if (e.target === inviteModal) closeInvite() })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && inviteModal?.classList.contains('open')) closeInvite()
  })
  $('#invite-confirm')?.addEventListener('click', () => {
    const name = $('#invite-name')?.value.trim()
    const email = $('#invite-email')?.value.trim()
    const role = $('#invite-role')?.value
    const err = $('#invite-error')
    if (!name || !email) {
      err.textContent = 'Name and email are required.'
      err.style.display = 'block'
      return
    }
    if (!email.includes('@')) {
      err.textContent = 'Please enter a valid email address.'
      err.style.display = 'block'
      return
    }
    const newId = Math.max(...tableData.map((r) => r.id)) + 1
    tableData.push({ id: newId, name, email, role, department: 'QA', status: 'active', lastActive: 'just now' })
    closeInvite()
    renderTable()
    showToast(`Invitation sent to ${email}`, 'success')
  })

  const items = ['Cypress', 'Playwright', 'pytest', 'REST Assured', 'Vitest', 'Selenium', 'Jest', 'Supertest']
  $('#item-search')?.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase()
    $('#item-list').innerHTML = items
      .filter((i) => i.toLowerCase().includes(q))
      .map((i) => `<li data-testid="item-${i.toLowerCase().replace(/\s/g, '-')}">${i}</li>`)
      .join('')
  })
  $('#item-search')?.dispatchEvent(new Event('input'))
}

// ─── Activity page ─────────────────────────────────────────────────────────────
if (page === 'activity') {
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

  $('#load-dynamic-btn')?.addEventListener('click', async () => {
    const box = $('#dynamic-content')
    box.textContent = 'Loading…'
    box.classList.remove('loaded')
    await new Promise((r) => setTimeout(r, 1500))
    box.textContent = `Loaded at ${new Date().toLocaleTimeString()}`
    box.classList.add('loaded')
    box.setAttribute('data-loaded', 'true')
  })

  $('#progress-start')?.addEventListener('click', () => {
    const bar = $('#download-progress')
    const badge = $('#pipeline-status-badge')
    const pct = $('#pipeline-pct')
    let val = 0
    bar.value = 0
    if (badge) { badge.textContent = 'Running'; badge.className = 'badge badge--warning' }
    const interval = setInterval(() => {
      val += 5
      bar.value = val
      if (pct) pct.textContent = `${val}%`
      if (val >= 100) {
        clearInterval(interval)
        if (badge) { badge.textContent = 'Passed'; badge.className = 'badge badge--success' }
        showToast('Pipeline completed — all checks passed.', 'success')
      }
    }, 120)
  })

  const dropZone = $('#drop-zone')
  dropZone?.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over') })
  dropZone?.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'))
  dropZone?.addEventListener('drop', (e) => {
    e.preventDefault()
    dropZone.classList.remove('drag-over')
    dropZone.classList.add('dropped')
    const file = e.dataTransfer.files[0]
    dropZone.textContent = file ? `Dropped: ${file.name}` : 'File dropped!'
    dropZone.setAttribute('data-dropped', 'true')
  })

  $('#fetch-users-btn')?.addEventListener('click', async () => {
    const result = $('#api-result')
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
    result.className = 'result-visible result-info'
    result.textContent = 'Waiting for slow endpoint (2s)…'
    const start = Date.now()
    const res = await fetch('/api/slow')
    const data = await res.json()
    result.className = 'result-visible result-success'
    result.textContent = `${data.message} (${Date.now() - start}ms)`
  })
}

// ─── Advanced page ─────────────────────────────────────────────────────────────
if (page === 'advanced') {
  const shadowHost = $('#shadow-host')
  if (shadowHost && !shadowHost.shadowRoot) {
    const shadow = shadowHost.attachShadow({ mode: 'open' })
    shadow.innerHTML = `
      <style>button{background:#3b82f6;color:#fff;border:none;padding:0.5rem 1rem;border-radius:6px;cursor:pointer;font:inherit}</style>
      <p style="margin:0 0 0.5rem;color:#8b9cb3;font-size:0.85rem">Content inside Shadow DOM</p>
      <button type="button" data-testid="shadow-button">Shadow Button</button>`
    shadow.querySelector('button')?.addEventListener('click', () => showToast('Shadow DOM clicked!', 'success'))
  }
  window.addEventListener('message', (e) => {
    if (e.data?.type === 'sandbox-iframe-click') {
      showResult('#iframe-result', `Message from iframe: ${e.data.message}`, 'info')
    }
  })
}

// ─── Wizard page ───────────────────────────────────────────────────────────────
if (page === 'wizard') {
  let currentStep = 1
  const totalSteps = 3

  function getField(id) { return $(id)?.value?.trim() ?? '' }
  function getRadio(name) { return document.querySelector(`[name="${name}"]:checked`)?.value ?? '' }

  function showError(stepId, msg) {
    const el = $(`#step${stepId}-error`)
    if (!el) return
    el.textContent = msg
    el.hidden = false
  }

  function clearErrors() {
    $$('.wizard-step-error').forEach((el) => { el.hidden = true; el.textContent = '' })
  }

  function validateStep(step) {
    clearErrors()
    if (step === 1) {
      if (!getField('#wizard-name')) { showError(1, 'Full name is required.'); return false }
      const email = getField('#wizard-email')
      if (!email || !email.includes('@')) { showError(1, 'A valid email is required.'); return false }
      if (!getField('#wizard-dob')) { showError(1, 'Date of birth is required.'); return false }
      if (!$('#wizard-country')?.value) { showError(1, 'Please select a country.'); return false }
      return true
    }
    if (step === 2) {
      if (!getRadio('wizard-role')) { showError(2, 'Please select a role.'); return false }
      if (!getRadio('wizard-framework')) { showError(2, 'Please select a primary framework.'); return false }
      if (!$('#wizard-terms')?.checked) { showError(2, 'You must accept the terms.'); return false }
      return true
    }
    return true
  }

  function updateProgress() {
    $$('.wizard-step').forEach((el) => {
      const s = parseInt(el.dataset.step)
      el.classList.toggle('active', s === currentStep)
      el.classList.toggle('done', s < currentStep)
      el.removeAttribute('aria-current')
      if (s === currentStep) el.setAttribute('aria-current', 'step')
    })
    const c12 = $('#connector-1-2')
    const c23 = $('#connector-2-3')
    if (c12) c12.classList.toggle('done', currentStep > 1)
    if (c23) c23.classList.toggle('done', currentStep > 2)
    $('#wizard-step-count').textContent = `Step ${currentStep} of ${totalSteps}`
    $('#wizard-back').disabled = currentStep === 1
    $('#wizard-next').textContent = currentStep === totalSteps ? 'Submit' : 'Next →'
  }

  function goToStep(step) {
    $$('.wizard-panel').forEach((p) => p.classList.remove('active'))
    $(`#wizard-panel-${step}`)?.classList.add('active')
    currentStep = step
    updateProgress()
  }

  function populateReview() {
    const country = $('#wizard-country')
    const countryLabel = country?.options[country.selectedIndex]?.text ?? '—'
    $('#review-name').textContent = getField('#wizard-name') || '—'
    $('#review-email').textContent = getField('#wizard-email') || '—'
    $('#review-dob').textContent = getField('#wizard-dob') || '—'
    $('#review-country').textContent = countryLabel
    $('#review-role').textContent = getRadio('wizard-role') || '—'
    $('#review-framework').textContent = getRadio('wizard-framework') || '—'
    $('#review-experience').textContent = `${$('#wizard-experience')?.value ?? 3} years`
    $('#review-newsletter').textContent = $('#wizard-newsletter')?.checked ? 'Yes' : 'No'
  }

  $('#wizard-experience')?.addEventListener('input', (e) => {
    $('#experience-display').textContent = e.target.value
  })

  $('#wizard-next')?.addEventListener('click', () => {
    if (!validateStep(currentStep)) return
    if (currentStep < totalSteps) {
      if (currentStep === totalSteps - 1) populateReview()
      goToStep(currentStep + 1)
    } else {
      const name = getField('#wizard-name')
      $('#wizard-nav').hidden = true
      $$('.wizard-panel').forEach((p) => p.classList.remove('active'))
      $$('.wizard-step-connector, .wizard-progress').forEach((el) => el.style.display = 'none')
      $('#wizard-success').hidden = false
      $('#wizard-success-message').textContent = `Welcome, ${name}! Your profile has been submitted.`
      showToast('Wizard complete!', 'success')
    }
  })

  $('#wizard-back')?.addEventListener('click', () => {
    if (currentStep > 1) { clearErrors(); goToStep(currentStep - 1) }
  })

  $('#wizard-restart')?.addEventListener('click', () => {
    $$('input[type="text"], input[type="email"], input[type="date"]').forEach((el) => { el.value = '' })
    $$('select').forEach((el) => { el.selectedIndex = 0 })
    $$('input[type="radio"], input[type="checkbox"]').forEach((el) => { el.checked = false })
    const exp = $('#wizard-experience')
    if (exp) { exp.value = 3; $('#experience-display').textContent = '3' }
    $('#wizard-nav').hidden = false
    $$('.wizard-step-connector, .wizard-progress').forEach((el) => { el.style.display = '' })
    $('#wizard-success').hidden = true
    clearErrors()
    goToStep(1)
  })

  updateProgress()
}

// ─── UI States page ────────────────────────────────────────────────────────────
if (page === 'states') {
  const ITEMS = ['Cypress', 'Playwright', 'pytest', 'REST Assured', 'Vitest', 'Selenium', 'Jest', 'Supertest', 'k6', 'Bruno']
  const METRICS = [
    { title: 'Test runs', value: '1,284' },
    { title: 'Pass rate', value: '97.3%' },
    { title: 'Avg duration', value: '4.2 s' },
    { title: 'Flaky tests', value: '3' },
    { title: 'Coverage', value: '84%' },
    { title: 'Open defects', value: '7' },
  ]

  // 1. Skeleton loading
  function showSkeleton() {
    const c = $('#skeleton-container')
    c.setAttribute('data-loading', 'true')
    c.innerHTML = `<div class="skeleton-grid" data-testid="skeleton-grid">
      ${Array.from({ length: 4 }, () => `
        <div class="skeleton-card" data-testid="skeleton-card">
          <div class="skeleton-line shimmer" style="height:12px;width:60%;"></div>
          <div class="skeleton-line shimmer" style="height:28px;width:40%;margin-top:0.5rem;"></div>
          <div class="skeleton-line shimmer" style="height:10px;width:80%;margin-top:0.75rem;"></div>
          <div class="skeleton-line shimmer" style="height:10px;width:55%;"></div>
        </div>`).join('')}
    </div>`
  }

  function showLoaded() {
    const c = $('#skeleton-container')
    c.removeAttribute('data-loading')
    c.innerHTML = `<div class="skeleton-grid" data-testid="loaded-grid">
      ${METRICS.slice(0, 4).map((m) => `
        <div class="partial-card" data-testid="loaded-card">
          <p class="partial-card-title">${m.title}</p>
          <p class="partial-card-value">${m.value}</p>
        </div>`).join('')}
    </div>`
  }

  $('#skeleton-trigger')?.addEventListener('click', async () => {
    showSkeleton()
    await new Promise((r) => setTimeout(r, 1500))
    showLoaded()
  })
  $('#skeleton-reset')?.addEventListener('click', () => {
    $('#skeleton-container').innerHTML = '<p style="color:var(--muted);font-size:0.875rem;" data-testid="skeleton-idle">Click "Load cards" to begin.</p>'
    $('#skeleton-container').removeAttribute('data-loading')
  })

  // 2. Empty state
  function renderEmptySearch(q) {
    const box = $('#empty-results')
    if (!q) { box.innerHTML = ''; return }
    const matches = ITEMS.filter((i) => i.toLowerCase().includes(q.toLowerCase()))
    if (matches.length === 0) {
      box.innerHTML = `<div class="empty-state" data-testid="empty-state">
        <span class="empty-state-icon" aria-hidden="true">🔍</span>
        <h3>No results for "${q}"</h3>
        <p>Try a different search term.</p>
      </div>`
    } else {
      box.innerHTML = `<ul data-testid="result-list" style="padding-left:1.25rem;margin:0.5rem 0;">
        ${matches.map((i) => `<li data-testid="result-item">${i}</li>`).join('')}
      </ul>`
    }
  }

  $('#empty-search')?.addEventListener('input', (e) => renderEmptySearch(e.target.value))

  // 3. Error state
  async function fetchWithState(url, containerId) {
    const box = $(containerId)
    box.innerHTML = '<span class="spinner"></span>'
    try {
      const res = await fetch(url)
      const data = await res.json()
      if (!res.ok) throw new Error(data.error?.message ?? `HTTP ${res.status}`)
      box.innerHTML = `<div class="result-visible result-success" data-testid="success-state" style="display:block;">
        ✓ Request succeeded: ${data.message ?? JSON.stringify(data).slice(0, 80)}
      </div>`
    } catch (err) {
      box.innerHTML = `<div class="error-state" data-testid="error-state">
        <span class="error-state-icon" aria-hidden="true">⚠️</span>
        <h3>Request failed</h3>
        <p data-testid="error-message">${err.message}</p>
        <button type="button" class="btn btn-secondary" id="retry-btn" data-testid="retry-btn">Retry</button>
      </div>`
      $('#retry-btn')?.addEventListener('click', () => fetchWithState(url, containerId))
    }
  }

  $('#error-trigger')?.addEventListener('click', () => fetchWithState('/api/errors/500', '#error-container'))
  $('#success-trigger')?.addEventListener('click', () => fetchWithState('/api/users', '#error-container'))

  // 4. Partial failure
  const FAIL_INDICES = new Set()

  function loadPartial() {
    FAIL_INDICES.clear()
    while (FAIL_INDICES.size < 2) FAIL_INDICES.add(Math.floor(Math.random() * METRICS.length))
    const grid = $('#partial-grid')
    grid.setAttribute('data-loading', 'true')
    grid.innerHTML = METRICS.map((m, i) => `
      <div class="partial-card${FAIL_INDICES.has(i) ? ' error' : ''}"
           data-testid="partial-card-${i + 1}"
           data-status="${FAIL_INDICES.has(i) ? 'error' : 'loaded'}">
        <p class="partial-card-title">${m.title}</p>
        <p class="partial-card-value">${FAIL_INDICES.has(i) ? 'Failed to load' : m.value}</p>
      </div>`).join('')
    grid.removeAttribute('data-loading')
  }

  $('#partial-trigger')?.addEventListener('click', loadPartial)
  $('#partial-reset')?.addEventListener('click', () => {
    $('#partial-grid').innerHTML = ''
  })
}
