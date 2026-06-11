import fs from 'fs'
import path from 'path'
import { loadQuestions, root } from './interviews-load.mjs'
import { resolveEnQuestion } from './resolve-en-question.mjs'

const LOCALES = {
  pt: {
    filename: 'QA-INTERVIEW-PREP.md',
    title: '# QA Interview Prep — Banco de Perguntas',
    intro: (n) => `> **TestFlow** (QA School) — ${n} perguntas para preparação de entrevistas de QA (Manual, Automação, API, CI/CD, Performance, Segurança, Agile e Comportamental).`,
    portalNote: '> Conteúdo espelhado do portal interativo [`/interviews/`](/interviews/) · [`/interviews/?lang=en`](/interviews/?lang=en) para English.',
    howToTitle: '## Como usar',
    howTo: [
      '- Estude por **categoria** ou **nível** usando o índice abaixo.',
      '- Cada pergunta inclui resposta esperada, pontos-chave e dica para impressionar o entrevistador.',
      '- No portal web, use deep-links como `?q=fund-1`, `?category=automation`, `?level=senior` ou `?lang=en`.',
    ],
    indexTitle: '## Índice por categoria',
    levelSummaryTitle: '## Resumo por nível',
    levelHeader: 'Nível',
    countHeader: 'Quantidade',
    fieldHeader: 'Campo',
    valueHeader: 'Valor',
    categoryField: 'Categoria',
    levelField: 'Nível',
    portalField: 'Portal',
    expectedAnswer: '**Resposta esperada**',
    keyPoints: '**Pontos-chave**',
    interviewTip: '**Dica para entrevista**',
    licenseTitle: '## Licença e compartilhamento',
    license: 'Material de estudo do **TestFlow** ([QA School](https://github.com/qaschoolbr/testflow)). Você pode compartilhar este arquivo com atribuição ao projeto.',
    categories: {
      fundamentals: 'Fundamentos',
      manual: 'Manual & Exploratório',
      automation: 'Automação',
      api: 'API & Backend',
      cicd: 'CI/CD',
      performance: 'Performance',
      security: 'Segurança',
      agile: 'Agile & Processo',
      behavioral: 'Comportamental',
    },
    difficulty: { junior: 'Júnior', mid: 'Pleno', senior: 'Sênior' },
  },
  en: {
    filename: 'QA-INTERVIEW-PREP-EN.md',
    title: '# QA Interview Prep — Question Bank (English)',
    intro: (n) => `> **TestFlow** (QA School) — ${n} questions for QA interview preparation (Manual, Automation, API, CI/CD, Performance, Security, Agile, and Behavioral).`,
    portalNote: '> Mirrors the interactive portal [`/interviews/?lang=en`](/interviews/?lang=en) · [Portuguese version](QA-INTERVIEW-PREP.md).',
    howToTitle: '## How to use',
    howTo: [
      '- Study by **category** or **level** using the index below.',
      '- Each question includes an expected answer, key points, and an interview tip.',
      '- On the web portal, use deep-links like `?q=fund-1`, `?category=automation`, `?level=senior`, or `?lang=pt`.',
    ],
    indexTitle: '## Index by category',
    levelSummaryTitle: '## Summary by level',
    levelHeader: 'Level',
    countHeader: 'Count',
    fieldHeader: 'Field',
    valueHeader: 'Value',
    categoryField: 'Category',
    levelField: 'Level',
    portalField: 'Portal',
    expectedAnswer: '**Expected answer**',
    keyPoints: '**Key points**',
    interviewTip: '**Interview tip**',
    licenseTitle: '## License and sharing',
    license: 'Study material from **TestFlow** ([QA School](https://github.com/qaschoolbr/testflow)). You may share this file with attribution to the project.',
    categories: {
      fundamentals: 'Fundamentals',
      manual: 'Manual & Exploratory',
      automation: 'Automation',
      api: 'API & Backend',
      cicd: 'CI/CD',
      performance: 'Performance',
      security: 'Security',
      agile: 'Agile & Process',
      behavioral: 'Behavioral',
    },
    difficulty: { junior: 'Junior', mid: 'Mid-level', senior: 'Senior' },
  },
}

const CATEGORY_ORDER = [
  'fundamentals', 'manual', 'automation', 'api', 'cicd', 'performance', 'security', 'agile', 'behavioral',
]

function slugify(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

function escapeMd(text) {
  return String(text).replace(/\|/g, '\\|')
}

function localizeQuestion(item, locale) {
  if (locale === 'pt') return item
  return { ...item, ...resolveEnQuestion(item) }
}

function formatQuestion(item, index, locale) {
  const L = LOCALES[locale]
  const cat = L.categories[item.category] || item.category
  const level = L.difficulty[item.difficulty] || item.difficulty
  const portalLink = locale === 'en'
    ? `/interviews/?lang=en&q=${item.id}`
    : `/interviews/?q=${item.id}`

  const lines = [
    `<a id="${item.id}"></a>`,
    `### ${index}. ${item.question}`,
    '',
    `| ${L.fieldHeader} | ${L.valueHeader} |`,
    `| --- | --- |`,
    `| **ID** | \`${item.id}\` |`,
    `| **${L.categoryField}** | ${cat} |`,
    `| **${L.levelField}** | ${level} |`,
    `| **${L.portalField}** | [\`${portalLink}\`](${portalLink}) |`,
    '',
    L.expectedAnswer,
    '',
    escapeMd(item.answer),
    '',
  ]

  if (item.bullets?.length) {
    lines.push(L.keyPoints, '')
    item.bullets.forEach((bullet) => lines.push(`- ${escapeMd(bullet)}`))
    lines.push('')
  }

  if (item.tip) {
    lines.push(L.interviewTip, '', escapeMd(item.tip), '')
  }

  lines.push('---', '')
  return lines.join('\n')
}

function buildMarkdown(questions, locale) {
  const L = LOCALES[locale]
  const generatedAt = new Date().toISOString().slice(0, 10)
  const localized = questions.map((q) => localizeQuestion(q, locale))
  const byCategory = Object.fromEntries(CATEGORY_ORDER.map((key) => [key, []]))
  localized.forEach((q) => {
    if (byCategory[q.category]) byCategory[q.category].push(q)
  })

  const lines = [
    L.title,
    '',
    L.intro(localized.length),
    L.portalNote,
    `> Generated on **${generatedAt}** via \`scripts/interviews/generate-interviews-markdown.mjs\`.`,
    '',
    L.howToTitle,
    '',
    ...L.howTo,
    '',
    L.indexTitle,
    '',
  ]

  CATEGORY_ORDER.forEach((key) => {
    const items = byCategory[key]
    if (!items.length) return
    const label = L.categories[key]
    lines.push(`- [${label} (${items.length})](#${slugify(label)})`)
  })

  lines.push('', L.levelSummaryTitle, '', `| ${L.levelHeader} | ${L.countHeader} |`, '| --- | ---: |')
  ;['junior', 'mid', 'senior'].forEach((level) => {
    const count = localized.filter((q) => q.difficulty === level).length
    lines.push(`| ${L.difficulty[level]} | ${count} |`)
  })

  lines.push('', '---', '')

  CATEGORY_ORDER.forEach((key) => {
    const items = byCategory[key]
    if (!items.length) return
    lines.push(`## ${L.categories[key]}`, '')
    items.forEach((item, i) => lines.push(formatQuestion(item, i + 1, locale)))
  })

  lines.push(L.licenseTitle, '', L.license, '')
  return `${lines.join('\n')}\n`
}

function main() {
  const questions = loadQuestions()
  for (const locale of ['pt', 'en']) {
    const markdown = buildMarkdown(questions, locale)
    const outPath = path.join(root, 'public/interviews', LOCALES[locale].filename)
    fs.writeFileSync(outPath, markdown, 'utf8')
    console.log(`Wrote ${questions.length} questions (${locale}) to ${outPath}`)
    console.log(`Size: ${(fs.statSync(outPath).size / 1024).toFixed(1)} KB`)
  }
}

main()
