import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
export const EN_CACHE_PATH = path.join(__dirname, 'interviews-en-cache.json')

const REQUEST_DELAY_MS = 120

let diskCache = null

function loadDiskCache() {
  if (diskCache) return diskCache
  if (fs.existsSync(EN_CACHE_PATH)) {
    diskCache = JSON.parse(fs.readFileSync(EN_CACHE_PATH, 'utf8'))
  } else {
    diskCache = { version: 1, generatedAt: null, entries: {} }
  }
  return diskCache
}

function persistDiskCache() {
  fs.writeFileSync(EN_CACHE_PATH, `${JSON.stringify(diskCache, null, 2)}\n`, 'utf8')
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function googleTranslate(text, from = 'pt', to = 'en') {
  const trimmed = String(text ?? '').trim()
  if (!trimmed) return String(text ?? '')

  const url = new URL('https://translate.googleapis.com/translate_a/single')
  url.searchParams.set('client', 'gtx')
  url.searchParams.set('sl', from)
  url.searchParams.set('tl', to)
  url.searchParams.set('dt', 't')
  url.searchParams.set('q', trimmed)

  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TestFlow/1.0)' },
  })

  if (!res.ok) {
    throw new Error(`Google Translate HTTP ${res.status} for text: ${trimmed.slice(0, 80)}`)
  }

  const data = await res.json()
  if (!Array.isArray(data?.[0])) {
    throw new Error(`Unexpected translate response for text: ${trimmed.slice(0, 80)}`)
  }

  return data[0].map((part) => part[0]).join('')
}

export async function translateAndPersist(id, field, text) {
  const cache = loadDiskCache()
  const entry = cache.entries[id] ?? { bullets: [] }

  if (field === 'question' && entry.question) return entry.question
  if (field === 'answer' && entry.answer) return entry.answer
  if (field === 'tip' && entry.tip) return entry.tip
  if (field.startsWith('bullet:')) {
    const index = Number(field.split(':')[1])
    if (entry.bullets?.[index]) return entry.bullets[index]
  }

  const translated = await googleTranslate(text)

  if (field === 'question') entry.question = translated
  else if (field === 'answer') entry.answer = translated
  else if (field === 'tip') entry.tip = translated
  else if (field.startsWith('bullet:')) {
    const index = Number(field.split(':')[1])
    entry.bullets = entry.bullets ?? []
    entry.bullets[index] = translated
  }

  cache.entries[id] = entry
  cache.generatedAt = new Date().toISOString()
  persistDiskCache()
  await sleep(REQUEST_DELAY_MS)
  return translated
}

export function getCachedQuestion(id) {
  const cache = loadDiskCache()
  return cache.entries[id] ?? null
}

export function loadEnCacheEntries() {
  return loadDiskCache().entries
}

export function isQuestionCached(id, source) {
  const cached = getCachedQuestion(id)
  if (!cached?.question || !cached?.answer) return false
  const bulletCount = source.bullets?.length ?? 0
  if ((cached.bullets?.length ?? 0) < bulletCount) return false
  if (source.tip && !cached.tip) return false
  return true
}
