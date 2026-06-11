import { CORE_EN } from './interviews-core-en.mjs'
import { loadEnCacheEntries } from './google-translate.mjs'
import { translateQuestion } from './translate-pt-en.mjs'

function normalizeEntry(entry) {
  return {
    question: entry.question ?? '',
    answer: entry.answer ?? '',
    bullets: [...(entry.bullets ?? [])],
    tip: entry.tip ?? '',
  }
}

export function resolveEnQuestion(item) {
  const core = CORE_EN[item.id]
  if (core) return normalizeEntry(core)

  const cached = loadEnCacheEntries()[item.id]
  if (cached?.question) return normalizeEntry(cached)

  return translateQuestion(item, {})
}
