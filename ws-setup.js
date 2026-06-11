import crypto from 'crypto'
import { WebSocketServer } from 'ws'

const WS_PATH = '/ws/api'
const rooms = new Map()
const clients = new Map()
let wss = null
let totalConnections = 0
let totalMessages = 0

const MESSAGE_TYPES = ['ping', 'echo', 'subscribe', 'unsubscribe', 'publish', 'delay_echo']

export function getWsMeta() {
  const host = process.env.WS_HOST || 'localhost'
  const port = process.env.PORT || 5050
  return {
    endpoint: `ws://${host}:${port}${WS_PATH}`,
    path: WS_PATH,
    messageTypes: MESSAGE_TYPES,
    rooms: [...rooms.keys()],
    activeConnections: clients.size,
    totalConnections,
    totalMessages,
    protocol: 'JSON text frames — { "type": "...", ... }',
    examples: {
      ping: { type: 'ping' },
      echo: { type: 'echo', payload: 'hello' },
      subscribe: { type: 'subscribe', room: 'orders' },
      publish: { type: 'publish', room: 'orders', payload: { event: 'order.created' } },
      delay_echo: { type: 'delay_echo', payload: 'slow', delayMs: 2000 },
    },
  }
}

function send(ws, data) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(data))
  }
}

function broadcast(data, excludeId = null) {
  for (const [id, entry] of clients) {
    if (id !== excludeId) send(entry.ws, data)
  }
}

function broadcastToRoom(room, data, excludeId = null) {
  const members = rooms.get(room)
  if (!members) return
  for (const id of members) {
    if (id === excludeId) continue
    const entry = clients.get(id)
    if (entry) send(entry.ws, { type: 'room_message', room, ...data })
  }
}

function subscribe(clientId, room) {
  if (!rooms.has(room)) rooms.set(room, new Set())
  rooms.get(room).add(clientId)
  const entry = clients.get(clientId)
  if (entry) entry.rooms.add(room)
}

function unsubscribe(clientId, room) {
  rooms.get(room)?.delete(clientId)
  clients.get(clientId)?.rooms.delete(room)
}

function handleMessage(clientId, raw) {
  totalMessages++
  const entry = clients.get(clientId)
  if (!entry) return

  let msg
  try {
    msg = JSON.parse(raw)
  } catch {
    return send(entry.ws, { type: 'error', message: 'Invalid JSON' })
  }

  const { type } = msg

  switch (type) {
    case 'ping':
      send(entry.ws, { type: 'pong', timestamp: new Date().toISOString(), clientId })
      break

    case 'echo':
      send(entry.ws, {
        type: 'echo',
        payload: msg.payload ?? null,
        receivedAt: new Date().toISOString(),
      })
      break

    case 'delay_echo': {
      const delay = Math.min(Math.max(Number(msg.delayMs) || 1000, 0), 10000)
      setTimeout(() => {
        send(entry.ws, {
          type: 'delay_echo',
          payload: msg.payload ?? null,
          delayMs: delay,
          receivedAt: new Date().toISOString(),
        })
      }, delay)
      send(entry.ws, { type: 'ack', action: 'delay_echo', delayMs: delay })
      break
    }

    case 'subscribe': {
      const room = msg.room
      if (!room) return send(entry.ws, { type: 'error', message: 'room is required' })
      subscribe(clientId, room)
      send(entry.ws, { type: 'subscribed', room, members: rooms.get(room).size })
      break
    }

    case 'unsubscribe': {
      const room = msg.room
      if (!room) return send(entry.ws, { type: 'error', message: 'room is required' })
      unsubscribe(clientId, room)
      send(entry.ws, { type: 'unsubscribed', room })
      break
    }

    case 'publish': {
      const room = msg.room
      if (!room) return send(entry.ws, { type: 'error', message: 'room is required' })
      if (!entry.rooms.has(room)) subscribe(clientId, room)
      broadcastToRoom(room, {
        payload: msg.payload ?? null,
        from: clientId,
        publishedAt: new Date().toISOString(),
      }, clientId)
      send(entry.ws, { type: 'published', room, payload: msg.payload ?? null })
      break
    }

    default:
      send(entry.ws, { type: 'error', message: `Unknown type: ${type}`, allowed: MESSAGE_TYPES })
  }
}

function cleanupClient(clientId) {
  const entry = clients.get(clientId)
  if (!entry) return
  for (const room of entry.rooms) {
    rooms.get(room)?.delete(clientId)
  }
  clients.delete(clientId)
}

export function attachWebSocketServer(httpServer) {
  wss = new WebSocketServer({ server: httpServer, path: WS_PATH })

  wss.on('connection', (ws, req) => {
    const clientId = `ws-${crypto.randomBytes(6).toString('hex')}`
    totalConnections++
    const entry = { ws, rooms: new Set(), connectedAt: new Date().toISOString() }
    clients.set(clientId, entry)

    const url = new URL(req.url, `http://${req.headers.host}`)
    const room = url.searchParams.get('room')
    if (room) subscribe(clientId, room)

    send(ws, {
      type: 'welcome',
      clientId,
      message: 'Connected to TestFlow WebSocket sandbox',
      serverTime: new Date().toISOString(),
      subscribedRoom: room || null,
    })

    ws.on('message', (data) => handleMessage(clientId, data.toString()))
    ws.on('close', () => cleanupClient(clientId))
    ws.on('error', () => cleanupClient(clientId))
  })

  return wss
}

export function wsBroadcast(payload, room = null) {
  if (room) {
    broadcastToRoom(room, { payload, from: 'server', publishedAt: new Date().toISOString() })
    return { sent: true, room, members: rooms.get(room)?.size ?? 0 }
  }
  broadcast({ type: 'broadcast', payload, from: 'server', publishedAt: new Date().toISOString() })
  return { sent: true, recipients: clients.size }
}

export function resetWsStats() {
  totalConnections = 0
  totalMessages = 0
  return { message: 'WebSocket stats reset (active connections preserved)' }
}

export function getWsPath() {
  return WS_PATH
}
