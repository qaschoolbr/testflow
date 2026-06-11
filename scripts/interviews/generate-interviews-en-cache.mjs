import { loadQuestions } from './interviews-load.mjs'
import { CORE_EN } from './interviews-core-en.mjs'
import { getCachedQuestion, isQuestionCached, translateAndPersist } from './google-translate.mjs'

async function translateQuestionEntry(item) {
  if (isQuestionCached(item.id, item)) {
    return getCachedQuestion(item.id)
  }

  await translateAndPersist(item.id, 'question', item.question)
  await translateAndPersist(item.id, 'answer', item.answer)

  for (let i = 0; i < (item.bullets ?? []).length; i += 1) {
    await translateAndPersist(item.id, `bullet:${i}`, item.bullets[i])
  }

  if (item.tip) {
    await translateAndPersist(item.id, 'tip', item.tip)
  }

  return getCachedQuestion(item.id)
}

async function main() {
  const questions = loadQuestions()
  const toTranslate = questions.filter((q) => !CORE_EN[q.id])
  let done = 0
  const skipped = questions.length - toTranslate.length

  console.log(`Translating ${toTranslate.length} questions (${skipped} core overrides skipped)...`)

  for (const item of toTranslate) {
    if (isQuestionCached(item.id, item)) {
      done += 1
      continue
    }

    await translateQuestionEntry(item)
    done += 1
    console.log(`  [${done}/${toTranslate.length}] ${item.id}`)
  }

  console.log(`Done. Cache covers ${toTranslate.length} questions (+ ${skipped} core EN overrides).`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
