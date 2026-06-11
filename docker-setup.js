const ALLOWED_COMMANDS = new Set([
  'IMAGES', 'IMAGE', 'PS', 'RUN', 'STOP', 'START', 'RM', 'LOGS', 'EXEC', 'INSPECT', 'PULL',
  'COMPOSE_UP', 'COMPOSE_PS', 'COMPOSE_DOWN', 'NETWORK', 'VOLUME',
])

const IMAGE_CATALOG = {
  'nginx:alpine': { size: '43MB', layers: 7 },
  'redis:7.4.6': { size: '117MB', layers: 8 },
  'node:20-alpine': { size: '134MB', layers: 5 },
  'testcontainers/ryuk:0.7.0': { size: '15MB', layers: 3 },
  'automation-sandbox:latest': { size: '89MB', layers: 12 },
  'mongo:7': { size: '738MB', layers: 10 },
}

const COMPOSE_STACKS = {
  'qa-stack': {
    services: [
      { name: 'api', image: 'node:20-alpine', ports: ['3000:3000'] },
      { name: 'redis', image: 'redis:7.4.6', ports: ['6379:6379'] },
      { name: 'nginx', image: 'nginx:alpine', ports: ['8080:80'] },
    ],
  },
  'sandbox-stack': {
    services: [
      { name: 'app', image: 'automation-sandbox:latest', ports: ['5050:5050'] },
    ],
  },
}

const localImages = new Map()
const containers = new Map()
let idCounter = 1

function shortId() {
  const id = idCounter.toString(16).padStart(12, '0')
  idCounter += 1
  return id.slice(-12)
}

function findContainer(ref) {
  if (!ref) throw new Error('Container reference required')
  for (const c of containers.values()) {
    if (c.id.startsWith(ref) || c.name === ref) return c
  }
  throw new Error(`No such container: ${ref}`)
}

function formatPsRow(c) {
  return {
    id: c.id,
    name: c.name,
    image: c.image,
    status: c.status,
    ports: c.ports,
    stack: c.stack ?? null,
    createdAt: c.createdAt,
  }
}

function defaultLogs(image) {
  return [
    `[${new Date().toISOString()}] Container started from ${image}`,
    '[info] Ready to accept connections',
    '[info] Health check passed',
  ]
}

function seedDocker() {
  localImages.clear()
  containers.clear()
  idCounter = 1
  for (const name of Object.keys(IMAGE_CATALOG)) {
    localImages.set(name, { ...IMAGE_CATALOG[name], pulledAt: new Date().toISOString() })
  }
  const id = shortId()
  containers.set(id, {
    id,
    name: 'sandbox-nginx',
    image: 'nginx:alpine',
    status: 'running',
    ports: ['8080:80'],
    stack: null,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    logs: [...defaultLogs('nginx:alpine'), '[info] 127.0.0.1 - GET /health 200'],
  })
}

export function initDocker() {
  seedDocker()
}

export function resetDocker() {
  seedDocker()
}

export function getDockerMeta() {
  const running = [...containers.values()].filter((c) => c.status === 'running').length
  return {
    type: 'in-memory-docker-simulator',
    note: 'No Docker daemon required — simulates CLI workflows for QA/CI training',
    engine: 'sandbox-docker-engine://localhost:5050',
    commands: [...ALLOWED_COMMANDS],
    images: localImages.size,
    containers: containers.size,
    running,
    composeStacks: Object.keys(COMPOSE_STACKS),
    catalogImages: Object.keys(IMAGE_CATALOG),
  }
}

function parseRunArgs(args) {
  let image = null
  let name = null
  const ports = []
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i]
    if (arg === '--name' && args[i + 1]) {
      name = args[i + 1]
      i += 1
    } else if ((arg === '-p' || arg === '--publish') && args[i + 1]) {
      ports.push(args[i + 1])
      i += 1
    } else if (!arg.startsWith('-') && !image) {
      image = arg
    }
  }
  if (!image) throw new Error('docker run requires an image name')
  return { image, name, ports }
}

function ensureImage(image) {
  if (!localImages.has(image)) {
    throw new Error(`Unable to find image '${image}' locally — run PULL first`)
  }
}

export function runDockerCommand(payload) {
  const { command, args = [] } = payload ?? {}
  let cmd = String(command || '').toUpperCase()
  if (cmd === 'IMAGE') cmd = 'IMAGES'
  if (!ALLOWED_COMMANDS.has(cmd)) {
    throw new Error(`Unknown or disallowed command: ${command}`)
  }

  const start = Date.now()
  let result

  switch (cmd) {
    case 'IMAGES':
      result = [...localImages.entries()].map(([repository, meta]) => ({
        repository,
        tag: repository.includes(':') ? repository.split(':').pop() : 'latest',
        size: meta.size,
        layers: meta.layers,
      }))
      break
    case 'PS': {
      const all = args.includes('-a') || args.includes('--all')
      const list = [...containers.values()].filter((c) => all || c.status === 'running')
      result = list.map(formatPsRow)
      break
    }
    case 'PULL': {
      const image = args[0]
      if (!image) throw new Error('PULL requires image name')
      const meta = IMAGE_CATALOG[image] ?? { size: '120MB', layers: 6 }
      localImages.set(image, { ...meta, pulledAt: new Date().toISOString() })
      result = { status: 'Downloaded newer image', image, ...meta }
      break
    }
    case 'RUN': {
      const { image, name, ports } = parseRunArgs(args)
      ensureImage(image)
      const id = shortId()
      const containerName = name || `/${image.split(':')[0].split('/').pop()}-${id.slice(0, 6)}`
      if ([...containers.values()].some((c) => c.name === containerName.replace(/^\//, ''))) {
        throw new Error(`Conflict. The container name "${containerName.replace(/^\//, '')}" is already in use`)
      }
      const container = {
        id,
        name: containerName.replace(/^\//, ''),
        image,
        status: 'running',
        ports,
        stack: null,
        createdAt: new Date().toISOString(),
        logs: defaultLogs(image),
      }
      containers.set(id, container)
      result = { id, name: container.name, status: 'started' }
      break
    }
    case 'STOP': {
      const c = findContainer(args[0])
      c.status = 'exited'
      c.logs.push(`[${new Date().toISOString()}] Container stopped`)
      result = { id: c.id, name: c.name, status: c.status }
      break
    }
    case 'START': {
      const c = findContainer(args[0])
      c.status = 'running'
      c.logs.push(`[${new Date().toISOString()}] Container started`)
      result = { id: c.id, name: c.name, status: c.status }
      break
    }
    case 'RM': {
      const c = findContainer(args[0])
      containers.delete(c.id)
      result = { removed: c.id, name: c.name }
      break
    }
    case 'LOGS': {
      const c = findContainer(args[0])
      let tail = c.logs
      const tailIdx = args.indexOf('--tail')
      if (tailIdx >= 0 && args[tailIdx + 1]) {
        tail = c.logs.slice(-Number(args[tailIdx + 1]))
      }
      result = { container: c.name, lines: tail }
      break
    }
    case 'EXEC': {
      const c = findContainer(args[0])
      if (c.status !== 'running') throw new Error(`Container ${c.name} is not running`)
      const execCmd = args.slice(1).join(' ') || 'sh'
      const output = `[exec] ${execCmd}\nOK\nsandbox-${c.name}:/# exit 0`
      c.logs.push(`[exec] ${execCmd}`)
      result = { container: c.name, command: execCmd, exitCode: 0, output }
      break
    }
    case 'INSPECT': {
      const c = findContainer(args[0])
      result = {
        Id: c.id,
        Name: `/${c.name}`,
        State: { Status: c.status, Running: c.status === 'running' },
        Config: { Image: c.image },
        NetworkSettings: { Ports: Object.fromEntries(c.ports.map((p) => [p.split(':')[1] || p, [{ HostPort: p.split(':')[0] }]])) },
        Created: c.createdAt,
        Labels: c.stack ? { 'com.docker.compose.project': c.stack } : {},
      }
      break
    }
    case 'COMPOSE_UP': {
      const stack = args[0] || 'qa-stack'
      const def = COMPOSE_STACKS[stack]
      if (!def) throw new Error(`Unknown compose stack: ${stack}`)
      const started = []
      for (const svc of def.services) {
        ensureImage(svc.image)
        const id = shortId()
        const container = {
          id,
          name: `${stack}-${svc.name}-1`,
          image: svc.image,
          status: 'running',
          ports: svc.ports,
          stack,
          createdAt: new Date().toISOString(),
          logs: [...defaultLogs(svc.image), `[compose] Service ${svc.name} healthy`],
        }
        containers.set(id, container)
        started.push(formatPsRow(container))
      }
      result = { stack, action: 'up', services: started }
      break
    }
    case 'COMPOSE_PS': {
      const stack = args[0]
      let list = [...containers.values()].filter((c) => c.stack)
      if (stack) list = list.filter((c) => c.stack === stack)
      result = list.map(formatPsRow)
      break
    }
    case 'COMPOSE_DOWN': {
      const stack = args[0] || 'qa-stack'
      const removed = []
      for (const [id, c] of containers.entries()) {
        if (c.stack === stack) {
          containers.delete(id)
          removed.push(c.name)
        }
      }
      result = { stack, action: 'down', removed }
      break
    }
    case 'NETWORK':
      result = [
        { name: 'bridge', driver: 'bridge', scope: 'local' },
        { name: 'host', driver: 'host', scope: 'local' },
        { name: 'sandbox-net', driver: 'bridge', scope: 'local' },
      ]
      break
    case 'VOLUME':
      result = [
        { name: 'sandbox_redis_data', driver: 'local' },
        { name: 'sandbox_uploads', driver: 'local' },
      ]
      break
    default:
      throw new Error(`Command not implemented: ${cmd}`)
  }

  return { command: cmd, args, result, executionMs: Date.now() - start }
}

export function getDockerStats() {
  return {
    images: [...localImages.keys()],
    containers: [...containers.values()].map(formatPsRow),
  }
}
