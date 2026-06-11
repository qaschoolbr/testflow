const SANDBOX_BASE = process.env.SANDBOX_BASE_URL || 'http://localhost:5050'

export const API_LAB_ENVIRONMENTS = [
  {
    id: 'local',
    name: 'Local sandbox',
    variables: {
      baseUrl: '',
      email: 'demo@automation.io',
      password: 'Demo123!',
      token: '',
      userId: '1',
    },
  },
]

export const API_LAB_COLLECTIONS = [
  {
    id: 'getting-started',
    name: 'Getting started',
    requests: [
      {
        id: 'health',
        name: 'Health check',
        method: 'GET',
        path: '/health',
        description: 'Smoke test — server is up.',
      },
      {
        id: 'meta',
        name: 'API metadata',
        method: 'GET',
        path: '/api/meta',
        description: 'Full route catalog and documentation links.',
      },
    ],
  },
  {
    id: 'auth',
    name: 'Auth',
    requests: [
      {
        id: 'login',
        name: 'Login',
        method: 'POST',
        path: '/api/auth/login',
        description: 'Obtain JWT token with demo credentials.',
        headers: { 'Content-Type': 'application/json' },
        body: {
          email: '{{email}}',
          password: '{{password}}',
        },
        capture: { token: 'token' },
      },
      {
        id: 'me',
        name: 'Current user',
        method: 'GET',
        path: '/api/auth/me',
        description: 'Bearer-protected profile — run Login first.',
        headers: { Authorization: 'Bearer {{token}}' },
      },
    ],
  },
  {
    id: 'users',
    name: 'Users CRUD',
    requests: [
      {
        id: 'list-users',
        name: 'List users',
        method: 'GET',
        path: '/api/users',
        description: 'Optional query: role, active=true|false.',
        query: { role: 'user', active: 'true' },
      },
      {
        id: 'get-user',
        name: 'Get user by ID',
        method: 'GET',
        path: '/api/users/{{userId}}',
        description: 'Fetch a single user — set userId from List or Create.',
      },
      {
        id: 'create-user',
        name: 'Create user',
        method: 'POST',
        path: '/api/users',
        headers: { 'Content-Type': 'application/json' },
        body: {
          name: 'Lab User',
          email: 'lab.user@automation.io',
          role: 'user',
        },
        capture: { userId: 'user.id' },
      },
      {
        id: 'update-user',
        name: 'Update user',
        method: 'PUT',
        path: '/api/users/{{userId}}',
        headers: { 'Content-Type': 'application/json' },
        body: { name: 'Lab User Updated', active: true },
      },
      {
        id: 'delete-user',
        name: 'Delete user',
        method: 'DELETE',
        path: '/api/users/{{userId}}',
        description: 'Returns 204 No Content on success.',
      },
    ],
  },
  {
    id: 'catalog',
    name: 'Catalog & orders',
    requests: [
      {
        id: 'products',
        name: 'List products',
        method: 'GET',
        path: '/api/products',
      },
      {
        id: 'create-order',
        name: 'Create order',
        method: 'POST',
        path: '/api/orders',
        headers: { 'Content-Type': 'application/json' },
        body: { productId: 'p1', quantity: 2 },
      },
    ],
  },
  {
    id: 'training',
    name: 'Training scenarios',
    requests: [
      {
        id: 'slow',
        name: 'Slow response (2s)',
        method: 'GET',
        path: '/api/slow',
        description: 'Fixed delay — practice timeouts and waits.',
      },
      {
        id: 'flaky',
        name: 'Flaky endpoint',
        method: 'GET',
        path: '/api/flaky',
        query: { failRate: '0.5' },
        description: 'Random 500 — practice retries.',
      },
      {
        id: 'error-404',
        name: 'Simulated 404',
        method: 'GET',
        path: '/api/errors/404',
      },
      {
        id: 'error-422',
        name: 'Simulated 422',
        method: 'GET',
        path: '/api/errors/422',
      },
    ],
  },
]

const REQUEST_MAP = Object.fromEntries(
  API_LAB_COLLECTIONS.flatMap((col) => col.requests.map((req) => [`${col.id}/${req.id}`, { ...req, collectionId: col.id }])),
)

export function getApiLabMeta() {
  const requestCount = API_LAB_COLLECTIONS.reduce((n, col) => n + col.requests.length, 0)
  return {
    name: 'TestFlow API Lab',
    version: '1.0.0',
    baseUrl: SANDBOX_BASE,
    lab: `${SANDBOX_BASE}/api/lab.html`,
    swagger: `${SANDBOX_BASE}/api/docs.html`,
    openapi: `${SANDBOX_BASE}/api/openapi.yaml`,
    environments: API_LAB_ENVIRONMENTS.map(({ id, name, variables }) => ({ id, name, variables })),
    collections: API_LAB_COLLECTIONS.map(({ id, name, requests }) => ({
      id,
      name,
      requestCount: requests.length,
      requests: requests.map(({ id: reqId, name: reqName, method, description }) => ({
        id: reqId,
        name: reqName,
        method,
        description: description || null,
      })),
    })),
    collectionCount: API_LAB_COLLECTIONS.length,
    requestCount,
    demoCredentials: { email: 'demo@automation.io', password: 'Demo123!' },
    features: ['collections', 'environments', 'variables', 'capture', 'history', 'run-collection'],
  }
}

export function listApiLabCollections() {
  return API_LAB_COLLECTIONS
}

export function getApiLabRequest(collectionId, requestId) {
  return REQUEST_MAP[`${collectionId}/${requestId}`] || null
}
