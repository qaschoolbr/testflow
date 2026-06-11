const $ = (sel) => document.querySelector(sel)

const PRESETS = {
  'find-all-users': {
    label: 'Find all users',
    operation: 'find',
    collection: 'users',
    filter: {},
    options: {},
    document: null,
    update: null,
    pipeline: null,
  },
  'find-admins': {
    label: 'Find admins',
    operation: 'find',
    collection: 'users',
    filter: { role: 'admin' },
    options: {},
    document: null,
    update: null,
    pipeline: null,
  },
  'count-users': {
    label: 'Count users',
    operation: 'countDocuments',
    collection: 'users',
    filter: {},
    options: {},
    document: null,
    update: null,
    pipeline: null,
  },
  'insert-user': {
    label: 'Insert user',
    operation: 'insertOne',
    collection: 'users',
    filter: {},
    document: { id: '99', name: 'New Tester', email: 'new@example.com', role: 'user', active: true },
    update: null,
    pipeline: null,
  },
  'update-user': {
    label: 'Update user',
    operation: 'updateOne',
    collection: 'users',
    filter: { id: '2' },
    update: { $set: { active: false } },
    document: null,
    pipeline: null,
  },
  'delete-user': {
    label: 'Delete user',
    operation: 'deleteOne',
    collection: 'users',
    filter: { id: '99' },
    document: null,
    update: null,
    pipeline: null,
  },
  'aggregate-orders': {
    label: 'Aggregate orders',
    operation: 'aggregate',
    collection: 'orders',
    filter: {},
    pipeline: [
      { $group: { _id: '$productId', totalQty: { $sum: '$quantity' }, revenue: { $sum: '$total' } } },
      { $sort: { revenue: -1 } },
    ],
    document: null,
    update: null,
  },
  'find-products': {
    label: 'Find products',
    operation: 'find',
    collection: 'products',
    filter: { category: 'tool' },
    options: {},
    document: null,
    update: null,
    pipeline: null,
  },
}

document.addEventListener('DOMContentLoaded', () => {
  renderPresets()
  loadMeta()
  bindEvents()
  applyPreset('find-all-users')
})

function renderPresets() {
  const list = $('[data-testid="preset-list"]')
  if (!list) return
  list.innerHTML = Object.entries(PRESETS).map(([id, p]) =>
    `<button type="button" class="mongo-preset-btn" data-preset="${id}" data-testid="preset-${id}">${p.label}</button>`
  ).join('')
  list.querySelectorAll('.mongo-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.preset))
  })
}

function applyPreset(id) {
  const preset = PRESETS[id]
  if (!preset) return
  $('[data-testid="operation-select"]').value = preset.operation
  $('[data-testid="collection-select"]').value = preset.collection
  $('[data-testid="filter-editor"]').value = JSON.stringify(preset.filter ?? {}, null, 2)
  $('[data-testid="document-editor"]').value = preset.document ? JSON.stringify(preset.document, null, 2) : '{}'
  $('[data-testid="update-editor"]').value = preset.update ? JSON.stringify(preset.update, null, 2) : '{}'
  $('[data-testid="pipeline-editor"]').value = preset.pipeline ? JSON.stringify(preset.pipeline, null, 2) : '[]'
  $('[data-testid="options-editor"]').value = JSON.stringify(preset.options ?? {}, null, 2)
  document.querySelectorAll('.mongo-preset-btn').forEach((b) => b.classList.toggle('active', b.dataset.preset === id))
  updateEditorVisibility()
}

function bindEvents() {
  $('[data-testid="run-query-btn"]')?.addEventListener('click', runQuery)
  $('[data-testid="reset-db-btn"]')?.addEventListener('click', resetDb)
  $('[data-testid="operation-select"]')?.addEventListener('change', updateEditorVisibility)
}

function updateEditorVisibility() {
  const op = $('[data-testid="operation-select"]').value
  const show = (field, visible) => {
    const header = $(`[data-testid="${field}-field"]`)
    const editor = $(`[data-testid="${field}-editor"]`)
    if (header) header.hidden = !visible
    if (editor) editor.hidden = !visible
  }
  show('document', ['insertOne', 'insertMany'].includes(op))
  show('update', ['updateOne', 'updateMany'].includes(op))
  show('pipeline', op === 'aggregate')
  show('filter', op !== 'insertMany')
}

function parseJson(text, label) {
  try {
    return JSON.parse(text || '{}')
  } catch {
    throw new Error(`Invalid JSON in ${label}`)
  }
}

async function runQuery() {
  const status = $('[data-testid="query-status"]')
  const output = $('[data-testid="query-result"]')
  status.textContent = 'Running…'
  status.className = 'mongo-status-badge'
  output.className = 'mongo-result-output'
  output.textContent = ''

  try {
    const operation = $('[data-testid="operation-select"]').value
    const collection = $('[data-testid="collection-select"]').value
    const filter = parseJson($('[data-testid="filter-editor"]').value, 'filter')
    const options = parseJson($('[data-testid="options-editor"]').value, 'options')
    const document = parseJson($('[data-testid="document-editor"]').value, 'document')
    const update = parseJson($('[data-testid="update-editor"]').value, 'update')
    const pipeline = parseJson($('[data-testid="pipeline-editor"]').value, 'pipeline')

    const body = { operation, collection, filter, options }
    if (['insertOne'].includes(operation)) body.document = document
    if (operation === 'insertMany') body.documents = Array.isArray(document) ? document : [document]
    if (['updateOne', 'updateMany'].includes(operation)) body.update = update
    if (operation === 'aggregate') body.pipeline = pipeline

    const res = await fetch('/api/mongodb/run', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await res.json()
    if (!res.ok) throw new Error(data.error?.message || 'Query failed')

    status.textContent = `${data.executionMs}ms · count: ${data.count ?? '—'}`
    output.textContent = JSON.stringify(data, null, 2)
    loadMeta()
  } catch (err) {
    status.textContent = 'Error'
    status.className = 'mongo-status-badge error'
    output.className = 'mongo-result-output error'
    output.textContent = err.message
  }
}

async function loadMeta() {
  try {
    const res = await fetch('/api/mongodb/meta')
    const data = await res.json()
    const bar = $('[data-testid="mongo-meta-bar"]')
    if (bar && data.collections) {
      bar.innerHTML = `Database: <code>${data.database}</code> · ` +
        data.collections.map((c) => `<code>${c.name}</code> (${c.count})`).join(' · ')
    }
  } catch { /* ignore */ }
}

async function resetDb() {
  if (!confirm('Reset database to seed data?')) return
  const output = $('[data-testid="query-result"]')
  try {
    const res = await fetch('/api/mongodb/reset', { method: 'POST' })
    const data = await res.json()
    output.className = 'mongo-result-output'
    output.textContent = JSON.stringify(data, null, 2)
    loadMeta()
  } catch (err) {
    output.className = 'mongo-result-output error'
    output.textContent = err.message
  }
}
