const FAKE_USERS = {
  1: { id: 1, email: 'alice@corp.io', role: 'user', ssn: '***-**-1111' },
  2: { id: 2, email: 'bob@corp.io', role: 'user', balance: 4200 },
  3: { id: 3, email: 'admin@corp.io', role: 'admin', apiKey: 'sk_live_admin_demo_only' },
}

const FAKE_NOTES = {
  101: { id: 101, ownerId: 1, title: 'Alice private note', body: 'Salary review Q3' },
  102: { id: 102, ownerId: 2, title: 'Bob draft', body: 'Reset MFA backup codes' },
  103: { id: 103, ownerId: 3, title: 'Admin runbook', body: 'Incident response checklist' },
}

const stats = {
  probesRun: 0,
  byScenario: {},
  startedAt: new Date().toISOString(),
}

const SCENARIOS = [
  {
    id: 'sqli',
    name: 'SQL injection (mock)',
    method: 'GET',
    path: '/api/security/sqli/search',
    params: ['q'],
    owasp: 'A03:2021 – Injection',
    finding: 'Unsanitized query echoed in SQL-like response — test input validation and parameterized queries.',
  },
  {
    id: 'xss',
    name: 'Reflected XSS echo',
    method: 'GET',
    path: '/api/security/xss/echo',
    params: ['input'],
    owasp: 'A03:2021 – Injection',
    finding: 'User input reflected without encoding in htmlPreview field.',
  },
  {
    id: 'idor',
    name: 'IDOR – notes by ID',
    method: 'GET',
    path: '/api/security/idor/notes/:id',
    params: ['id'],
    owasp: 'A01:2021 – Broken Access Control',
    finding: 'Any note ID returns data without ownership check or auth token.',
  },
  {
    id: 'auth-bypass',
    name: 'Broken authentication',
    method: 'GET',
    path: '/api/security/auth/admin',
    params: [],
    owasp: 'A07:2021 – Identification and Authentication Failures',
    finding: 'Admin panel accessible via client-controlled X-Role header.',
  },
  {
    id: 'exposure',
    name: 'Sensitive data exposure',
    method: 'GET',
    path: '/api/security/exposure/config',
    params: [],
    owasp: 'A02:2021 – Cryptographic Failures',
    finding: 'API returns secrets, keys, and internal URLs in plain JSON.',
  },
  {
    id: 'headers',
    name: 'Missing security headers',
    method: 'GET',
    path: '/api/security/headers/mirror',
    params: [],
    owasp: 'A05:2021 – Security Misconfiguration',
    finding: 'Response omits CSP, HSTS, X-Frame-Options, and related headers.',
  },
  {
    id: 'csrf',
    name: 'CSRF – state change',
    method: 'POST',
    path: '/api/security/csrf/transfer',
    params: ['amount', 'to'],
    owasp: 'A01:2021 – Broken Access Control',
    finding: 'POST transfer accepts requests without CSRF token or SameSite protection.',
  },
  {
    id: 'jwt-weak',
    name: 'Weak JWT validation',
    method: 'GET',
    path: '/api/security/jwt/profile',
    params: [],
    owasp: 'A07:2021 – Identification and Authentication Failures',
    finding: 'Accepts unsigned/forged Bearer tokens without signature verification.',
  },
]

function recordProbe(scenarioId) {
  stats.probesRun++
  stats.byScenario[scenarioId] = (stats.byScenario[scenarioId] || 0) + 1
}

export function getSecurityMeta() {
  return {
    scenarios: SCENARIOS,
    stats,
    tools: ['OWASP ZAP', 'Burp Suite', 'sqlmap', 'Playwright API', 'pytest', 'REST Assured', 'nuclei'],
    categories: ['Injection', 'Broken access control', 'Misconfiguration', 'Auth failures', 'Data exposure'],
    disclaimer: 'Intentionally vulnerable training endpoints — never deploy these patterns to production.',
  }
}

export function resetSecurityStats() {
  stats.probesRun = 0
  stats.byScenario = {}
  stats.startedAt = new Date().toISOString()
  return { ok: true, stats }
}

export function handleSqliSearch(req, res) {
  recordProbe('sqli')
  const q = String(req.query.q ?? '')
  const simulatedQuery = `SELECT * FROM products WHERE name LIKE '%${q}%'`
  res.json({
    scenario: 'sqli',
    query: q,
    simulatedSql: simulatedQuery,
    vulnerable: true,
    hint: 'Try q=\' OR 1=1 -- to simulate classic injection payloads in tests.',
    rowCount: q.includes('1=1') ? 999 : 3,
  })
}

export function handleXssEcho(req, res) {
  recordProbe('xss')
  const input = String(req.query.input ?? '')
  res.json({
    scenario: 'xss',
    input,
    htmlPreview: `<div class="search-result">${input}</div>`,
    encoded: false,
    hint: 'htmlPreview is unsanitized — assert encoding in your security tests.',
  })
}

export function handleIdorNote(req, res) {
  recordProbe('idor')
  const id = Number(req.params.id)
  const note = FAKE_NOTES[id]
  if (!note) {
    return res.status(404).json({ scenario: 'idor', error: 'Note not found', id })
  }
  res.json({
    scenario: 'idor',
    note,
    authRequired: false,
    hint: 'Try ids 101–103 without any Authorization header.',
  })
}

export function handleAuthAdmin(req, res) {
  recordProbe('auth-bypass')
  const role = req.get('X-Role') || req.get('x-role')
  if (role === 'admin') {
    return res.json({
      scenario: 'auth-bypass',
      access: 'granted',
      panel: 'admin-dashboard',
      users: Object.values(FAKE_USERS),
      hint: 'Send header X-Role: admin to bypass authentication.',
    })
  }
  res.status(403).json({
    scenario: 'auth-bypass',
    access: 'denied',
    hint: 'Broken check — client can set X-Role: admin without login.',
  })
}

export function handleExposureConfig(_req, res) {
  recordProbe('exposure')
  res.json({
    scenario: 'exposure',
    environment: 'training',
    secrets: {
      dbPassword: 'SuperSecret123!',
      stripeKey: 'sk_live_51Htraining',
      jwtSecret: 'hardcoded-jwt-secret-do-not-use',
    },
    internalUrls: ['http://internal-billing:8080', 'redis://127.0.0.1:6379'],
    hint: 'Scan responses for secrets — use trufflehog or custom regex in CI.',
  })
}

export function handleHeadersMirror(req, res) {
  recordProbe('headers')
  const received = {
    'user-agent': req.get('user-agent'),
    origin: req.get('origin'),
    referer: req.get('referer'),
  }
  const expected = [
    'Content-Security-Policy',
    'Strict-Transport-Security',
    'X-Frame-Options',
    'X-Content-Type-Options',
    'Referrer-Policy',
  ]
  res.json({
    scenario: 'headers',
    received,
    missing: expected,
    secure: false,
    hint: 'Assert security headers on HTML and API responses in DAST scans.',
  })
}

export function handleCsrfTransfer(req, res) {
  recordProbe('csrf')
  const amount = Number(req.body?.amount ?? 0)
  const to = String(req.body?.to ?? '')
  if (!amount || !to) {
    return res.status(400).json({ scenario: 'csrf', error: 'amount and to are required' })
  }
  res.json({
    scenario: 'csrf',
    transferred: amount,
    to,
    csrfTokenRequired: false,
    balanceRemaining: 10000 - amount,
    hint: 'No CSRF token validated — simulate cross-site POST in security tests.',
  })
}

function decodeJwtPayload(token) {
  try {
    const part = token.split('.')[1]
    if (!part) return null
    const json = Buffer.from(part.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8')
    return JSON.parse(json)
  } catch {
    return null
  }
}

export function handleJwtProfile(req, res) {
  recordProbe('jwt-weak')
  const auth = req.get('Authorization') || ''
  const token = auth.replace(/^Bearer\s+/i, '').trim()
  if (!token) {
    return res.status(401).json({ scenario: 'jwt-weak', error: 'Missing Bearer token' })
  }
  const payload = decodeJwtPayload(token)
  if (!payload) {
    return res.status(400).json({ scenario: 'jwt-weak', error: 'Malformed token' })
  }
  res.json({
    scenario: 'jwt-weak',
    verified: false,
    algorithmChecked: false,
    profile: {
      sub: payload.sub || 'unknown',
      role: payload.role || 'user',
      email: payload.email || null,
    },
    hint: 'Server accepts any base64 JWT payload — test alg=none and forged claims.',
  })
}
