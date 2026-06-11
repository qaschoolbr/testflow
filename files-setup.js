import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const UPLOAD_DIR = path.join(__dirname, 'uploads')
const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_MIME = new Set([
  'text/plain', 'text/csv', 'application/json', 'application/pdf',
  'image/png', 'image/jpeg', 'image/gif', 'image/webp',
  'application/zip', 'application/octet-stream',
])

const fileRegistry = new Map()

export function initFiles() {
  if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true })
  seedDemoFiles()
}

function seedDemoFiles() {
  const demoPath = path.join(UPLOAD_DIR, 'demo-readme.txt')
  if (!fs.existsSync(demoPath)) {
    fs.writeFileSync(demoPath, 'TestFlow Sandbox — demo file for download testing.\n')
  }
  if (!fileRegistry.has('demo-readme')) {
    registerFile({
      id: 'demo-readme',
      originalName: 'demo-readme.txt',
      storedName: 'demo-readme.txt',
      mimeType: 'text/plain',
      size: fs.statSync(demoPath).size,
      seeded: true,
    })
  }
}

function registerFile(meta) {
  fileRegistry.set(meta.id, {
    ...meta,
    uploadedAt: meta.uploadedAt || new Date().toISOString(),
  })
  return fileRegistry.get(meta.id)
}

export function getFilesMeta() {
  return {
    uploadDir: UPLOAD_DIR.replace(__dirname, '.'),
    maxFileSizeBytes: MAX_FILE_SIZE,
    allowedMimeTypes: [...ALLOWED_MIME],
    fileCount: fileRegistry.size,
    endpoints: {
      upload: 'POST /api/files/upload',
      list: 'GET /api/files/list',
      download: 'GET /api/files/:id/download',
      meta: 'GET /api/files/:id/meta',
      delete: 'DELETE /api/files/:id',
    },
  }
}

export function listFiles() {
  return [...fileRegistry.values()].map(({ id, originalName, mimeType, size, uploadedAt, seeded }) => ({
    id, originalName, mimeType, size, uploadedAt, seeded: !!seeded,
  }))
}

export function getFileMeta(id) {
  const file = fileRegistry.get(id)
  if (!file) throw new Error('File not found')
  return file
}

export function getFilePath(id) {
  const file = getFileMeta(id)
  const p = path.join(UPLOAD_DIR, file.storedName)
  if (!fs.existsSync(p)) throw new Error('File not found on disk')
  return { path: p, meta: file }
}

export function saveUploadedFile(originalName, buffer, mimeType) {
  if (buffer.length > MAX_FILE_SIZE) throw new Error(`File exceeds max size of ${MAX_FILE_SIZE} bytes`)
  if (mimeType && !ALLOWED_MIME.has(mimeType)) {
    throw new Error(`MIME type not allowed: ${mimeType}`)
  }
  const id = crypto.randomBytes(8).toString('hex')
  const ext = path.extname(originalName)
  const storedName = `${id}${ext}`
  const filePath = path.join(UPLOAD_DIR, storedName)
  fs.writeFileSync(filePath, buffer)
  return registerFile({
    id,
    originalName,
    storedName,
    mimeType: mimeType || 'application/octet-stream',
    size: buffer.length,
  })
}

export function deleteFile(id) {
  const file = fileRegistry.get(id)
  if (!file) throw new Error('File not found')
  if (file.seeded) throw new Error('Cannot delete seeded demo file')
  const p = path.join(UPLOAD_DIR, file.storedName)
  if (fs.existsSync(p)) fs.unlinkSync(p)
  fileRegistry.delete(id)
  return { deleted: id }
}

export function resetFiles() {
  for (const [id, file] of fileRegistry.entries()) {
    if (file.seeded) continue
    const p = path.join(UPLOAD_DIR, file.storedName)
    if (fs.existsSync(p)) fs.unlinkSync(p)
    fileRegistry.delete(id)
  }
  return { message: 'Non-seeded files removed', fileCount: fileRegistry.size }
}

export { UPLOAD_DIR, MAX_FILE_SIZE }
