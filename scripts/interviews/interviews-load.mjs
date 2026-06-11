import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '../..')

export function loadQuestions() {
  const corePath = path.join(root, 'public/interviews/js/interviews.js')
  const extraPath = path.join(root, 'public/interviews/js/interviews-questions-extra.js')

  const coreSource = fs.readFileSync(corePath, 'utf8')
  const coreMatch = coreSource.match(/const QUESTIONS_CORE = (\[[\s\S]*?\n\])\n\nconst QUESTIONS/)
  if (!coreMatch) throw new Error('Could not parse QUESTIONS_CORE from interviews.js')

  let QUESTIONS_CORE
  // eslint-disable-next-line no-eval
  eval(`QUESTIONS_CORE = ${coreMatch[1]}`)

  const extraSource = fs.readFileSync(extraPath, 'utf8')
  const extraMatch = extraSource.match(/const QUESTIONS_EXTRA = (\[[\s\S]*\])\s*$/)
  if (!extraMatch) throw new Error('Could not parse QUESTIONS_EXTRA from interviews-questions-extra.js')

  const QUESTIONS_EXTRA = JSON.parse(extraMatch[1])
  return [...QUESTIONS_CORE, ...QUESTIONS_EXTRA]
}

export { root }
