const TOPICS = {
  orders: { partitions: 3, description: 'Order lifecycle events' },
  users: { partitions: 2, description: 'User profile changes' },
  events: { partitions: 4, description: 'Generic app events' },
}

const messages = new Map()
const consumerGroups = new Map()

const SEED_MESSAGES = [
  { topic: 'orders', key: 'ord-1', value: { event: 'order.created', orderId: 'ord-1', total: 19.98 } },
  { topic: 'orders', key: 'ord-2', value: { event: 'order.confirmed', orderId: 'ord-2', total: 0 } },
  { topic: 'users', key: '1', value: { event: 'user.updated', userId: '1', field: 'role' } },
  { topic: 'events', key: 'login', value: { event: 'auth.login', userId: 'demo-1' } },
  { topic: 'events', key: 'test', value: { event: 'test.completed', suite: 'e2e', passed: 42 } },
]

function seedKafka() {
  messages.clear()
  consumerGroups.clear()
  for (const topic of Object.keys(TOPICS)) {
    messages.set(topic, [])
  }
  for (const msg of SEED_MESSAGES) {
    produceMessage(msg.topic, msg.key, msg.value)
  }
}

export function initKafka() {
  seedKafka()
}

export function resetKafka() {
  seedKafka()
}

export function getKafkaMeta() {
  return {
    type: 'in-memory-kafka-simulator',
    broker: 'sandbox://localhost:5050',
    topics: Object.entries(TOPICS).map(([name, meta]) => ({
      name,
      partitions: meta.partitions,
      description: meta.description,
      messageCount: messages.get(name)?.length ?? 0,
    })),
    consumerGroups: [...consumerGroups.keys()],
  }
}

function partitionForKey(topic, key) {
  const partitions = TOPICS[topic]?.partitions ?? 1
  let hash = 0
  for (let i = 0; i < key.length; i++) hash = ((hash << 5) - hash + key.charCodeAt(i)) | 0
  return Math.abs(hash) % partitions
}

export function produceMessage(topic, key, value, headers = {}) {
  if (!TOPICS[topic]) throw new Error(`Unknown topic: ${topic}`)
  const partition = partitionForKey(topic, key || 'default')
  const record = {
    offset: messages.get(topic).length,
    topic,
    partition,
    key: key || null,
    value: typeof value === 'string' ? value : JSON.stringify(value),
    headers,
    timestamp: new Date().toISOString(),
  }
  messages.get(topic).push(record)
  return record
}

export function consumeMessages(topic, { offset = 0, limit = 10, partition, groupId } = {}) {
  if (!TOPICS[topic]) throw new Error(`Unknown topic: ${topic}`)
  let records = [...messages.get(topic)]
  if (partition !== undefined) records = records.filter((r) => r.partition === Number(partition))
  if (groupId) {
    const committed = consumerGroups.get(groupId)?.[topic] ?? 0
    records = records.filter((r) => r.offset >= committed)
  }
  const slice = records.slice(Number(offset), Number(offset) + Number(limit))
  if (groupId && slice.length) {
    if (!consumerGroups.has(groupId)) consumerGroups.set(groupId, {})
    const last = slice[slice.length - 1]
    consumerGroups.get(groupId)[topic] = last.offset + 1
  }
  return { topic, records: slice, count: slice.length, total: records.length }
}

export function getTopicMessages(topic) {
  if (!TOPICS[topic]) throw new Error(`Unknown topic: ${topic}`)
  return messages.get(topic) ?? []
}
