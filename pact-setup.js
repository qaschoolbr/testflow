const pacts = new Map()
const verificationLog = []

export const PROVIDERS = {
  'sandbox-api': {
    name: 'sandbox-api',
    description: 'Main REST API (users, auth, products)',
    basePath: '',
    version: '1.0.0',
  },
}

export const SEED_PACTS = [
  {
    consumer: 'testflow-web',
    provider: 'sandbox-api',
    interactions: [
      {
        description: 'list users',
        request: { method: 'GET', path: '/api/users' },
        response: {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
          body: { users: [{ id: 'string', name: 'string', email: 'string', role: 'string', active: 'boolean' }], total: 'number' },
        },
      },
      {
        description: 'login with valid credentials',
        request: {
          method: 'POST',
          path: '/api/auth/login',
          headers: { 'Content-Type': 'application/json' },
          body: { email: 'demo@automation.io', password: 'Demo123!' },
        },
        response: {
          status: 200,
          body: { user: { id: 'string', email: 'string', name: 'string' }, token: 'string' },
        },
      },
      {
        description: 'list products',
        request: { method: 'GET', path: '/api/products' },
        response: {
          status: 200,
          body: { products: [{ id: 'string', name: 'string', price: 'number', category: 'string' }] },
        },
      },
    ],
  },
  {
    consumer: 'mobile-app',
    provider: 'sandbox-api',
    interactions: [
      {
        description: 'health check',
        request: { method: 'GET', path: '/health' },
        response: { status: 200, body: { status: 'ok', timestamp: 'string' } },
      },
    ],
  },
]

function pactKey(consumer, provider) {
  return `${consumer}::${provider}`
}

function seedPacts() {
  pacts.clear()
  verificationLog.length = 0
  for (const pact of SEED_PACTS) {
    pacts.set(pactKey(pact.consumer, pact.provider), {
      ...pact,
      publishedAt: new Date().toISOString(),
    })
  }
}

export function initPact() {
  seedPacts()
}

export function resetPact() {
  seedPacts()
  return { message: 'Pacts reset to seed contracts', count: pacts.size }
}

export function getPactMeta() {
  return {
    type: 'in-memory-pact-broker',
    note: 'Consumer-driven contract testing — publish, verify, detect breaking changes',
    providers: Object.values(PROVIDERS),
    consumers: [...new Set([...pacts.values()].map((p) => p.consumer))],
    pactCount: pacts.size,
    tools: ['Pact', 'OpenAPI diff', 'Playwright API', 'pytest', 'REST Assured'],
    verifyEndpoint: 'POST /api/contracts/verify',
    publishEndpoint: 'POST /api/contracts/publish',
  }
}

export function listPacts() {
  return [...pacts.values()].map(({ consumer, provider, interactions, publishedAt }) => ({
    consumer,
    provider,
    interactionCount: interactions.length,
    publishedAt,
  }))
}

export function getPact(consumer, provider) {
  const pact = pacts.get(pactKey(consumer, provider))
  if (!pact) throw new Error(`No pact for ${consumer} → ${provider}`)
  return pact
}

export function publishPact({ consumer, provider, interactions }) {
  if (!consumer || !provider) throw new Error('consumer and provider are required')
  if (!Array.isArray(interactions) || !interactions.length) {
    throw new Error('interactions array is required')
  }
  const entry = {
    consumer,
    provider,
    interactions,
    publishedAt: new Date().toISOString(),
  }
  pacts.set(pactKey(consumer, provider), entry)
  return entry
}

function typeOf(value) {
  if (value === null) return 'null'
  if (Array.isArray(value)) return 'array'
  return typeof value
}

function matchShape(expected, actual, path = '$') {
  const mismatches = []
  const expType = typeOf(expected)
  const actType = typeOf(actual)

  if (expType === 'string' && ['string', 'number', 'boolean'].includes(expected)) {
    if (actType !== expected) mismatches.push(`${path}: expected type ${expected}, got ${actType}`)
    return mismatches
  }

  if (expType !== actType) {
    mismatches.push(`${path}: expected type ${expType}, got ${actType}`)
    return mismatches
  }

  if (expType === 'array') {
    if (!expected.length) return mismatches
    if (!actual.length) mismatches.push(`${path}: expected non-empty array`)
    else mismatches.push(...matchShape(expected[0], actual[0], `${path}[0]`))
    return mismatches
  }

  if (expType === 'object') {
    for (const key of Object.keys(expected)) {
      if (!(key in actual)) mismatches.push(`${path}.${key}: missing field`)
      else mismatches.push(...matchShape(expected[key], actual[key], `${path}.${key}`))
    }
  }
  return mismatches
}

async function executeRequest(baseUrl, interaction) {
  const url = `${baseUrl}${interaction.request.path}`
  const opts = {
    method: interaction.request.method,
    headers: { ...(interaction.request.headers ?? {}) },
  }
  if (interaction.request.body && ['POST', 'PUT', 'PATCH'].includes(interaction.request.method)) {
    opts.body = JSON.stringify(interaction.request.body)
    opts.headers['Content-Type'] = opts.headers['Content-Type'] ?? 'application/json'
  }
  const res = await fetch(url, opts)
  let body = null
  const text = await res.text()
  try { body = text ? JSON.parse(text) : null } catch { body = text }
  return { status: res.status, headers: Object.fromEntries(res.headers.entries()), body }
}

export async function verifyPact({ consumer, provider, baseUrl = 'http://localhost:5050' }) {
  const pact = getPact(consumer, provider)
  const results = []

  for (const interaction of pact.interactions) {
    const actual = await executeRequest(baseUrl, interaction)
    const mismatches = []
    if (actual.status !== interaction.response.status) {
      mismatches.push(`status: expected ${interaction.response.status}, got ${actual.status}`)
    }
    if (interaction.response.body) {
      mismatches.push(...matchShape(interaction.response.body, actual.body))
    }
    results.push({
      description: interaction.description,
      passed: mismatches.length === 0,
      mismatches,
      expected: interaction.response,
      actual: { status: actual.status, body: actual.body },
    })
  }

  const summary = {
    consumer,
    provider,
    verifiedAt: new Date().toISOString(),
    total: results.length,
    passed: results.filter((r) => r.passed).length,
    failed: results.filter((r) => !r.passed).length,
    success: results.every((r) => r.passed),
    results,
  }
  verificationLog.unshift(summary)
  if (verificationLog.length > 20) verificationLog.pop()
  return summary
}

export function getVerificationLog() {
  return verificationLog
}

export function getUsersV1() {
  return {
    users: [
      { id: '1', name: 'Alice QA', email: 'alice@example.com' },
      { id: '2', name: 'Bob Tester', email: 'bob@example.com' },
    ],
    count: 2,
  }
}

export function getUsersV2() {
  return {
    data: [
      { userId: '1', fullName: 'Alice QA', emailAddress: 'alice@example.com', roles: ['admin'] },
      { userId: '2', fullName: 'Bob Tester', emailAddress: 'bob@example.com', roles: ['user'] },
    ],
    meta: { total: 2, page: 1 },
  }
}

export function compareUserSchemas() {
  return {
    breakingChanges: [
      { field: 'users', change: 'removed', replacedBy: 'data' },
      { field: 'total', change: 'removed', replacedBy: 'meta.total' },
      { field: 'users[].id', change: 'renamed', replacedBy: 'data[].userId' },
      { field: 'users[].name', change: 'renamed', replacedBy: 'data[].fullName' },
      { field: 'users[].email', change: 'renamed', replacedBy: 'data[].emailAddress' },
      { field: 'users[].role', change: 'removed', replacedBy: 'data[].roles[]' },
    ],
    note: 'v2 is a breaking change — consumer contracts expecting v1 will fail verification',
  }
}
