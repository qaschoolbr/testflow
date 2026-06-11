const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const PYTEST_CATEGORIES = [
  { id: 'basics', name: 'Basics', icon: '🐍' },
  { id: 'assertions', name: 'Assertions', icon: '✓' },
  { id: 'fixtures', name: 'Fixtures', icon: '🔧' },
  { id: 'auth', name: 'Authentication', icon: '🔐' },
  { id: 'crud', name: 'CRUD', icon: '📦' },
  { id: 'advanced', name: 'Advanced', icon: '⚡' },
]

export const PYTEST_LESSONS = [
  {
    id: 'basic-assert',
    category: 'basics',
    title: 'assert — pure Python checks',
    difficulty: 'beginner',
    summary: 'Start with plain asserts on values — the foundation of every pytest test.',
    tip: 'pytest rewrites assert statements to show rich diffs on failure — no special assertion library needed.',
    code: `def test_discount_applies_above_minimum():
    assert calculate_discount(49.99) == 0
    assert calculate_discount(50.00) == 5.0
    assert calculate_discount(100.00) == 10.0`,
    sandboxHtml: `<div class="py-sandbox-card">
  <h4 data-testid="sandbox-title">Unit test — no HTTP</h4>
  <p class="py-muted">Pure logic assertions run locally. API lessons use <code>client</code> against this sandbox.</p>
  <dl class="py-sandbox-dl">
    <dt>calculate_discount(49.99)</dt><dd>→ 0</dd>
    <dt>calculate_discount(50.00)</dt><dd>→ 5.0</dd>
  </dl>
</div>`,
    unitTest: true,
  },
  {
    id: 'status-code',
    category: 'assertions',
    title: 'assert status_code — HTTP responses',
    difficulty: 'beginner',
    summary: 'Verify REST endpoints return expected status codes with httpx TestClient.',
    tip: 'Always assert status before parsing JSON — avoids KeyError on error payloads.',
    code: `def test_health_returns_200(client):
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/health</code>
  <p class="py-muted">Health check — no auth required.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/health' }],
  },
  {
    id: 'json-keys',
    category: 'assertions',
    title: 'assert JSON structure',
    difficulty: 'beginner',
    summary: 'Validate response body keys and nested fields after a successful request.',
    tip: 'Use `assert "users" in r.json()` before indexing — clearer failure messages.',
    code: `def test_users_list_shape(client):
    r = client.get("/api/users")
    assert r.status_code == 200
    body = r.json()
    assert "users" in body
    assert "total" in body
    assert isinstance(body["users"], list)`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/api/users</code>
  <p class="py-muted">Returns <code>{ users: [...], total: N }</code></p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users' }],
  },
  {
    id: 'get-users',
    category: 'crud',
    title: 'client.get() — list resources',
    difficulty: 'beginner',
    summary: 'Fetch collections with httpx — filter with query params in later lessons.',
    tip: 'Share a session-scoped `client` fixture in conftest.py for connection reuse.',
    code: `def test_list_users(client):
    r = client.get("/api/users")
    assert r.status_code == 200
    users = r.json()["users"]
    assert len(users) >= 1
    assert users[0]["email"]`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/api/users</code>
  <p class="py-muted">Seed data includes demo users with roles.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users' }],
  },
  {
    id: 'query-params',
    category: 'crud',
    title: 'Query params — filter results',
    difficulty: 'intermediate',
    summary: 'Pass query strings to narrow API results — role, active, pagination patterns.',
    tip: 'Use httpx params= dict or encode in the URL — both work with TestClient.',
    code: `def test_filter_users_by_role(client):
    r = client.get("/api/users", params={"role": "admin"})
    assert r.status_code == 200
    users = r.json()["users"]
    assert all(u["role"] == "admin" for u in users)`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/api/users?role=admin</code>
  <p class="py-muted">Filters in-memory user list by role.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users?role=admin' }],
  },
  {
    id: 'post-user',
    category: 'crud',
    title: 'client.post() — create resource',
    difficulty: 'intermediate',
    summary: 'Send JSON bodies with POST — assert 201 and response payload.',
    tip: 'Use unique emails per run (timestamp suffix) to avoid 409 conflicts.',
    code: `def test_create_user(client):
    payload = {
        "name": "Pytest User",
        "email": "pytest-new@test.io",
        "role": "user",
    }
    r = client.post("/api/users", json=payload)
    assert r.status_code == 201
    assert r.json()["user"]["email"] == payload["email"]`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-post">POST</span>
  <code class="py-endpoint">/api/users</code>
  <p class="py-muted">Body: <code>{ name, email, role? }</code> → 201</p>
</div>`,
    apiCalls: [{ method: 'POST', path: '/api/users', json: { name: 'Pytest User', email: 'pytest-lab@test.io', role: 'user' } }],
  },
  {
    id: 'auth-login',
    category: 'auth',
    title: 'POST /api/auth/login',
    difficulty: 'beginner',
    summary: 'Authenticate and capture JWT token from the sandbox demo credentials.',
    tip: 'Demo: demo@automation.io / Demo123! — same as TestFlow Web login.',
    code: `def test_login_returns_token(client):
    r = client.post("/api/auth/login", json={
        "email": "demo@automation.io",
        "password": "Demo123!",
    })
    assert r.status_code == 200
    data = r.json()
    assert "token" in data
    assert data["user"]["email"] == "demo@automation.io"`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-post">POST</span>
  <code class="py-endpoint">/api/auth/login</code>
  <p class="py-muted">Returns <code>{ user, token }</code> on success.</p>
</div>`,
    apiCalls: [{ method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'Demo123!' } }],
  },
  {
    id: 'auth-bearer',
    category: 'auth',
    title: 'Bearer token — protected routes',
    difficulty: 'intermediate',
    summary: 'Chain login + authenticated GET with Authorization header.',
    tip: 'Extract token once in a fixture — reuse across tests for speed.',
    code: `def test_me_requires_bearer(client):
    login = client.post("/api/auth/login", json={
        "email": "demo@automation.io",
        "password": "Demo123!",
    })
    token = login.json()["token"]

    r = client.get("/api/auth/me", headers={
        "Authorization": f"Bearer {token}",
    })
    assert r.status_code == 200
    assert r.json()["user"]["name"] == "Demo User"`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-post">POST</span>
  <code class="py-endpoint">/api/auth/login</code>
  <span class="py-arrow">→</span>
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/api/auth/me</code>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'Demo123!' }, storeToken: true },
      { method: 'GET', path: '/api/auth/me', useToken: true },
    ],
  },
  {
    id: 'fixture-client',
    category: 'fixtures',
    title: 'conftest.py — shared fixtures',
    difficulty: 'intermediate',
    summary: 'Centralize httpx client and auth headers in pytest fixtures.',
    tip: 'Scope fixtures session/function/module — auth_headers often function-scoped for isolation.',
    code: `# conftest.py
@pytest.fixture
def client():
    return httpx.Client(base_url="http://localhost:5050")

@pytest.fixture
def auth_headers(client):
    r = client.post("/api/auth/login", json={
        "email": "demo@automation.io",
        "password": "Demo123!",
    })
    token = r.json()["token"]
    return {"Authorization": f"Bearer {token}"}

# test_users.py
def test_users_with_fixture(client, auth_headers):
    r = client.get("/api/users", headers=auth_headers)
    assert r.status_code == 200`,
    sandboxHtml: `<div class="py-sandbox-card">
  <h4 data-testid="sandbox-title">Fixture pattern</h4>
  <p class="py-muted"><code>client</code> + <code>auth_headers</code> injected by pytest.</p>
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/api/users</code>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'Demo123!' }, storeToken: true },
      { method: 'GET', path: '/api/users', useToken: true },
    ],
  },
  {
    id: 'parametrize',
    category: 'advanced',
    title: '@pytest.mark.parametrize',
    difficulty: 'intermediate',
    summary: 'Run one test function with multiple input rows — DRY for status code matrices.',
    tip: 'Add ids= for readable test names in CI output: @pytest.mark.parametrize("code", [404, 422], ids=["not-found", "validation"])',
    code: `@pytest.mark.parametrize("path,expected", [
    ("/api/errors/404", 404),
    ("/api/errors/422", 422),
    ("/api/errors/500", 500),
])
def test_error_codes(client, path, expected):
    r = client.get(path)
    assert r.status_code == expected
    assert r.json()["error"]["statusCode"] == expected`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-get">GET</span>
  <code class="py-endpoint">/api/errors/{code}</code>
  <p class="py-muted">404 · 422 · 500 — parametrized in one test.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/errors/404' }],
  },
  {
    id: 'error-401',
    category: 'assertions',
    title: 'Negative tests — expect failures',
    difficulty: 'intermediate',
    summary: 'Assert unauthorized and validation errors return correct status codes.',
    tip: 'Negative tests are as important as happy paths — document expected error contracts.',
    code: `def test_login_invalid_password(client):
    r = client.post("/api/auth/login", json={
        "email": "demo@automation.io",
        "password": "wrong-password",
    })
    assert r.status_code == 401
    assert r.json()["error"]["statusCode"] == 401

def test_me_without_token(client):
    r = client.get("/api/auth/me")
    assert r.status_code == 401`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-post">POST</span>
  <code class="py-endpoint">/api/auth/login</code>
  <p class="py-muted">Invalid creds → 401 · Missing Bearer → 401</p>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'wrong-password' } },
      { method: 'GET', path: '/api/auth/me' },
    ],
  },
  {
    id: 'delete-user',
    category: 'crud',
    title: 'client.delete() — remove resource',
    difficulty: 'intermediate',
    summary: 'Create then delete — assert 204 No Content on successful removal.',
    tip: 'Order matters: create in test setup or use a dedicated fixture with yield teardown.',
    code: `def test_delete_user(client):
    created = client.post("/api/users", json={
        "name": "Temp User",
        "email": "temp-delete@test.io",
    })
    user_id = created.json()["user"]["id"]

    r = client.delete(f"/api/users/{user_id}")
    assert r.status_code == 204

    gone = client.get(f"/api/users/{user_id}")
    assert gone.status_code == 404`,
    sandboxHtml: `<div class="py-sandbox-card">
  <span class="py-method-badge py-method-post">POST</span>
  <code class="py-endpoint">/api/users</code>
  <span class="py-arrow">→</span>
  <span class="py-method-badge py-method-delete">DELETE</span>
  <code class="py-endpoint">/api/users/:id</code>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/users', json: { name: 'Temp User', email: 'pytest-delete@test.io' }, storeUserId: true },
      { method: 'DELETE', path: '/api/users/{userId}' },
    ],
  },
  {
    id: 'crud-flow',
    category: 'advanced',
    title: 'Full CRUD mini scenario',
    difficulty: 'advanced',
    summary: 'Create, read, update, and verify — a complete API test flow in one spec.',
    tip: 'Use unique emails and clean up in teardown — or rely on sandbox reset between CI jobs.',
    code: `def test_user_crud_flow(client):
    email = "crud-flow@test.io"

    create = client.post("/api/users", json={
        "name": "CRUD Flow", "email": email, "role": "user",
    })
    assert create.status_code == 201
    uid = create.json()["user"]["id"]

    read = client.get(f"/api/users/{uid}")
    assert read.status_code == 200
    assert read.json()["user"]["name"] == "CRUD Flow"

    update = client.put(f"/api/users/{uid}", json={"name": "CRUD Updated"})
    assert update.status_code == 200
    assert update.json()["user"]["name"] == "CRUD Updated"`,
    sandboxHtml: `<div class="py-sandbox-card">
  <p class="py-flow">POST → GET → PUT</p>
  <code class="py-endpoint">/api/users</code>
      <code class="py-endpoint">/api/users/:id</code>
  <p class="py-muted">End-to-end API lifecycle against sandbox.</p>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/users', json: { name: 'CRUD Flow', email: 'crud-flow-lab@test.io', role: 'user' }, storeUserId: true },
      { method: 'GET', path: '/api/users/{userId}' },
      { method: 'PUT', path: '/api/users/{userId}', json: { name: 'CRUD Updated' } },
    ],
  },
]

const LESSON_MAP = Object.fromEntries(PYTEST_LESSONS.map((l) => [l.id, l]))

export function getPytestMeta() {
  return {
    name: 'TestFlow Pytest',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    categories: PYTEST_CATEGORIES,
    lessons: PYTEST_LESSONS.map(({ id, category, title, difficulty, summary, tip }) => ({
      id, category, title, difficulty, summary, tip,
    })),
    lessonCount: PYTEST_LESSONS.length,
    commands: [
      'assert', 'client.get', 'client.post', 'client.put', 'client.delete',
      '@pytest.fixture', '@pytest.mark.parametrize',
      'httpx.Client', 'conftest.py', 'auth_headers',
    ],
    lab: `${SANDBOX_BASE}/pytest/lab.html`,
    docs: 'https://docs.pytest.org/en/stable/',
  }
}

export function listPytestLessons() {
  return PYTEST_LESSONS.map(({ id, category, title, difficulty, summary, tip, code, sandboxHtml, unitTest, apiCalls }) => ({
    id, category, title, difficulty, summary, tip, code, sandboxHtml,
    unitTest: Boolean(unitTest),
    apiCalls: apiCalls || null,
  }))
}

export function getPytestLesson(id) {
  const lesson = LESSON_MAP[id]
  if (!lesson) return null
  const { apiCalls, unitTest, ...rest } = lesson
  return {
    ...rest,
    unitTest: Boolean(unitTest),
    apiCalls: apiCalls || null,
    baseUrl: SANDBOX_BASE,
  }
}
