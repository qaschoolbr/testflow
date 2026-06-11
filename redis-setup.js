const REDIS_PASSWORD = 'sandbox-redis-demo'
const ALLOWED_COMMANDS = new Set([
  'AUTH', 'PING', 'GET', 'SET', 'DEL', 'EXISTS', 'EXPIRE', 'TTL', 'KEYS', 'DBSIZE', 'FLUSHDB',
  'HGET', 'HSET', 'HGETALL', 'HDEL', 'LPUSH', 'RPUSH', 'LRANGE', 'LLEN', 'SADD', 'SMEMBERS', 'SCARD',
  'INCR', 'DECR', 'MGET', 'MSET',
])

const store = new Map()
const hashes = new Map()
const lists = new Map()
const sets = new Map()
const expirations = new Map()
let authenticatedSessions = new Set()

const SEED = [
  { type: 'string', key: 'session:demo-1', value: '{"userId":"demo-1","role":"admin"}' },
  { type: 'string', key: 'cache:products', value: '["p1","p2","p3"]' },
  { type: 'hash', key: 'user:1', value: { name: 'Alice QA', email: 'alice@example.com', role: 'admin' } },
  { type: 'list', key: 'queue:jobs', value: ['run-e2e', 'run-api', 'run-perf'] },
  { type: 'set', key: 'tags:automation', value: ['cypress', 'playwright', 'pytest'] },
]

function seedRedis() {
  store.clear()
  hashes.clear()
  lists.clear()
  sets.clear()
  expirations.clear()
  authenticatedSessions.clear()
  for (const item of SEED) {
    if (item.type === 'string') store.set(item.key, item.value)
    if (item.type === 'hash') hashes.set(item.key, new Map(Object.entries(item.value)))
    if (item.type === 'list') lists.set(item.key, [...item.value])
    if (item.type === 'set') sets.set(item.key, new Set(item.value))
  }
}

export function initRedis() {
  seedRedis()
}

export function resetRedis() {
  seedRedis()
}

export function getRedisMeta() {
  return {
    type: 'in-memory-redis-simulator',
    note: 'No Docker required — simulates Redis commands for automation training',
    authRequired: true,
    password: REDIS_PASSWORD,
    authHeader: 'X-Redis-Auth or AUTH command',
    commands: [...ALLOWED_COMMANDS],
    keyCount: store.size + hashes.size + lists.size + sets.size,
  }
}

function isExpired(key) {
  const exp = expirations.get(key)
  if (!exp) return false
  if (Date.now() > exp) {
    store.delete(key)
    hashes.delete(key)
    lists.delete(key)
    sets.delete(key)
    expirations.delete(key)
    return true
  }
  return false
}

function allKeys(pattern = '*') {
  const keys = new Set([
    ...store.keys(), ...hashes.keys(), ...lists.keys(), ...sets.keys(),
  ])
  if (pattern === '*') return [...keys]
  const regex = new RegExp(`^${pattern.replace(/\*/g, '.*')}$`)
  return [...keys].filter((k) => regex.test(k))
}

function requireAuth(authToken, command) {
  if (command === 'AUTH' || command === 'PING') return
  if (!authToken || !authenticatedSessions.has(authToken)) {
    throw new Error('NOAUTH Authentication required — use AUTH command or X-Redis-Auth header')
  }
}

export function runRedisCommand(payload, authToken = null) {
  const { command, args = [] } = payload ?? {}
  const cmd = String(command || '').toUpperCase()
  if (!ALLOWED_COMMANDS.has(cmd)) {
    throw new Error(`Unknown or disallowed command: ${command}`)
  }

  const start = Date.now()
  let result

  if (cmd === 'AUTH') {
    const [password] = args
    if (password !== REDIS_PASSWORD) throw new Error('ERR invalid password')
    const token = `redis-auth-${Date.now()}`
    authenticatedSessions.add(token)
    result = { ok: true, token, message: 'OK' }
    return wrap(cmd, args, result, start)
  }

  requireAuth(authToken, cmd)

  switch (cmd) {
    case 'PING':
      result = 'PONG'
      break
    case 'GET': {
      const key = args[0]
      if (isExpired(key)) { result = null; break }
      result = store.get(key) ?? null
      break
    }
    case 'SET': {
      const [key, value] = args
      store.set(key, String(value))
      result = 'OK'
      break
    }
    case 'DEL': {
      let count = 0
      for (const key of args) {
        if (store.delete(key) || hashes.delete(key) || lists.delete(key) || sets.delete(key)) count++
        expirations.delete(key)
      }
      result = count
      break
    }
    case 'EXISTS':
      result = args.filter((k) => !isExpired(k) && (store.has(k) || hashes.has(k) || lists.has(k) || sets.has(k))).length
      break
    case 'EXPIRE': {
      const [key, seconds] = args
      expirations.set(key, Date.now() + Number(seconds) * 1000)
      result = 1
      break
    }
    case 'TTL': {
      const exp = expirations.get(args[0])
      result = exp ? Math.max(0, Math.ceil((exp - Date.now()) / 1000)) : -1
      break
    }
    case 'KEYS':
      result = allKeys(args[0] || '*')
      break
    case 'DBSIZE':
      result = allKeys().length
      break
    case 'FLUSHDB':
      store.clear(); hashes.clear(); lists.clear(); sets.clear(); expirations.clear()
      result = 'OK'
      break
    case 'HGET':
      result = hashes.get(args[0])?.get(args[1]) ?? null
      break
    case 'HSET': {
      if (!hashes.has(args[0])) hashes.set(args[0], new Map())
      hashes.get(args[0]).set(args[1], String(args[2]))
      result = 1
      break
    }
    case 'HGETALL': {
      const map = hashes.get(args[0])
      result = map ? Object.fromEntries(map) : {}
      break
    }
    case 'HDEL': {
      const map = hashes.get(args[0])
      result = map ? (map.delete(args[1]) ? 1 : 0) : 0
      break
    }
    case 'LPUSH': {
      if (!lists.has(args[0])) lists.set(args[0], [])
      lists.get(args[0]).unshift(...args.slice(1).map(String))
      result = lists.get(args[0]).length
      break
    }
    case 'RPUSH': {
      if (!lists.has(args[0])) lists.set(args[0], [])
      lists.get(args[0]).push(...args.slice(1).map(String))
      result = lists.get(args[0]).length
      break
    }
    case 'LRANGE':
      result = (lists.get(args[0]) ?? []).slice(Number(args[1]), Number(args[2]) + 1)
      break
    case 'LLEN':
      result = (lists.get(args[0]) ?? []).length
      break
    case 'SADD': {
      if (!sets.has(args[0])) sets.set(args[0], new Set())
      const before = sets.get(args[0]).size
      args.slice(1).forEach((m) => sets.get(args[0]).add(String(m)))
      result = sets.get(args[0]).size - before
      break
    }
    case 'SMEMBERS':
      result = [...(sets.get(args[0]) ?? [])]
      break
    case 'SCARD':
      result = (sets.get(args[0]) ?? new Set()).size
      break
    case 'INCR': {
      const key = args[0]
      const val = Number(store.get(key) || 0) + 1
      store.set(key, String(val))
      result = val
      break
    }
    case 'DECR': {
      const key = args[0]
      const val = Number(store.get(key) || 0) - 1
      store.set(key, String(val))
      result = val
      break
    }
    case 'MGET':
      result = args.map((k) => (isExpired(k) ? null : store.get(k) ?? null))
      break
    case 'MSET': {
      for (let i = 0; i < args.length; i += 2) store.set(args[i], String(args[i + 1]))
      result = 'OK'
      break
    }
    default:
      throw new Error(`Command not implemented: ${cmd}`)
  }

  return wrap(cmd, args, result, start)
}

function wrap(command, args, result, start) {
  return { command, args, result, executionMs: Date.now() - start }
}

export function getRedisKeyStats() {
  return {
    strings: store.size,
    hashes: hashes.size,
    lists: lists.size,
    sets: sets.size,
    sampleKeys: allKeys().slice(0, 10),
  }
}
