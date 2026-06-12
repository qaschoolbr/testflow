import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'
import multer from 'multer'
import { createServer } from 'http'
import { PUBLIC_DIR } from './paths.js'
import { I18N_MESSAGES, I18N_RTL, resolveI18nLocale } from './data/i18n-data.js'
import { createGraphQL } from './data/graphql-schema.js'
import { createHandler } from 'graphql-http/lib/use/express'
import {
  initMongoDB, runMongoOperation, getCollectionStats, getMongoMeta, resetMongoDB,
} from './modules/mongodb-setup.js'
import {
  getOAuthMeta, handleAuthorize, handleToken, handleIntrospect,
  handleUserinfo, handleProtected, resetOAuthState,
} from './modules/oauth-setup.js'
import { initRedis, runRedisCommand, getRedisMeta, getRedisKeyStats, resetRedis } from './modules/redis-setup.js'
import {
  getPerfMeta, resetPerfStats, recordRequest,
  handleDelay, handlePayload, handleChunked, handleSpike, handleConcurrent, handlePaged,
} from './modules/perf-setup.js'
import {
  initKafka, getKafkaMeta, produceMessage, consumeMessages, resetKafka,
} from './modules/kafka-setup.js'
import {
  initFiles, getFilesMeta, listFiles, getFileMeta, getFilePath,
  saveUploadedFile, deleteFile, resetFiles, MAX_FILE_SIZE,
} from './modules/files-setup.js'
import { attachWebSocketServer, getWsMeta, wsBroadcast, resetWsStats } from './modules/ws-setup.js'
import { initDocker, runDockerCommand, getDockerMeta, getDockerStats, resetDocker } from './modules/docker-setup.js'
import {
  initPact, getPactMeta, listPacts, getPact, publishPact, verifyPact,
  resetPact, getVerificationLog, getUsersV1, getUsersV2, compareUserSchemas,
} from './modules/pact-setup.js'
import {
  initMfa, getMfaMeta, getTestCode, enrollUser, verifyMfaCode,
  loginStepOne, loginStepTwo, resetMfa,
} from './modules/mfa-setup.js'
import { getStabilityMeta } from './modules/stability-setup.js'
import { getCicdMeta, listCicdTemplates, getCicdTemplate } from './modules/cicd-setup.js'
import { getBddMeta, listBddFeatures, getBddFeature } from './modules/bdd-setup.js'
import { getCypressMeta, listCypressLessons, getCypressLesson } from './modules/cypress-setup.js'
import { getPlaywrightMeta, listPlaywrightLessons, getPlaywrightLesson } from './modules/playwright-setup.js'
import { getPytestMeta, listPytestLessons, getPytestLesson } from './modules/pytest-setup.js'
import { getRestAssuredMeta, listRestAssuredLessons, getRestAssuredLesson } from './modules/restassured-setup.js'
import { getApiLabMeta, listApiLabCollections, getApiLabRequest } from './modules/api-lab-setup.js'
import {
  getSecurityMeta,
  resetSecurityStats,
  handleSqliSearch,
  handleXssEcho,
  handleIdorNote,
  handleAuthAdmin,
  handleExposureConfig,
  handleHeadersMirror,
  handleCsrfTransfer,
  handleJwtProfile,
} from './modules/security-setup.js'
import {
  getShopMeta,
  listShopProducts,
  getShopProduct,
  resolveCartId,
  getCartSummary,
  addCartItem,
  updateCartItem,
  removeCartItem,
  clearCart,
  applyPromo,
  checkout,
  getShopOrder,
  resetShopState,
} from './modules/shop-setup.js'

const app = express()
const PORT = process.env.PORT || 5050
const HOST = process.env.HOST || '0.0.0.0'

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE },
})

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const PORTAL_REDIRECTS = ['api', 'mobile', 'a11y', 'i18n', 'graphql', 'mongodb', 'visual', 'oauth', 'redis', 'perf', 'kafka', 'files', 'ws', 'widgets', 'docker', 'contracts', 'mfa', 'stability', 'cicd', 'bdd', 'cypress', 'playwright', 'pytest', 'restassured', 'pyramid', 'roadmap', 'interviews', 'shop', 'security']
for (const slug of PORTAL_REDIRECTS) {
  app.get(`/${slug}`, (req, res, next) => {
    if (req.path !== `/${slug}`) return next()
    res.redirect(301, `/${slug}/`)
  })
}

app.get('/cypress/pyramid.html', (_req, res) => res.redirect(301, '/pyramid/'))

const THEME_HEAD_SNIPPET = `  <script src="/js/theme.js"></script>
  <link rel="stylesheet" href="/css/theme.css" />`

function injectThemeIntoHtml(html) {
  if (html.includes('/js/theme.js')) return html
  return html.replace(/<head([^>]*)>/i, `<head$1>\n${THEME_HEAD_SNIPPET}`)
}

function resolvePublicHtmlPath(urlPath) {
  let rel = urlPath.split('?')[0]
  if (rel === '/') rel = 'index.html'
  else if (rel.endsWith('/')) rel = `${rel.slice(1)}index.html`
  else if (!rel.endsWith('.html')) return null
  else rel = rel.replace(/^\//, '')

  const filePath = path.normalize(path.join(PUBLIC_DIR, rel))
  if (!filePath.startsWith(PUBLIC_DIR)) return null
  return filePath
}

app.use((req, res, next) => {
  const filePath = resolvePublicHtmlPath(req.path)
  if (!filePath || !fs.existsSync(filePath)) return next()
  try {
    const html = injectThemeIntoHtml(fs.readFileSync(filePath, 'utf8'))
    res.type('html').send(html)
  } catch {
    next()
  }
})

app.use(express.static(PUBLIC_DIR))

// ─── In-memory store (resets on restart) ───────────────────────────────────
const users = [
  { id: '1', name: 'Alice QA', email: 'alice@example.com', role: 'admin', active: true },
  { id: '2', name: 'Bob Tester', email: 'bob@example.com', role: 'user', active: true },
  { id: '3', name: 'Carol SDET', email: 'carol@example.com', role: 'user', active: false },
]

const credentials = { email: 'demo@automation.io', password: 'Demo123!' }

// ─── Health ────────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.get('/api/meta', (_req, res) => {
  res.json({
    name: 'TestFlow Sandbox API',
    version: '1.0.0',
    documentation: 'http://localhost:5050/api/',
    openapi: 'http://localhost:5050/api/openapi.yaml',
    swagger: 'http://localhost:5050/api/docs.html',
    endpoints: [
      'GET  /health', 'GET  /api/meta',
      'POST /api/auth/login', 'GET  /api/auth/me',
      'GET  /api/users', 'GET  /api/users/:id', 'POST /api/users',
      'PUT  /api/users/:id', 'DELETE /api/users/:id',
      'GET  /api/products', 'POST /api/orders', 'GET  /api/slow',
      'GET  /api/shop/meta', 'GET  /api/shop/products', 'GET  /api/shop/cart',
      'POST /api/shop/cart/items', 'POST /api/shop/checkout', 'GET  /api/shop/orders/:id',
      'GET  /api/i18n/messages', 'POST /graphql/api',
      'GET  /api/mongodb/meta', 'POST /api/mongodb/run', 'POST /api/mongodb/reset',
      'GET  /oauth/authorize', 'POST /oauth/token',
      'GET  /api/oauth/meta', 'POST /api/oauth/introspect',
      'GET  /api/oauth/userinfo', 'GET  /api/oauth/protected', 'POST /api/oauth/reset',
      'GET  /api/redis/meta', 'POST /api/redis/run', 'POST /api/redis/reset',
      'GET  /api/perf/meta', 'GET  /api/perf/delay', 'GET  /api/perf/payload',
      'GET  /api/perf/chunked', 'GET  /api/perf/spike', 'POST /api/perf/concurrent',
      'GET  /api/perf/paged', 'POST /api/perf/reset',
      'GET  /api/kafka/meta', 'POST /api/kafka/produce', 'GET  /api/kafka/consume',
      'POST /api/kafka/reset',
      'GET  /api/files/meta', 'POST /api/files/upload', 'GET  /api/files/list',
      'GET  /api/files/:id/download', 'GET  /api/files/:id/meta',
      'DELETE /api/files/:id', 'POST /api/files/reset',
      'GET  /api/ws/meta', 'POST /api/ws/broadcast', 'POST /api/ws/reset',
      'WS   /ws/api',
      'GET  /api/docker/meta', 'POST /api/docker/run', 'POST /api/docker/reset',
      'GET  /api/contracts/meta', 'POST /api/contracts/publish', 'POST /api/contracts/verify',
      'GET  /api/contracts/pacts', 'POST /api/contracts/reset',
      'GET  /api/contracts/users/v1', 'GET  /api/contracts/users/v2', 'GET  /api/contracts/users/diff',
      'GET  /api/mfa/meta', 'GET  /api/mfa/test-code', 'POST /api/mfa/login',
      'POST /api/mfa/login/complete', 'POST /api/mfa/verify', 'POST /api/mfa/enroll', 'POST /api/mfa/reset',
      'GET  /api/stability/meta',
      'GET  /api/cicd/meta', 'GET  /api/cicd/templates', 'GET  /api/cicd/templates/:id',
      'GET  /api/bdd/meta', 'GET  /api/bdd/features', 'GET  /api/bdd/features/:id',
      'GET  /api/cypress/meta', 'GET  /api/cypress/lessons', 'GET  /api/cypress/lessons/:id',
      'GET  /api/playwright/meta', 'GET  /api/playwright/lessons', 'GET  /api/playwright/lessons/:id',
      'GET  /api/pytest/meta', 'GET  /api/pytest/lessons', 'GET  /api/pytest/lessons/:id',
      'GET  /api/restassured/meta', 'GET  /api/restassured/lessons', 'GET  /api/restassured/lessons/:id',
      'GET  /api/api-lab/meta', 'GET  /api/api-lab/collections',
      'GET  /api/api-lab/collections/:collectionId/requests/:requestId',
      'GET  /api/security/meta', 'GET  /api/security/sqli/search', 'GET  /api/security/xss/echo',
      'GET  /api/security/idor/notes/:id', 'GET  /api/security/auth/admin',
      'GET  /api/security/exposure/config', 'GET  /api/security/headers/mirror',
      'POST /api/security/csrf/transfer', 'GET  /api/security/jwt/profile', 'POST /api/security/reset',
    ],
  })
})

// ─── Auth ──────────────────────────────────────────────────────────────────
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body ?? {}
  if (!email || !password) {
    return res.status(400).json({ error: { message: 'Email and password are required', statusCode: 400 } })
  }
  if (email !== credentials.email || password !== credentials.password) {
    return res.status(401).json({ error: { message: 'Invalid credentials', statusCode: 401 } })
  }
  res.json({ user: { id: 'demo-1', email, name: 'Demo User' }, token: 'sandbox-jwt-token-demo' })
})

app.get('/api/auth/me', (req, res) => {
  const auth = req.headers.authorization
  if (!auth?.startsWith('Bearer ')) {
    return res.status(401).json({ error: { message: 'Unauthorized', statusCode: 401 } })
  }
  res.json({ user: { id: 'demo-1', email: credentials.email, name: 'Demo User' } })
})

// ─── Users CRUD ────────────────────────────────────────────────────────────
app.get('/api/users', (req, res) => {
  const { role, active } = req.query
  let result = [...users]
  if (role) result = result.filter((u) => u.role === role)
  if (active !== undefined) result = result.filter((u) => u.active === (active === 'true'))
  res.json({ users: result, total: result.length })
})

app.get('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === req.params.id)
  if (!user) return res.status(404).json({ error: { message: 'User not found', statusCode: 404 } })
  res.json({ user })
})

app.post('/api/users', (req, res) => {
  const { name, email, role = 'user' } = req.body ?? {}
  if (!name || !email) {
    return res.status(400).json({ error: { message: 'Name and email are required', statusCode: 400 } })
  }
  if (users.some((u) => u.email === email)) {
    return res.status(409).json({ error: { message: 'Email already exists', statusCode: 409 } })
  }
  const user = { id: String(Date.now()), name, email, role, active: true }
  users.push(user)
  res.status(201).json({ user })
})

app.put('/api/users/:id', (req, res) => {
  const idx = users.findIndex((u) => u.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: { message: 'User not found', statusCode: 404 } })
  users[idx] = { ...users[idx], ...req.body, id: users[idx].id }
  res.json({ user: users[idx] })
})

app.delete('/api/users/:id', (req, res) => {
  const idx = users.findIndex((u) => u.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: { message: 'User not found', statusCode: 404 } })
  users.splice(idx, 1)
  res.status(204).send()
})

// ─── Products & Orders ─────────────────────────────────────────────────────
const products = [
  { id: 'p1', name: 'Cypress License', price: 0, category: 'tool' },
  { id: 'p2', name: 'Playwright Pro', price: 0, category: 'tool' },
  { id: 'p3', name: 'pytest Plugin Pack', price: 9.99, category: 'tool' },
]

app.get('/api/products', (_req, res) => res.json({ products }))

app.post('/api/orders', (req, res) => {
  const { productId, quantity = 1 } = req.body ?? {}
  const product = products.find((p) => p.id === productId)
  if (!product) return res.status(404).json({ error: { message: 'Product not found', statusCode: 404 } })
  if (quantity < 1) return res.status(400).json({ error: { message: 'Quantity must be >= 1', statusCode: 400 } })
  res.status(201).json({
    order: { id: `ord-${Date.now()}`, productId, quantity, total: product.price * quantity, status: 'confirmed' },
  })
})

// ─── Shop (cart & checkout) ─────────────────────────────────────────────────
function shopError(res, result) {
  res.status(result.error.statusCode).json({ error: result.error })
}

app.get('/api/shop/meta', (_req, res) => res.json(getShopMeta()))

app.get('/api/shop/products', (req, res) => {
  const category = req.query.category
  res.json({ products: listShopProducts({ category: category || undefined }) })
})

app.get('/api/shop/products/:id', (req, res) => {
  const product = getShopProduct(req.params.id)
  if (!product) return res.status(404).json({ error: { message: 'Product not found', statusCode: 404 } })
  res.json({ product })
})

app.get('/api/shop/cart', (req, res) => {
  const cartId = resolveCartId(req)
  if (!cartId) {
    return res.json({ cartId: null, itemCount: 0, subtotal: 0, discount: 0, tax: 0, shipping: 0, total: 0, items: [] })
  }
  const summary = getCartSummary(cartId)
  if (!summary) return res.status(404).json({ error: { message: 'Cart not found', statusCode: 404 } })
  res.json(summary)
})

app.post('/api/shop/cart/items', (req, res) => {
  const { productId, quantity = 1 } = req.body ?? {}
  const cartId = resolveCartId(req)
  const result = addCartItem(cartId, productId, quantity)
  if (result.error) return shopError(res, result)
  res.status(cartId ? 200 : 201).json(result)
})

app.patch('/api/shop/cart/items/:productId', (req, res) => {
  const cartId = resolveCartId(req)
  if (!cartId) return res.status(400).json({ error: { message: 'Cart ID required (X-Cart-Id header)', statusCode: 400 } })
  const result = updateCartItem(cartId, req.params.productId, req.body?.quantity)
  if (result.error) return shopError(res, result)
  res.json(result)
})

app.delete('/api/shop/cart/items/:productId', (req, res) => {
  const cartId = resolveCartId(req)
  if (!cartId) return res.status(400).json({ error: { message: 'Cart ID required (X-Cart-Id header)', statusCode: 400 } })
  const result = removeCartItem(cartId, req.params.productId)
  if (result.error) return shopError(res, result)
  res.json(result)
})

app.delete('/api/shop/cart', (req, res) => {
  const cartId = resolveCartId(req)
  if (!cartId) return res.status(400).json({ error: { message: 'Cart ID required (X-Cart-Id header)', statusCode: 400 } })
  const result = clearCart(cartId)
  if (result.error) return shopError(res, result)
  res.json(result)
})

app.post('/api/shop/cart/promo', (req, res) => {
  const cartId = resolveCartId(req)
  if (!cartId) return res.status(400).json({ error: { message: 'Cart ID required (X-Cart-Id header)', statusCode: 400 } })
  const result = applyPromo(cartId, req.body?.code)
  if (result.error) return shopError(res, result)
  res.json(result)
})

app.post('/api/shop/checkout', (req, res) => {
  const cartId = resolveCartId(req)
  if (!cartId) return res.status(400).json({ error: { message: 'Cart ID required (X-Cart-Id header)', statusCode: 400 } })
  const result = checkout(cartId, req.body ?? {})
  if (result.error) return shopError(res, result)
  res.status(201).json(result)
})

app.get('/api/shop/orders/:id', (req, res) => {
  const order = getShopOrder(req.params.id)
  if (!order) return res.status(404).json({ error: { message: 'Order not found', statusCode: 404 } })
  res.json({ order })
})

app.post('/api/shop/reset', (_req, res) => res.json(resetShopState()))

app.get('/api/slow', (_req, res) => {
  setTimeout(() => res.json({ message: 'Slow response ready', delayMs: 2000 }), 2000)
})

// ─── Error scenarios ────────────────────────────────────────────────────────
app.get('/api/errors/:code', (req, res) => {
  const code = parseInt(req.params.code, 10)
  const valid = [400, 401, 403, 404, 405, 409, 422, 429, 500, 502, 503, 504]
  if (!valid.includes(code)) {
    return res.status(400).json({
      error: { message: `Unsupported code. Valid values: ${valid.join(', ')}`, statusCode: 400 },
    })
  }
  const messages = {
    400: 'Bad Request — missing or invalid parameters',
    401: 'Unauthorized — authentication required',
    403: 'Forbidden — insufficient permissions',
    404: 'Not Found — resource does not exist',
    405: 'Method Not Allowed',
    409: 'Conflict — resource already exists',
    422: 'Unprocessable Entity — validation failed',
    429: 'Too Many Requests — rate limit exceeded',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
    504: 'Gateway Timeout',
  }
  res.status(code).json({
    error: { message: messages[code], statusCode: code, timestamp: new Date().toISOString() },
  })
})

app.get('/api/flaky', (req, res) => {
  const failRate = Math.min(1, Math.max(0, parseFloat(req.query.failRate ?? '0.3')))
  if (Math.random() < failRate) {
    return res.status(500).json({
      error: { message: 'Simulated intermittent failure', statusCode: 500, failRate },
    })
  }
  res.json({ message: 'OK (flaky endpoint)', timestamp: new Date().toISOString(), failRate })
})

// ─── GraphQL ───────────────────────────────────────────────────────────────
const { schema: graphQLSchema, rootValue: graphQLRoot } = createGraphQL({ users, products, credentials })
app.all('/graphql/api', createHandler({ schema: graphQLSchema, rootValue: graphQLRoot, context: (req) => ({ req }) }))

// ─── MongoDB ───────────────────────────────────────────────────────────────
app.get('/api/mongodb/meta', async (_req, res) => {
  try {
    res.json({ ...getMongoMeta(), collections: await getCollectionStats() })
  } catch (err) {
    res.status(503).json({ error: { message: err.message, statusCode: 503 } })
  }
})
app.post('/api/mongodb/run', async (req, res) => {
  try { res.json(await runMongoOperation(req.body)) }
  catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/mongodb/reset', async (_req, res) => {
  try {
    await resetMongoDB()
    res.json({ message: 'Database reset to seed data', collections: await getCollectionStats() })
  } catch (err) { res.status(500).json({ error: { message: err.message, statusCode: 500 } }) }
})

// ─── i18n ──────────────────────────────────────────────────────────────────
app.get('/api/i18n/messages', (req, res) => {
  const locale = resolveI18nLocale(req.query.locale || 'en')
  res.json({ locale, dir: I18N_RTL.has(locale) ? 'rtl' : 'ltr', messages: I18N_MESSAGES[locale] })
})

// ─── OAuth ─────────────────────────────────────────────────────────────────
app.get('/oauth/authorize', handleAuthorize)
app.post('/oauth/token', handleToken)
app.get('/api/oauth/meta', (_req, res) => res.json(getOAuthMeta()))
app.post('/api/oauth/introspect', handleIntrospect)
app.get('/api/oauth/userinfo', handleUserinfo)
app.get('/api/oauth/protected', handleProtected)
app.post('/api/oauth/reset', (_req, res) => {
  resetOAuthState()
  res.json({ message: 'OAuth state cleared' })
})

// ─── Redis ─────────────────────────────────────────────────────────────────
app.get('/api/redis/meta', (_req, res) => {
  res.json({ ...getRedisMeta(), stats: getRedisKeyStats() })
})
app.post('/api/redis/run', (req, res) => {
  try {
    const authToken = req.headers['x-redis-auth'] || req.body?.authToken
    res.json(runRedisCommand(req.body, authToken))
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/redis/reset', (_req, res) => {
  resetRedis()
  res.json({ message: 'Redis reset to seed data', stats: getRedisKeyStats() })
})

// ─── Perf ──────────────────────────────────────────────────────────────────
app.get('/api/perf/meta', (_req, res) => res.json(getPerfMeta()))
app.get('/api/perf/delay', handleDelay)
app.get('/api/perf/payload', handlePayload)
app.get('/api/perf/chunked', handleChunked)
app.get('/api/perf/spike', handleSpike)
app.post('/api/perf/concurrent', handleConcurrent)
app.get('/api/perf/paged', handlePaged)
app.post('/api/perf/reset', (_req, res) => {
  resetPerfStats()
  res.json({ message: 'Perf stats reset', stats: getPerfMeta().stats })
})

// ─── Kafka ─────────────────────────────────────────────────────────────────
app.get('/api/kafka/meta', (_req, res) => res.json(getKafkaMeta()))
app.post('/api/kafka/produce', (req, res) => {
  try {
    const { topic, key, value, headers } = req.body ?? {}
    res.status(201).json({ record: produceMessage(topic, key, value, headers) })
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.get('/api/kafka/consume', (req, res) => {
  try {
    const { topic, offset, limit, partition, groupId } = req.query
    res.json(consumeMessages(topic, { offset, limit, partition, groupId }))
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/kafka/reset', (_req, res) => {
  resetKafka()
  res.json({ message: 'Kafka reset to seed messages', meta: getKafkaMeta() })
})

// ─── Files ───────────────────────────────────────────────────────────────────
app.get('/api/files/meta', (_req, res) => res.json(getFilesMeta()))
app.get('/api/files/list', (_req, res) => res.json({ files: listFiles(), total: listFiles().length }))
app.post('/api/files/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: { message: 'No file uploaded (field: file)', statusCode: 400 } })
    const meta = saveUploadedFile(req.file.originalname, req.file.buffer, req.file.mimetype)
    res.status(201).json({ file: meta })
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/files/upload-multiple', upload.array('files', 5), (req, res) => {
  try {
    if (!req.files?.length) return res.status(400).json({ error: { message: 'No files uploaded', statusCode: 400 } })
    const files = req.files.map((f) => saveUploadedFile(f.originalname, f.buffer, f.mimetype))
    res.status(201).json({ files, total: files.length })
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.get('/api/files/:id/meta', (req, res) => {
  try { res.json({ file: getFileMeta(req.params.id) }) }
  catch (err) { res.status(404).json({ error: { message: err.message, statusCode: 404 } }) }
})
app.get('/api/files/:id/download', (req, res) => {
  try {
    const { path: fp, meta } = getFilePath(req.params.id)
    recordRequest('files-download')
    res.download(fp, meta.originalName)
  } catch (err) { res.status(404).json({ error: { message: err.message, statusCode: 404 } }) }
})
app.delete('/api/files/:id', (req, res) => {
  try { res.json(deleteFile(req.params.id)) }
  catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/files/reset', (_req, res) => res.json(resetFiles()))

// ─── WebSocket ───────────────────────────────────────────────────────────────
app.get('/api/ws/meta', (_req, res) => res.json(getWsMeta()))
app.post('/api/ws/broadcast', (req, res) => {
  const { payload, room } = req.body ?? {}
  res.json(wsBroadcast(payload ?? { event: 'broadcast' }, room || null))
})
app.post('/api/ws/reset', (_req, res) => res.json(resetWsStats()))

// ─── Docker ──────────────────────────────────────────────────────────────────
app.get('/api/docker/meta', (_req, res) => {
  res.json({ ...getDockerMeta(), stats: getDockerStats() })
})
app.post('/api/docker/run', (req, res) => {
  try { res.json(runDockerCommand(req.body)) }
  catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/docker/reset', (_req, res) => {
  resetDocker()
  res.json({ message: 'Docker state reset to seed data', stats: getDockerStats() })
})

// ─── Contracts (Pact) ────────────────────────────────────────────────────────
app.get('/api/contracts/meta', (_req, res) => {
  res.json({ ...getPactMeta(), pacts: listPacts(), lastVerifications: getVerificationLog().slice(0, 5) })
})
app.get('/api/contracts/pacts', (_req, res) => res.json({ pacts: listPacts() }))
app.get('/api/contracts/pacts/:consumer/:provider', (req, res) => {
  try { res.json(getPact(req.params.consumer, req.params.provider)) }
  catch (err) { res.status(404).json({ error: { message: err.message, statusCode: 404 } }) }
})
app.post('/api/contracts/publish', (req, res) => {
  try { res.status(201).json(publishPact(req.body)) }
  catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/contracts/verify', async (req, res) => {
  try {
    const { consumer, provider, baseUrl } = req.body ?? {}
    const port = process.env.PORT || 5050
    res.json(await verifyPact({ consumer, provider, baseUrl: baseUrl ?? `http://localhost:${port}` }))
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/contracts/reset', (_req, res) => res.json(resetPact()))
app.get('/api/contracts/users/v1', (_req, res) => res.json(getUsersV1()))
app.get('/api/contracts/users/v2', (_req, res) => res.json(getUsersV2()))
app.get('/api/contracts/users/diff', (_req, res) => res.json(compareUserSchemas()))

// ─── MFA ─────────────────────────────────────────────────────────────────────
app.get('/api/mfa/meta', (_req, res) => res.json(getMfaMeta()))
app.get('/api/mfa/test-code', (_req, res) => res.json(getTestCode()))
app.post('/api/mfa/enroll', (req, res) => {
  try {
    const { email, secret } = req.body ?? {}
    res.status(201).json(enrollUser(email, secret))
  } catch (err) { res.status(400).json({ error: { message: err.message, statusCode: 400 } }) }
})
app.post('/api/mfa/verify', (req, res) => {
  try {
    const { email, code } = req.body ?? {}
    res.json(verifyMfaCode(email, code))
  } catch (err) { res.status(401).json({ error: { message: err.message, statusCode: 401 } }) }
})
app.post('/api/mfa/login', (req, res) => {
  try {
    const { email, password } = req.body ?? {}
    res.json(loginStepOne(email, password))
  } catch (err) { res.status(401).json({ error: { message: err.message, statusCode: 401 } }) }
})
app.post('/api/mfa/login/complete', (req, res) => {
  try {
    const { challengeId, code } = req.body ?? {}
    res.json(loginStepTwo(challengeId, code))
  } catch (err) { res.status(401).json({ error: { message: err.message, statusCode: 401 } }) }
})
app.post('/api/mfa/reset', (_req, res) => res.json(resetMfa()))

// ─── Stability ───────────────────────────────────────────────────────────────
app.get('/api/stability/meta', (_req, res) => res.json(getStabilityMeta()))

// ─── CI/CD ───────────────────────────────────────────────────────────────────
app.get('/api/cicd/meta', (_req, res) => res.json(getCicdMeta()))
app.get('/api/cicd/templates', (_req, res) => res.json(listCicdTemplates()))
app.get('/api/cicd/templates/:id', (req, res) => {
  const template = getCicdTemplate(req.params.id)
  if (!template) return res.status(404).json({ error: { message: 'Template not found', statusCode: 404 } })
  res.json(template)
})

// ─── BDD ─────────────────────────────────────────────────────────────────────
app.get('/api/bdd/meta', (_req, res) => res.json(getBddMeta()))
app.get('/api/bdd/features', (_req, res) => res.json(listBddFeatures()))
app.get('/api/bdd/features/:id', (req, res) => {
  const feature = getBddFeature(req.params.id)
  if (!feature) return res.status(404).json({ error: { message: 'Feature not found', statusCode: 404 } })
  res.json(feature)
})

// ─── Cypress ─────────────────────────────────────────────────────────────────
app.get('/api/cypress/meta', (_req, res) => res.json(getCypressMeta()))
app.get('/api/cypress/lessons', (_req, res) => res.json(listCypressLessons()))
app.get('/api/cypress/lessons/:id', (req, res) => {
  const lesson = getCypressLesson(req.params.id)
  if (!lesson) return res.status(404).json({ error: { message: 'Lesson not found', statusCode: 404 } })
  res.json(lesson)
})

// ─── Playwright ──────────────────────────────────────────────────────────────
app.get('/api/playwright/meta', (_req, res) => res.json(getPlaywrightMeta()))
app.get('/api/playwright/lessons', (_req, res) => res.json(listPlaywrightLessons()))
app.get('/api/playwright/lessons/:id', (req, res) => {
  const lesson = getPlaywrightLesson(req.params.id)
  if (!lesson) return res.status(404).json({ error: { message: 'Lesson not found', statusCode: 404 } })
  res.json(lesson)
})

// ─── Pytest ──────────────────────────────────────────────────────────────────
app.get('/api/pytest/meta', (_req, res) => res.json(getPytestMeta()))
app.get('/api/pytest/lessons', (_req, res) => res.json(listPytestLessons()))
app.get('/api/pytest/lessons/:id', (req, res) => {
  const lesson = getPytestLesson(req.params.id)
  if (!lesson) return res.status(404).json({ error: { message: 'Lesson not found', statusCode: 404 } })
  res.json(lesson)
})

// ─── REST Assured ────────────────────────────────────────────────────────────
app.get('/api/restassured/meta', (_req, res) => res.json(getRestAssuredMeta()))
app.get('/api/restassured/lessons', (_req, res) => res.json(listRestAssuredLessons()))
app.get('/api/restassured/lessons/:id', (req, res) => {
  const lesson = getRestAssuredLesson(req.params.id)
  if (!lesson) return res.status(404).json({ error: { message: 'Lesson not found', statusCode: 404 } })
  res.json(lesson)
})

// ─── API Request Lab (Bruno-style) ───────────────────────────────────────────
app.get('/api/api-lab/meta', (_req, res) => res.json(getApiLabMeta()))
app.get('/api/api-lab/collections', (_req, res) => res.json(listApiLabCollections()))
app.get('/api/api-lab/collections/:collectionId/requests/:requestId', (req, res) => {
  const request = getApiLabRequest(req.params.collectionId, req.params.requestId)
  if (!request) return res.status(404).json({ error: { message: 'Request not found', statusCode: 404 } })
  res.json(request)
})

// ─── Security (OWASP training) ─────────────────────────────────────────────
app.get('/api/security/meta', (_req, res) => res.json(getSecurityMeta()))
app.post('/api/security/reset', (_req, res) => res.json(resetSecurityStats()))
app.get('/api/security/sqli/search', handleSqliSearch)
app.get('/api/security/xss/echo', handleXssEcho)
app.get('/api/security/idor/notes/:id', handleIdorNote)
app.get('/api/security/auth/admin', handleAuthAdmin)
app.get('/api/security/exposure/config', handleExposureConfig)
app.get('/api/security/headers/mirror', handleHeadersMirror)
app.post('/api/security/csrf/transfer', handleCsrfTransfer)
app.get('/api/security/jwt/profile', handleJwtProfile)

async function start() {
  try {
    await initMongoDB()
    initRedis()
    initKafka()
    initFiles()
    initDocker()
    initPact()
    initMfa()
    const server = createServer(app)
    attachWebSocketServer(server)
    server.listen(PORT, HOST, () => {
      console.log(`TestFlow running at http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`)
      console.log(`Catalog:    http://localhost:${PORT}/`)
      console.log(`Web app:    http://localhost:${PORT}/web/`)
      console.log(`API portal: http://localhost:${PORT}/api/`)
      console.log(`Mobile app: http://localhost:${PORT}/mobile/`)
      console.log(`A11y lab:   http://localhost:${PORT}/a11y/`)
      console.log(`i18n lab:   http://localhost:${PORT}/i18n/`)
      console.log(`GraphQL:    http://localhost:${PORT}/graphql/`)
      console.log(`MongoDB:    http://localhost:${PORT}/mongodb/`)
      console.log(`Visual:     http://localhost:${PORT}/visual/`)
      console.log(`OAuth:      http://localhost:${PORT}/oauth/`)
      console.log(`Redis:      http://localhost:${PORT}/redis/`)
      console.log(`Perf:       http://localhost:${PORT}/perf/`)
      console.log(`Kafka:      http://localhost:${PORT}/kafka/`)
      console.log(`Files:      http://localhost:${PORT}/files/`)
      console.log(`WebSocket:  http://localhost:${PORT}/ws/`)
      console.log(`WS lab:     http://localhost:${PORT}/ws/lab.html`)
      console.log(`WS endpoint: ws://localhost:${PORT}/ws/api`)
      console.log(`Widgets:    http://localhost:${PORT}/widgets/`)
      console.log(`Docker:     http://localhost:${PORT}/docker/`)
      console.log(`Contracts:  http://localhost:${PORT}/contracts/`)
      console.log(`MFA:        http://localhost:${PORT}/mfa/`)
      console.log(`Stability:  http://localhost:${PORT}/stability/`)
      console.log(`CI/CD:      http://localhost:${PORT}/cicd/`)
      console.log(`BDD:        http://localhost:${PORT}/bdd/`)
      console.log(`Cypress:    http://localhost:${PORT}/cypress/`)
      console.log(`Playwright: http://localhost:${PORT}/playwright/`)
      console.log(`Pytest:     http://localhost:${PORT}/pytest/`)
      console.log(`REST Assured: http://localhost:${PORT}/restassured/`)
      console.log(`Security:   http://localhost:${PORT}/security/`)
      console.log(`Swagger UI: http://localhost:${PORT}/api/docs.html`)
      console.log(`API lab:    http://localhost:${PORT}/api/lab.html`)
      console.log(`API health: http://localhost:${PORT}/health`)
    })
  } catch (err) {
    console.error('Failed to start sandbox:', err)
    process.exit(1)
  }
}

start()
