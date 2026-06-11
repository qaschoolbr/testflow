import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const root = path.join(__dirname, '..')

const CATEGORIES = {
  fundamentals: 'Fundamentos',
  manual: 'Manual & Exploratório',
  automation: 'Automação',
  api: 'API & Backend',
  cicd: 'CI/CD',
  performance: 'Performance',
  security: 'Segurança',
  agile: 'Agile & Processo',
  behavioral: 'Comportamental',
}

const DIFFICULTY = {
  junior: 'Júnior',
  mid: 'Pleno',
  senior: 'Sênior',
}

const CATEGORY_ORDER = [
  'fundamentals',
  'manual',
  'automation',
  'api',
  'cicd',
  'performance',
  'security',
  'agile',
  'behavioral',
]

function loadQuestions() {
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

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|')
}

function formatQuestion(item, index) {
  const cat = CATEGORIES[item.category] || item.category
  const level = DIFFICULTY[item.difficulty] || item.difficulty

  const lines = [
    `<a id="${item.id}"></a>`,
    `### ${index}. ${item.question}`,
    '',
    `| Campo | Valor |`,
    `| --- | --- |`,
    `| **ID** | \`${item.id}\` |`,
    `| **Categoria** | ${cat} |`,
    `| **Nível** | ${level} |`,
    `| **Portal** | [\`/interviews/?q=${item.id}\`](/interviews/?q=${item.id}) |`,
    '',
    '**Resposta esperada**',
    '',
    escapeMd(item.answer),
    '',
  ]

  if (item.bullets?.length) {
    lines.push('**Pontos-chave**', '')
    item.bullets.forEach((bullet) => lines.push(`- ${escapeMd(bullet)}`))
    lines.push('')
  }

  if (item.tip) {
    lines.push('**Dica para entrevista**', '', escapeMd(item.tip), '')
  }

  lines.push('---', '')
  return lines.join('\n')
}

function buildMarkdown(questions) {
  const generatedAt = new Date().toISOString().slice(0, 10)
  const byCategory = Object.fromEntries(CATEGORY_ORDER.map((key) => [key, []]))
  questions.forEach((q) => {
    if (byCategory[q.category]) byCategory[q.category].push(q)
  })

  const lines = [
    '# QA Interview Prep — Banco de Perguntas',
    '',
    `> **${questions.length} perguntas** para preparação de entrevistas de QA (Manual, Automação, API, CI/CD, Performance, Segurança, Agile e Comportamental).`,
    `> Conteúdo espelhado do portal interativo [\`/interviews/\`](/interviews/).`,
    `> Gerado em **${generatedAt}** via \`scripts/generate-interviews-markdown.mjs\`.`,
    '',
    '## Como usar',
    '',
    '- Estude por **categoria** ou **nível** usando o índice abaixo.',
    '- Cada pergunta inclui resposta esperada, pontos-chave e dica para impressionar o entrevistador.',
    '- No portal web, use deep-links como `?q=fund-1`, `?category=automation` ou `?level=senior`.',
    '',
    '## Índice por categoria',
    '',
  ]

  CATEGORY_ORDER.forEach((key) => {
    const items = byCategory[key]
    if (!items.length) return
    const label = CATEGORIES[key]
    lines.push(`- [${label} (${items.length})](#${slugify(label)})`)
  })

  lines.push('', '## Resumo por nível', '', '| Nível | Quantidade |', '| --- | ---: |')
  ;['junior', 'mid', 'senior'].forEach((level) => {
    const count = questions.filter((q) => q.difficulty === level).length
    lines.push(`| ${DIFFICULTY[level]} | ${count} |`)
  })

  lines.push('', '---', '')

  CATEGORY_ORDER.forEach((key) => {
    const items = byCategory[key]
    if (!items.length) return
    const label = CATEGORIES[key]
    lines.push(`## ${label}`, '')
    items.forEach((item, i) => {
      lines.push(formatQuestion(item, i + 1))
    })
  })

  lines.push(
    '## Licença e compartilhamento',
    '',
    'Material de estudo do **Automation Sandbox**. Você pode compartilhar este arquivo com atribuição ao projeto.',
    '',
  )

  return `${lines.join('\n')}\n`
}

function main() {
  const questions = loadQuestions()
  const markdown = buildMarkdown(questions)
  const outPath = path.join(root, 'public/interviews/QA-INTERVIEW-PREP.md')
  fs.writeFileSync(outPath, markdown, 'utf8')
  console.log(`Wrote ${questions.length} questions to ${outPath}`)
  console.log(`Size: ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`)
}

main()
