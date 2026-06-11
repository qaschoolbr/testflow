import { MongoMemoryServer } from 'mongodb-memory-server'
import { MongoClient, ObjectId } from 'mongodb'

const DB_NAME = 'testflow_sandbox'
const ALLOWED_COLLECTIONS = new Set(['users', 'products', 'orders'])
const ALLOWED_OPERATIONS = new Set([
  'find', 'findOne', 'insertOne', 'insertMany',
  'updateOne', 'updateMany', 'deleteOne', 'deleteMany',
  'aggregate', 'countDocuments',
])

let client = null
let db = null
let mongod = null
let connectionUri = null

const SEED_USERS = [
  { id: '1', name: 'Alice QA', email: 'alice@example.com', role: 'admin', active: true },
  { id: '2', name: 'Bob Tester', email: 'bob@example.com', role: 'user', active: true },
  { id: '3', name: 'Carol SDET', email: 'carol@example.com', role: 'user', active: false },
]

const SEED_PRODUCTS = [
  { id: 'p1', name: 'Cypress License', price: 0, category: 'tool' },
  { id: 'p2', name: 'Playwright Pro', price: 0, category: 'tool' },
  { id: 'p3', name: 'pytest Plugin Pack', price: 9.99, category: 'tool' },
]

const SEED_ORDERS = [
  { id: 'ord-1', productId: 'p1', quantity: 1, total: 0, status: 'confirmed' },
  { id: 'ord-2', productId: 'p3', quantity: 2, total: 19.98, status: 'confirmed' },
]

export async function initMongoDB() {
  mongod = await MongoMemoryServer.create()
  connectionUri = mongod.getUri()
  client = new MongoClient(connectionUri)
  await client.connect()
  db = client.db(DB_NAME)
  await seedDatabase(db)
  return { db, uri: connectionUri }
}

async function seedDatabase(database) {
  await database.collection('users').deleteMany({})
  await database.collection('products').deleteMany({})
  await database.collection('orders').deleteMany({})
  await database.collection('users').insertMany(SEED_USERS.map((u) => ({ ...u, _seed: true })))
  await database.collection('products').insertMany(SEED_PRODUCTS.map((p) => ({ ...p, _seed: true })))
  await database.collection('orders').insertMany(SEED_ORDERS.map((o) => ({ ...o, _seed: true })))
}

export async function resetMongoDB() {
  if (!db) return
  await seedDatabase(db)
}

export function getDb() {
  return db
}

export function getMongoMeta() {
  return {
    database: DB_NAME,
    uri: connectionUri ? connectionUri.replace(/\/\/.*@/, '//<memory>@') : null,
    type: 'mongodb-memory-server',
    collections: [...ALLOWED_COLLECTIONS],
    operations: [...ALLOWED_OPERATIONS],
  }
}

function parseExtendedJson(value) {
  if (value === null || value === undefined) return value
  if (Array.isArray(value)) return value.map(parseExtendedJson)
  if (typeof value === 'object') {
    if ('$oid' in value && typeof value.$oid === 'string') {
      return new ObjectId(value.$oid)
    }
    const out = {}
    for (const [k, v] of Object.entries(value)) {
      out[k] = parseExtendedJson(v)
    }
    return out
  }
  return value
}

function serializeDoc(doc) {
  if (doc === null || doc === undefined) return doc
  if (Array.isArray(doc)) return doc.map(serializeDoc)
  if (doc instanceof ObjectId) return { $oid: doc.toString() }
  if (doc instanceof Date) return { $date: doc.toISOString() }
  if (typeof doc === 'object') {
    const out = {}
    for (const [k, v] of Object.entries(doc)) {
      out[k] = serializeDoc(v)
    }
    return out
  }
  return doc
}

function assertCollection(name) {
  if (!ALLOWED_COLLECTIONS.has(name)) {
    throw new Error(`Collection "${name}" is not allowed. Use: ${[...ALLOWED_COLLECTIONS].join(', ')}`)
  }
}

function assertOperation(name) {
  if (!ALLOWED_OPERATIONS.has(name)) {
    throw new Error(`Operation "${name}" is not allowed.`)
  }
}

export async function runMongoOperation(payload) {
  if (!db) throw new Error('MongoDB is not initialized')

  const {
    operation,
    collection,
    filter = {},
    document,
    documents,
    update,
    pipeline,
    options = {},
  } = payload ?? {}

  assertOperation(operation)
  assertCollection(collection)

  const col = db.collection(collection)
  const parsedFilter = parseExtendedJson(filter)
  const start = Date.now()

  let result
  let count = null

  switch (operation) {
    case 'find': {
      const cursor = col.find(parsedFilter, options)
      if (options.limit) cursor.limit(Number(options.limit))
      if (options.sort) cursor.sort(parseExtendedJson(options.sort))
      result = await cursor.toArray()
      count = result.length
      break
    }
    case 'findOne':
      result = await col.findOne(parsedFilter, options)
      count = result ? 1 : 0
      break
    case 'insertOne':
      result = await col.insertOne(parseExtendedJson(document ?? {}))
      count = result.acknowledged ? 1 : 0
      break
    case 'insertMany':
      result = await col.insertMany((documents ?? []).map(parseExtendedJson))
      count = result.insertedCount
      break
    case 'updateOne':
      result = await col.updateOne(parsedFilter, parseExtendedJson(update ?? {}), options)
      count = result.modifiedCount
      break
    case 'updateMany':
      result = await col.updateMany(parsedFilter, parseExtendedJson(update ?? {}), options)
      count = result.modifiedCount
      break
    case 'deleteOne':
      result = await col.deleteOne(parsedFilter, options)
      count = result.deletedCount
      break
    case 'deleteMany':
      result = await col.deleteMany(parsedFilter, options)
      count = result.deletedCount
      break
    case 'aggregate':
      result = await col.aggregate((pipeline ?? []).map(parseExtendedJson)).toArray()
      count = result.length
      break
    case 'countDocuments':
      result = await col.countDocuments(parsedFilter, options)
      count = result
      break
    default:
      throw new Error(`Unsupported operation: ${operation}`)
  }

  return {
    operation,
    collection,
    result: serializeDoc(result),
    count,
    executionMs: Date.now() - start,
  }
}

export async function getCollectionStats() {
  if (!db) return []
  const stats = []
  for (const name of ALLOWED_COLLECTIONS) {
    const col = db.collection(name)
    const count = await col.countDocuments()
    const sample = await col.find({}).limit(2).toArray()
    stats.push({ name, count, sample: serializeDoc(sample) })
  }
  return stats
}

export async function shutdownMongoDB() {
  if (client) await client.close()
  if (mongod) await mongod.stop()
}
