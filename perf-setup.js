const stats = {
  totalRequests: 0,
  byEndpoint: {},
  totalBytesSent: 0,
  startedAt: new Date().toISOString(),
}

const SCENARIOS = [
  { id: 'delay', name: 'Configurable delay', path: '/api/perf/delay', method: 'GET', params: ['ms'] },
  { id: 'payload', name: 'Variable payload', path: '/api/perf/payload', method: 'GET', params: ['size'] },
  { id: 'chunked', name: 'Chunked stream', path: '/api/perf/chunked', method: 'GET', params: ['chunks', 'chunkSize'] },
  { id: 'spike', name: 'Latency spike', path: '/api/perf/spike', method: 'GET', params: ['probability'] },
  { id: 'concurrent', name: 'Concurrent load', path: '/api/perf/concurrent', method: 'POST', params: ['workers', 'iterations'] },
  { id: 'paged', name: 'Paginated list', path: '/api/perf/paged', method: 'GET', params: ['page', 'pageSize'] },
]

export function getPerfMeta() {
  return {
    scenarios: SCENARIOS,
    stats,
    tools: ['k6', 'Artillery', 'JMeter', 'Playwright API', 'Locust', 'Gatling'],
    metrics: ['latency', 'throughput', 'payload size', 'error rate', 'p95/p99'],
  }
}

export function recordRequest(endpoint, bytes = 0) {
  stats.totalRequests++
  stats.byEndpoint[endpoint] = (stats.byEndpoint[endpoint] || 0) + 1
  stats.totalBytesSent += bytes
}

export function resetPerfStats() {
  stats.totalRequests = 0
  stats.byEndpoint = {}
  stats.totalBytesSent = 0
  stats.startedAt = new Date().toISOString()
}

export async function handleDelay(req, res) {
  const ms = Math.min(Math.max(Number(req.query.ms) || 500, 0), 10000)
  recordRequest('delay')
  await sleep(ms)
  res.json({ scenario: 'delay', delayMs: ms, timestamp: new Date().toISOString() })
}

export async function handlePayload(req, res) {
  const size = Math.min(Math.max(Number(req.query.size) || 1024, 64), 1024 * 1024)
  recordRequest('payload', size)
  const payload = 'x'.repeat(size)
  res.json({ scenario: 'payload', sizeBytes: size, payload, checksum: simpleHash(payload) })
}

export function handleChunked(req, res) {
  const chunks = Math.min(Math.max(Number(req.query.chunks) || 5, 1), 50)
  const chunkSize = Math.min(Math.max(Number(req.query.chunkSize) || 256, 64), 8192)
  recordRequest('chunked')
  res.setHeader('Content-Type', 'application/json')
  res.setHeader('Transfer-Encoding', 'chunked')
  res.write('{"scenario":"chunked","chunks":[')
  for (let i = 0; i < chunks; i++) {
    if (i > 0) res.write(',')
    res.write(JSON.stringify({ index: i, data: 'c'.repeat(chunkSize) }))
  }
  res.end(`],"totalChunks":${chunks}}`)
}

export async function handleSpike(req, res) {
  const probability = Math.min(Math.max(Number(req.query.probability) || 0.3, 0), 1)
  const isSpike = Math.random() < probability
  const delay = isSpike ? 2000 + Math.random() * 3000 : 50 + Math.random() * 100
  recordRequest('spike')
  await sleep(delay)
  res.json({ scenario: 'spike', spike: isSpike, delayMs: Math.round(delay) })
}

export async function handleConcurrent(req, res) {
  const workers = Math.min(Math.max(Number(req.body?.workers) || 3, 1), 10)
  const iterations = Math.min(Math.max(Number(req.body?.iterations) || 5, 1), 20)
  recordRequest('concurrent')
  const start = Date.now()
  const tasks = []
  for (let w = 0; w < workers; w++) {
    tasks.push(simulateWorker(w, iterations))
  }
  const results = await Promise.all(tasks)
  res.json({
    scenario: 'concurrent',
    workers,
    iterations,
    totalMs: Date.now() - start,
    results,
  })
}

async function simulateWorker(id, iterations) {
  const times = []
  for (let i = 0; i < iterations; i++) {
    const t0 = Date.now()
    await sleep(20 + Math.random() * 80)
    times.push(Date.now() - t0)
  }
  return { workerId: id, avgMs: Math.round(times.reduce((a, b) => a + b, 0) / times.length), iterations }
}

export function handlePaged(req, res) {
  const page = Math.max(Number(req.query.page) || 1, 1)
  const pageSize = Math.min(Math.max(Number(req.query.pageSize) || 20, 1), 100)
  const total = 250
  const start = (page - 1) * pageSize
  const items = Array.from({ length: Math.min(pageSize, total - start) }, (_, i) => ({
    id: start + i + 1,
    name: `Item ${start + i + 1}`,
    score: Math.round(Math.random() * 100),
  }))
  recordRequest('paged')
  res.json({ scenario: 'paged', page, pageSize, total, totalPages: Math.ceil(total / pageSize), items })
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms))
}

function simpleHash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0
  return Math.abs(h).toString(16)
}
