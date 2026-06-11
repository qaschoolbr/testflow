const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const RESTASSURED_CATEGORIES = [
  { id: 'basics', name: 'Basics', icon: '☕' },
  { id: 'assertions', name: 'Assertions', icon: '✓' },
  { id: 'auth', name: 'Authentication', icon: '🔐' },
  { id: 'crud', name: 'CRUD', icon: '📦' },
  { id: 'extraction', name: 'Extraction', icon: '📤' },
  { id: 'advanced', name: 'Advanced', icon: '⚡' },
]

export const RESTASSURED_LESSONS = [
  {
    id: 'given-when-then',
    category: 'basics',
    title: 'Given / When / Then — BDD syntax',
    difficulty: 'beginner',
    summary: 'REST Assured uses a readable BDD flow — setup request, execute, assert response.',
    tip: 'Static imports: given, when, then, equalTo, hasSize — keeps specs concise.',
    code: `@Test
void healthCheck() {
    given()
        .baseUri("http://localhost:5050")
    .when()
        .get("/health")
    .then()
        .statusCode(200)
        .body("status", equalTo("ok"));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <h4 data-testid="sandbox-title">BDD flow</h4>
  <p class="ra-muted"><code>given()</code> → setup · <code>when()</code> → call · <code>then()</code> → assert</p>
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/health</code>
</div>`,
    apiCalls: [{ method: 'GET', path: '/health' }],
  },
  {
    id: 'status-code',
    category: 'assertions',
    title: '.statusCode() — HTTP status',
    difficulty: 'beginner',
    summary: 'Assert the response status code — always verify before JSON path assertions.',
    tip: 'Chain .statusCode() first in then() — fails fast on unexpected HTTP codes.',
    code: `@Test
void usersReturns200() {
    given()
    .when()
        .get("/api/users")
    .then()
        .statusCode(200);
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/api/users</code>
  <p class="ra-muted">Expect <code>200 OK</code></p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users' }],
  },
  {
    id: 'json-body',
    category: 'assertions',
    title: '.body() — JSON path assertions',
    difficulty: 'beginner',
    summary: 'Validate JSON fields with Hamcrest matchers — equalTo, hasSize, notNullValue.',
    tip: 'Use JsonPath syntax: "users[0].email" or "total" for nested fields.',
    code: `@Test
void usersListShape() {
    given()
    .when()
        .get("/api/users")
    .then()
        .statusCode(200)
        .body("users", not(empty()))
        .body("total", greaterThanOrEqualTo(1));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/api/users</code>
  <p class="ra-muted">Assert <code>users</code> array and <code>total</code> field.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users' }],
  },
  {
    id: 'get-users',
    category: 'crud',
    title: '.get() — list resources',
    difficulty: 'beginner',
    summary: 'Fetch collections with a simple GET — base URI from RestAssured.baseURI config.',
    tip: 'Set baseURI once in @BeforeAll — specs use relative paths like "/api/users".',
    code: `@Test
void listUsers() {
    given()
    .when()
        .get("/api/users")
    .then()
        .statusCode(200)
        .body("users.size()", greaterThan(0));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/api/users</code>
  <p class="ra-muted">Seed data includes demo users with roles.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users' }],
  },
  {
    id: 'query-param',
    category: 'crud',
    title: '.queryParam() — filter results',
    difficulty: 'intermediate',
    summary: 'Add query parameters to narrow API results — role, active, pagination.',
    tip: 'Prefer .queryParam("role", "admin") over string concatenation in the URL.',
    code: `@Test
void filterUsersByRole() {
    given()
        .queryParam("role", "admin")
    .when()
        .get("/api/users")
    .then()
        .statusCode(200)
        .body("users.role", everyItem(equalTo("admin")));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/api/users?role=admin</code>
  <p class="ra-muted">Filters in-memory user list by role.</p>
</div>`,
    apiCalls: [{ method: 'GET', path: '/api/users?role=admin' }],
  },
  {
    id: 'post-user',
    category: 'crud',
    title: '.post() — create resource',
    difficulty: 'intermediate',
    summary: 'Send JSON bodies with contentType(JSON) and body() — assert 201 Created.',
    tip: 'Use unique emails per run to avoid 409 conflicts — timestamp suffix works well.',
    code: `@Test
void createUser() {
    String payload = """
        {"name": "RA User", "email": "ra-new@test.io", "role": "user"}
        """;

    given()
        .contentType(JSON)
        .body(payload)
    .when()
        .post("/api/users")
    .then()
        .statusCode(201)
        .body("user.email", equalTo("ra-new@test.io"));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/users</code>
  <p class="ra-muted">Body: <code>{ name, email, role? }</code> → 201</p>
</div>`,
    apiCalls: [{ method: 'POST', path: '/api/users', json: { name: 'RA User', email: 'ra-lab@test.io', role: 'user' } }],
  },
  {
    id: 'auth-login',
    category: 'auth',
    title: 'POST /api/auth/login',
    difficulty: 'beginner',
    summary: 'Authenticate and validate token in response — sandbox demo credentials.',
    tip: 'Demo: demo@automation.io / Demo123! — same as TestFlow Web login.',
    code: `@Test
void loginReturnsToken() {
    given()
        .contentType(JSON)
        .body("""
            {"email": "demo@automation.io", "password": "Demo123!"}
            """)
    .when()
        .post("/api/auth/login")
    .then()
        .statusCode(200)
        .body("token", notNullValue())
        .body("user.email", equalTo("demo@automation.io"));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/auth/login</code>
  <p class="ra-muted">Returns <code>{ user, token }</code> on success.</p>
</div>`,
    apiCalls: [{ method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'Demo123!' } }],
  },
  {
    id: 'auth-bearer',
    category: 'auth',
    title: '.header() — Bearer token',
    difficulty: 'intermediate',
    summary: 'Chain login + authenticated GET with Authorization header.',
    tip: 'Extract token once in @BeforeEach or a helper — reuse across tests.',
    code: `@Test
void meRequiresBearer() {
    String token =
        given()
            .contentType(JSON)
            .body("""
                {"email": "demo@automation.io", "password": "Demo123!"}
                """)
        .when()
            .post("/api/auth/login")
        .then()
            .statusCode(200)
            .extract().path("token");

    given()
        .header("Authorization", "Bearer " + token)
    .when()
        .get("/api/auth/me")
    .then()
        .statusCode(200)
        .body("user.name", equalTo("Demo User"));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/auth/login</code>
  <span class="ra-arrow">→</span>
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/api/auth/me</code>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'Demo123!' }, storeToken: true },
      { method: 'GET', path: '/api/auth/me', useToken: true },
    ],
  },
  {
    id: 'extract-path',
    category: 'extraction',
    title: '.extract().path() — reuse values',
    difficulty: 'intermediate',
    summary: 'Pull fields from responses for chained requests — IDs, tokens, correlation IDs.',
    tip: 'extract().path("user.id") returns typed values — cast or use jsonPath().getString().',
    code: `@Test
void extractUserId() {
    String userId =
        given()
            .contentType(JSON)
            .body("""
                {"name": "Extract Test", "email": "ra-extract@test.io"}
                """)
        .when()
            .post("/api/users")
        .then()
            .statusCode(201)
            .extract().path("user.id");

    given()
    .when()
        .get("/api/users/" + userId)
    .then()
        .statusCode(200)
        .body("user.name", equalTo("Extract Test"));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/users</code>
  <span class="ra-arrow">→ extract id →</span>
  <span class="ra-method-badge ra-method-get">GET</span>
  <code class="ra-endpoint">/api/users/:id</code>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/users', json: { name: 'Extract Test', email: 'ra-extract-lab@test.io' }, storeUserId: true },
      { method: 'GET', path: '/api/users/{userId}' },
    ],
  },
  {
    id: 'error-codes',
    category: 'assertions',
    title: 'Negative tests — error endpoints',
    difficulty: 'intermediate',
    summary: 'Assert unauthorized and validation errors return correct status codes.',
    tip: 'Document expected error contracts — status + error.statusCode in body.',
    code: `@Test
void loginInvalidPassword() {
    given()
        .contentType(JSON)
        .body("""
            {"email": "demo@automation.io", "password": "wrong"}
            """)
    .when()
        .post("/api/auth/login")
    .then()
        .statusCode(401)
        .body("error.statusCode", equalTo(401));
}

@Test
void meWithoutToken() {
    given()
    .when()
        .get("/api/auth/me")
    .then()
        .statusCode(401);
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/auth/login</code>
  <p class="ra-muted">Invalid creds → 401 · Missing Bearer → 401</p>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'wrong' } },
      { method: 'GET', path: '/api/auth/me' },
    ],
  },
  {
    id: 'content-type',
    category: 'extraction',
    title: '.contentType(JSON) — request bodies',
    difficulty: 'beginner',
    summary: 'Set Content-Type for POST/PUT — pair with body() for JSON payloads.',
    tip: 'Import static io.restassured.http.ContentType.JSON — avoids string typos.',
    code: `@Test
void postWithJsonContentType() {
    given()
        .contentType(JSON)
        .body(Map.of(
            "email", "demo@automation.io",
            "password", "Demo123!"
        ))
    .when()
        .post("/api/auth/login")
    .then()
        .statusCode(200)
        .contentType(JSON);
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/auth/login</code>
  <p class="ra-muted">Content-Type: application/json</p>
</div>`,
    apiCalls: [{ method: 'POST', path: '/api/auth/login', json: { email: 'demo@automation.io', password: 'Demo123!' } }],
  },
  {
    id: 'delete-user',
    category: 'crud',
    title: '.delete() — remove resource',
    difficulty: 'intermediate',
    summary: 'Create then delete — assert 204 No Content on successful removal.',
    tip: 'Use @AfterEach cleanup or dedicated test data — avoid deleting shared seed users.',
    code: `@Test
void deleteUser() {
    String userId =
        given()
            .contentType(JSON)
            .body("""
                {"name": "Temp RA", "email": "ra-delete@test.io"}
                """)
        .when()
            .post("/api/users")
        .then()
            .statusCode(201)
            .extract().path("user.id");

    given()
    .when()
        .delete("/api/users/" + userId)
    .then()
        .statusCode(204);

    given()
    .when()
        .get("/api/users/" + userId)
    .then()
        .statusCode(404);
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <span class="ra-method-badge ra-method-post">POST</span>
  <code class="ra-endpoint">/api/users</code>
  <span class="ra-arrow">→</span>
  <span class="ra-method-badge ra-method-delete">DELETE</span>
  <code class="ra-endpoint">/api/users/:id</code>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/users', json: { name: 'Temp RA', email: 'ra-delete-lab@test.io' }, storeUserId: true },
      { method: 'DELETE', path: '/api/users/{userId}' },
    ],
  },
  {
    id: 'crud-flow',
    category: 'advanced',
    title: 'Full CRUD mini scenario',
    difficulty: 'advanced',
    summary: 'Create, read, update in one spec — complete API lifecycle against the sandbox.',
    tip: 'Unique emails per run — reset sandbox between CI jobs if tests mutate shared data.',
    code: `@Test
void userCrudFlow() {
    String userId =
        given()
            .contentType(JSON)
            .body("""
                {"name": "CRUD RA", "email": "ra-crud@test.io", "role": "user"}
                """)
        .when()
            .post("/api/users")
        .then()
            .statusCode(201)
            .extract().path("user.id");

    given()
    .when()
        .get("/api/users/" + userId)
    .then()
        .statusCode(200)
        .body("user.name", equalTo("CRUD RA"));

    given()
        .contentType(JSON)
        .body("""
            {"name": "CRUD Updated"}
            """)
    .when()
        .put("/api/users/" + userId)
    .then()
        .statusCode(200)
        .body("user.name", equalTo("CRUD Updated"));
}`,
    sandboxHtml: `<div class="ra-sandbox-card">
  <p class="ra-flow">POST → GET → PUT</p>
  <code class="ra-endpoint">/api/users</code>
  <code class="ra-endpoint">/api/users/:id</code>
  <p class="ra-muted">End-to-end API lifecycle against sandbox.</p>
</div>`,
    apiCalls: [
      { method: 'POST', path: '/api/users', json: { name: 'CRUD RA', email: 'ra-crud-lab@test.io', role: 'user' }, storeUserId: true },
      { method: 'GET', path: '/api/users/{userId}' },
      { method: 'PUT', path: '/api/users/{userId}', json: { name: 'CRUD Updated' } },
    ],
  },
]

const LESSON_MAP = Object.fromEntries(RESTASSURED_LESSONS.map((l) => [l.id, l]))

export function getRestAssuredMeta() {
  return {
    name: 'TestFlow REST Assured',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    categories: RESTASSURED_CATEGORIES,
    lessons: RESTASSURED_LESSONS.map(({ id, category, title, difficulty, summary, tip }) => ({
      id, category, title, difficulty, summary, tip,
    })),
    lessonCount: RESTASSURED_LESSONS.length,
    commands: [
      'given()', 'when()', 'then()', '.get()', '.post()', '.put()', '.delete()',
      '.statusCode()', '.body()', '.header()', '.queryParam()', '.contentType()',
      '.extract().path()', 'equalTo', 'hasSize', 'notNullValue',
    ],
    lab: `${SANDBOX_BASE}/restassured/lab.html`,
    docs: 'https://rest-assured.io/',
  }
}

export function listRestAssuredLessons() {
  return RESTASSURED_LESSONS.map(({ id, category, title, difficulty, summary, tip, code, sandboxHtml, apiCalls }) => ({
    id, category, title, difficulty, summary, tip, code, sandboxHtml,
    apiCalls: apiCalls || null,
  }))
}

export function getRestAssuredLesson(id) {
  const lesson = LESSON_MAP[id]
  if (!lesson) return null
  const { apiCalls, ...rest } = lesson
  return {
    ...rest,
    apiCalls: apiCalls || null,
    baseUrl: SANDBOX_BASE,
  }
}
