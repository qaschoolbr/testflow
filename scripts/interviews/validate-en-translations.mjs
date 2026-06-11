import { loadQuestions } from './interviews-load.mjs'
import { resolveEnQuestion } from './resolve-en-question.mjs'

const PT_WORDS =
  /\b(você|voce|como|qual|quando|por que|teste|testes|cenário|cenários|requisito|requisitos|defeito|defeitos|validação|validacao|qualidade|ferramenta|ferramentas|estratégia|estrategia|prática|pratica|explique|descreva|diferença|diferenca|matriz|ambiente|execução|execucao|modelos|definem|níveis|niveis|maturidade|buscar|vagas)\b/i

const ALLOWED_ACCENTED =
  /\b(cliché|café|résumé|naïve|façade|piñata|touché|voilà|crème|brûlée)\b/i

function inspectQuestion(item) {
  const en = resolveEnQuestion(item)
  const parts = [en.question, en.answer, ...(en.bullets ?? []), en.tip]
  const text = parts.join(' ')
  const issues = []
  if (PT_WORDS.test(text)) issues.push('pt-words')

  const stripped = text.replace(ALLOWED_ACCENTED, '')
  if (/[áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]/.test(stripped)) {
    issues.push('diacritics')
  }

  return { id: item.id, issues, question: en.question }
}

function main() {
  const questions = loadQuestions()
  const flagged = questions.map(inspectQuestion).filter((x) => x.issues.length)

  console.log(`Total: ${questions.length}`)
  console.log(`Flagged: ${flagged.length}`)
  if (flagged.length) {
    console.log('\nSample issues:')
    for (const row of flagged.slice(0, 15)) {
      console.log(`  ${row.id} [${row.issues.join(', ')}]: ${row.question.slice(0, 90)}`)
    }
  }

  if (flagged.length > 0) {
    process.exitCode = 1
  }
}

main()
