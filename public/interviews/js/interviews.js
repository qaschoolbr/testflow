const CATEGORIES = {
  all: { label: 'Todas', testId: 'filter-all' },
  fundamentals: { label: 'Fundamentos', testId: 'filter-fundamentals' },
  manual: { label: 'Manual & Exploratório', testId: 'filter-manual' },
  automation: { label: 'Automação', testId: 'filter-automation' },
  api: { label: 'API & Backend', testId: 'filter-api' },
  cicd: { label: 'CI/CD', testId: 'filter-cicd' },
  performance: { label: 'Performance', testId: 'filter-performance' },
  security: { label: 'Segurança', testId: 'filter-security' },
  agile: { label: 'Agile & Processo', testId: 'filter-agile' },
  behavioral: { label: 'Comportamental', testId: 'filter-behavioral' },
}

const DIFFICULTY = {
  all: { label: 'Todos níveis', testId: 'diff-all' },
  junior: { label: 'Júnior', testId: 'diff-junior' },
  mid: { label: 'Pleno', testId: 'diff-mid' },
  senior: { label: 'Sênior', testId: 'diff-senior' },
}

function getCategories() {
  return typeof InterviewsLocale !== 'undefined'
    ? InterviewsLocale.getCategoriesMeta()
    : CATEGORIES
}

function getDifficulty() {
  return typeof InterviewsLocale !== 'undefined'
    ? InterviewsLocale.getDifficultyMeta()
    : DIFFICULTY
}

function localizeQuestion(item) {
  return typeof InterviewsLocale !== 'undefined'
    ? InterviewsLocale.resolveQuestion(item)
    : item
}

function uiStrings() {
  return typeof InterviewsLocale !== 'undefined'
    ? InterviewsLocale.strings()
    : { expectedAnswer: 'Resposta esperada', keyPoints: 'Pontos-chave', interviewTip: 'Dica para entrevista', emptyState: 'Nenhuma pergunta encontrada.', countFiltered: (n, t) => `${n} de ${t}`, countTotal: (t) => `${t} perguntas`, filtersPrefix: 'Filtros:', searchFilter: (q) => `busca: "${q}"`, paginationShowing: (from, to, total) => `${from}–${to} de ${total}`, paginationPage: (page, totalPages) => `Página ${page} de ${totalPages}`, paginationPrev: 'Anterior', paginationNext: 'Próxima', paginationAria: 'Paginação de perguntas', expandAll: 'Expandir todas', collapseAll: 'Recolher' }
}

const PAGE_SIZE = 10

const CATEGORY_STYLES = {
  all: { mark: 'ALL', accent: '#38bdf8' },
  fundamentals: { mark: 'FD', accent: '#0ea5e9' },
  manual: { mark: 'MN', accent: '#8b5cf6' },
  automation: { mark: 'AT', accent: '#22c55e' },
  api: { mark: 'API', accent: '#f59e0b' },
  cicd: { mark: 'CI', accent: '#6366f1' },
  performance: { mark: 'PF', accent: '#ef4444' },
  security: { mark: 'SC', accent: '#f97316' },
  agile: { mark: 'AG', accent: '#14b8a6' },
  behavioral: { mark: 'BH', accent: '#ec4899' },
}

const DIFFICULTY_STYLES = {
  all: { mark: 'ALL', accent: '#38bdf8' },
  junior: { mark: 'JR', accent: '#22c55e', tier: 1 },
  mid: { mark: 'MD', accent: '#f59e0b', tier: 2 },
  senior: { mark: 'SR', accent: '#ef4444', tier: 3 },
}

const QUESTIONS_CORE = [
  {
    id: 'fund-1',
    category: 'fundamentals',
    difficulty: 'junior',
    question: 'Qual a diferença entre QA e QC?',
    answer: 'QA (Quality Assurance) foca em processos e prevenção — garantir que qualidade seja construída ao longo do ciclo. QC (Quality Control) foca em verificação do produto — inspeção, testes e validação do que foi entregue.',
    bullets: [
      'QA: processos, padrões, treinamento, métricas, melhoria contínua',
      'QC: execução de testes, encontrar defeitos, validar requisitos',
      'Na prática, muitas empresas usam "QA" como papel que faz ambos',
    ],
    tip: 'Mencione que QA atua antes e durante o desenvolvimento; QC valida o resultado.',
  },
  {
    id: 'fund-2',
    category: 'fundamentals',
    difficulty: 'junior',
    question: 'Qual a diferença entre verificação e validação?',
    answer: 'Verificação responde "estamos construindo o produto corretamente?" — conformidade com specs e requisitos. Validação responde "estamos construindo o produto certo?" — atende às necessidades reais do usuário e do negócio.',
    bullets: [
      'Verificação: reviews, walkthroughs, testes contra requisitos documentados',
      'Validação: UAT, beta, feedback de usuário, testes exploratórios orientados a valor',
    ],
    tip: 'Use um exemplo concreto: formulário que passa em todos os testes mas não resolve o problema do usuário é verificado, não validado.',
  },
  {
    id: 'fund-3',
    category: 'fundamentals',
    difficulty: 'junior',
    question: 'Explique os tipos de teste: smoke, sanity e regressão.',
    answer: 'Smoke test é um cheque rápido de que o build é testável — funcionalidades críticas sobem. Sanity test valida uma área específica após uma correção pequena. Regressão garante que mudanças não quebraram comportamento existente.',
    bullets: [
      'Smoke: curto, bloqueia build se falhar, roda em todo deploy',
      'Sanity: focado, após hotfix ou patch',
      'Regressão: suite ampla — manual ou automatizada — antes de release',
    ],
    tip: 'Relacione smoke com pipeline de CI e regressão com suite noturna ou pré-release.',
  },
  {
    id: 'fund-4',
    category: 'fundamentals',
    difficulty: 'mid',
    question: 'O que é um bug e como você reporta um defeito de qualidade?',
    answer: 'Bug é comportamento divergente do esperado (requisito, spec ou comportamento aceito). Um bom report inclui título claro, passos para reproduzir, resultado esperado vs. atual, evidências, ambiente, severidade/prioridade e impacto no negócio.',
    bullets: [
      'Severidade: impacto técnico (crash, perda de dados)',
      'Prioridade: urgência de correção para o negócio',
      'Anexar logs, screenshots, vídeo, request/response quando aplicável',
    ],
    tip: 'Mostre que você separa severidade de prioridade — um typo visual pode ser baixa severidade mas alta prioridade em landing de marketing.',
  },
  {
    id: 'fund-5',
    category: 'fundamentals',
    difficulty: 'mid',
    question: 'Teste funcional vs. não funcional — exemplos?',
    answer: 'Testes funcionais validam o que o sistema faz (login, checkout, CRUD). Testes não funcionais validam como o sistema se comporta (performance, segurança, acessibilidade, usabilidade, confiabilidade).',
    bullets: [
      'Funcional: "Usuário consegue resetar senha?"',
      'Não funcional: "Página carrega em < 2s com 500 usuários?"',
      'Ambos são essenciais; não funcionais frequentemente exigem ferramentas especializadas',
    ],
    tip: 'Cite portais do sandbox: /perf/ para performance, /a11y/ para acessibilidade.',
  },
  {
    id: 'fund-6',
    category: 'fundamentals',
    difficulty: 'senior',
    question: 'Como você define estratégia de testes para um produto novo?',
    answer: 'Começo entendendo riscos, personas, arquitetura e cronograma. Defino escopo por camadas (unit, integração, API, E2E), critérios de entrada/saída, ambientes, dados de teste, automação vs. manual, e métricas de qualidade alinhadas ao negócio.',
    bullets: [
      'Análise de risco: o que não pode falhar?',
      'Pirâmide de testes: muitos testes rápidos na base, poucos E2E no topo',
      'Definition of Done inclui critérios de qualidade mensuráveis',
      'Revisão contínua conforme o produto amadurece',
    ],
    tip: 'Referencie risk-based testing e link com /pyramid/ e /roadmap/.',
  },
  {
    id: 'manual-1',
    category: 'manual',
    difficulty: 'junior',
    question: 'Como você escreve um caso de teste?',
    answer: 'Um caso de teste documenta pré-condições, passos, dados de entrada, resultado esperado e pós-condições. Deve ser claro, repetível e rastreável a um requisito ou user story.',
    bullets: [
      'ID único, título descritivo, prioridade',
      'Passos atômicos — um verbo por ação',
      'Resultado esperado objetivo e verificável',
      'Evitar dependência de conhecimento tribal',
    ],
    tip: 'Mencione que casos detalhados demais podem limitar exploração; balance com charters exploratórios.',
  },
  {
    id: 'manual-2',
    category: 'manual',
    difficulty: 'mid',
    question: 'O que é teste exploratório e como difere de teste ad hoc?',
    answer: 'Teste exploratório é simultaneamente aprender, projetar e executar testes — com charter, timebox e notas. Ad hoc é informal e sem estrutura. Exploratório é disciplinado e gera relatório de findings.',
    bullets: [
      'Charter: missão, escopo, riscos a investigar',
      'Session-based: timebox (ex.: 90 min) com debrief',
      'Heurísticas: CRUD, SFDPOT, tours',
    ],
    tip: 'Explique que exploratório complementa automação — encontra edge cases que scripts não cobrem.',
  },
  {
    id: 'manual-3',
    category: 'manual',
    difficulty: 'mid',
    question: 'Como você prioriza o que testar com tempo limitado?',
    answer: 'Uso testes baseados em risco: impacto no negócio × probabilidade de falha × frequência de uso. Foco em fluxos críticos, áreas alteradas recentemente, integrações frágeis e histórico de defeitos.',
    bullets: [
      'Matriz risco: alto impacto + alta probabilidade primeiro',
      'Smoke nos caminhos felizes críticos',
      'Regressão direcionada nas áreas do diff, não suite inteira cega',
    ],
    tip: 'Dê exemplo: perto de Black Friday, priorizar checkout e pagamento sobre configurações secundárias.',
  },
  {
    id: 'auto-1',
    category: 'automation',
    difficulty: 'junior',
    question: 'Por que automatizar testes? Quando NÃO automatizar?',
    answer: 'Automação dá feedback rápido e repetível, reduz regressão manual e libera QA para exploração. Não automatize o que muda muito, tem ROI baixo, depende de julgamento humano ou UI instável sem estratégia de espera.',
    bullets: [
      'Automatize: regressão estável, APIs, smoke crítico, contratos',
      'Evite: features experimentais, testes únicos, validação visual subjetiva sem baseline',
      'Automação é código — exige manutenção',
    ],
    tip: 'Cite a pirâmide: não comece automatizando só E2E frágil.',
  },
  {
    id: 'auto-2',
    category: 'automation',
    difficulty: 'mid',
    question: 'O que é Page Object Model (POM)?',
    answer: 'POM encapsula elementos e ações de uma página/tela em uma classe ou módulo. Testes chamam métodos de alto nível ("loginAsUser") em vez de seletores espalhados — reduz duplicação e facilita manutenção quando a UI muda.',
    bullets: [
      'Uma page object por tela ou componente significativo',
      'Seletores estáveis: data-testid > role > texto',
      'Não misturar asserções de negócio dentro do page object (depende do time)',
    ],
    tip: 'Mencione Cypress/Playwright support pages em /cypress/ e /playwright/.',
  },
  {
    id: 'auto-3',
    category: 'automation',
    difficulty: 'mid',
    question: 'Como escolher seletores estáveis para automação web?',
    answer: 'Priorize atributos dedicados a teste (data-testid), roles ARIA e labels acessíveis. Evite XPath frágil, classes CSS geradas e índices. Seletores devem sobreviver a refactors visuais menores.',
    bullets: [
      'data-testid: explícito, estável, recomendado pelo sandbox',
      'getByRole + name: alinha com a11y',
      'Evitar: nth-child, IDs dinâmicos, texto que muda com i18n',
    ],
    tip: 'Pratique em /web/ e /stability/ — o Flaky Lab mostra o oposto do que você quer.',
  },
  {
    id: 'auto-4',
    category: 'automation',
    difficulty: 'mid',
    question: 'O que é um teste flaky e como você lida?',
    answer: 'Teste flaky passa e falha intermitentemente sem mudança de código — geralmente por timing, dados, ambiente ou dependências externas. Tratar causa raiz: waits explícitos, isolamento de dados, retry apenas como último recurso, quarentena com ticket.',
    bullets: [
      'Nunca "só rodar de novo" sem investigar',
      'Reproduzir localmente, adicionar logs, reduzir paralelismo',
      'Métricas de flakiness no CI; bloquear merge se acima do threshold',
    ],
    tip: 'Referencie /stability/ com 8 padrões intencionais de instabilidade.',
  },
  {
    id: 'auto-5',
    category: 'automation',
    difficulty: 'senior',
    question: 'Explique a pirâmide de testes e trade-offs de cada camada.',
    answer: 'Base: muitos unit tests (rápidos, baratos, feedback local). Meio: integração/API/component. Topo: poucos E2E (lentos, frágeis, alto valor de confiança). Inverter a pirâmide (ice cream cone) gera suite lenta e instável.',
    bullets: [
      'Unit: lógica pura, mocks, ms de execução',
      'API/integração: contratos, banco, filas — bom ROI',
      'E2E: jornadas críticas do usuário — smoke + happy path',
    ],
    tip: 'Deep-link /pyramid/?layer=e2e na resposta se estiver em entrevista técnica ao vivo.',
  },
  {
    id: 'auto-6',
    category: 'automation',
    difficulty: 'senior',
    question: 'Como estruturar um framework de automação do zero?',
    answer: 'Defina camadas (specs, pages, fixtures, helpers, config), convenções de naming, gestão de dados, relatórios, integração CI, e ownership. Escolha stack alinhada ao time (Cypress, Playwright, pytest). Documente como rodar local e no pipeline.',
    bullets: [
      'Config por ambiente via env vars, nunca secrets no repo',
      'Fixtures/factories para dados determinísticos',
      'Tags para smoke vs. regressão',
      'Paralelismo e artefatos (screenshot, trace) em falha',
    ],
    tip: 'Mencione SOLID aplicado a test code — DRY sem over-abstraction.',
  },
  {
    id: 'api-1',
    category: 'api',
    difficulty: 'junior',
    question: 'Como você testa uma API REST?',
    answer: 'Valido status code, headers, schema/body, regras de negócio, autenticação, erros e edge cases. Uso Postman/Insomnia para exploração e automação com REST Assured, Supertest, requests ou Playwright API.',
    bullets: [
      'Happy path + 4xx/5xx esperados',
      'Contrato: JSON schema, campos obrigatórios',
      'Idempotência em PUT/DELETE quando aplicável',
      'Rate limit, paginação, filtros',
    ],
    tip: 'Pratique em /api/ e /contracts/ do sandbox.',
  },
  {
    id: 'api-2',
    category: 'api',
    difficulty: 'mid',
    question: 'Diferença entre testes de contrato e testes de integração?',
    answer: 'Contrato verifica que consumer e provider concordam na interface (request/response, schema) — pode ser isolado com mocks/Pact. Integração testa sistemas reais conectados (API + DB + fila) validando fluxo end-to-end técnico.',
    bullets: [
      'Contrato: detecta breaking changes cedo, rápido',
      'Integração: valida wiring real, mais lento, mais frágil',
      'Ambos se complementam na pirâmide',
    ],
    tip: 'Cite /contracts/ para consumer-driven contracts.',
  },
  {
    id: 'api-3',
    category: 'api',
    difficulty: 'mid',
    question: 'O que você verifica além do status 200?',
    answer: 'Corpo da resposta (estrutura e valores), headers (Content-Type, Cache-Control, auth), tempo de resposta, idempotência, segurança (não vazar dados sensíveis), e comportamento em payloads inválidos.',
    bullets: [
      'Negative testing: campos ausentes, tipos errados, SQL injection',
      'Boundary values: limites de paginação, strings longas',
      'Correlação com estado do banco quando necessário',
    ],
    tip: 'Mostre maturidade citando OWASP API Top 10 em cenários de segurança.',
  },
  {
    id: 'api-4',
    category: 'api',
    difficulty: 'senior',
    question: 'Como testar GraphQL vs REST?',
    answer: 'GraphQL: validar queries/mutations, erros parciais, depth/complexity limits, introspection em non-prod, variáveis tipadas. REST: recursos, verbos HTTP, status codes padronizados. GraphQL exige atenção a over-fetching e N+1 no backend.',
    bullets: [
      'GraphQL: testar schema, resolver errors, auth por field',
      'REST: HATEOAS quando aplicável, versionamento',
      'Ferramentas: Postman, GraphQL Playground, automação dedicada',
    ],
    tip: 'Sandbox tem /graphql/ para prática.',
  },
  {
    id: 'cicd-1',
    category: 'cicd',
    difficulty: 'mid',
    question: 'Qual o papel do QA em CI/CD?',
    answer: 'QA define quais testes rodam em cada estágio (PR, merge, nightly, pre-prod), quality gates, artefatos em falha, e monitora saúde da suite. Colabora com DevOps para feedback rápido sem bloquear delivery desnecessariamente.',
    bullets: [
      'PR: lint + unit + smoke API/E2E rápido',
      'Main: regressão completa ou paralelizada',
      'Deploy: smoke pós-deploy + canary checks',
    ],
    tip: 'Templates em /cicd/ — mencione cache, paralelismo e fail fast.',
  },
  {
    id: 'cicd-2',
    category: 'cicd',
    difficulty: 'mid',
    question: 'O que é um quality gate?',
    answer: 'Critérios objetivos que um build/release deve cumprir antes de avançar — ex.: 0 testes críticos falhando, cobertura mínima, 0 vulnerabilidades high, performance budget. Automatizado no pipeline quando possível.',
    bullets: [
      'Evitar gates subjetivos ("QA aprovou manualmente") como único bloqueio',
      'Diferenciar gate de PR vs. gate de produção',
      'Exceções documentadas com risk acceptance',
    ],
    tip: 'Relacione com Definition of Done da squad.',
  },
  {
    id: 'cicd-3',
    category: 'cicd',
    difficulty: 'senior',
    question: 'Como reduzir tempo de feedback no pipeline sem perder cobertura?',
    answer: 'Paralelizar por shard, rodar smoke no PR e suite completa async, test impact analysis (só testes relacionados ao diff), cache de dependências, ambientes efêmeros, e separar suites por tag.',
    bullets: [
      'Fail fast: unit antes de E2E',
      'Quarentena de testes flaky — não bloquear 40 min por 1 teste',
      'Métricas: tempo médio de pipeline, taxa de falha por estágio',
    ],
    tip: 'Mostre pensamento de engenharia, não só "rodar tudo sempre".',
  },
  {
    id: 'perf-1',
    category: 'performance',
    difficulty: 'mid',
    question: 'Quais métricas de performance você monitora?',
    answer: 'Latência (p50, p95, p99), throughput (RPS), taxa de erro, utilização de recursos (CPU, memória), e métricas de UX como LCP, FID, CLS para web. Defino SLAs/SLOs com o negócio.',
    bullets: [
      'Load test: carga esperada sustentada',
      'Stress test: ponto de ruptura',
      'Spike/soak: picos súbitos e vazamentos de memória',
    ],
    tip: 'Ferramentas: k6, JMeter, Lighthouse — prática em /perf/.',
  },
  {
    id: 'perf-2',
    category: 'performance',
    difficulty: 'senior',
    question: 'Como você planeja um teste de carga?',
    answer: 'Defino objetivos (ex.: 1000 RPS com p95 < 300ms), perfil de usuário realista, dados de teste, ambiente representativo, cenários críticos, ramp-up, critérios de sucesso/falha, e monitoramento de APM durante o teste.',
    bullets: [
      'Nunca testar só homepage — modelar jornadas reais',
      'Warm-up antes de medir',
      'Correlacionar gargalos: DB, cache, rede, código',
    ],
    tip: 'Mencione que teste de perf em ambiente minúsculo não prediz produção — comunicar limitações.',
  },
  {
    id: 'sec-1',
    category: 'security',
    difficulty: 'mid',
    question: 'Como QA contribui para segurança (sem ser pentester)?',
    answer: 'QA valida auth/authz, input validation, headers de segurança, exposure de dados sensíveis, e integra SAST/DAST no CI. Conhece OWASP Top 10 e testa cenários negativos — IDOR, injection, broken access control.',
    bullets: [
      'Testar como usuário mal-intencionado, não só happy path',
      'Verificar tokens, sessão, logout, MFA',
      'Reportar sem explorar além do necessário em prod',
    ],
    tip: 'Pratique em /security/playground.html — 8 cenários OWASP.',
  },
  {
    id: 'sec-2',
    category: 'security',
    difficulty: 'mid',
    question: 'O que é IDOR e como testar?',
    answer: 'Insecure Direct Object Reference — usuário acessa recurso de outro alterando ID na URL/body. Teste trocando IDs, tokens e contas; espere 403/404, nunca dados alheios.',
    bullets: [
      'Criar user A e user B; A tenta recurso de B',
      'GraphQL: IDs em variáveis, não confiar em obscuridade',
      'Logs não devem expor PII desnecessária',
    ],
    tip: 'Cenário idor no portal Security do sandbox.',
  },
  {
    id: 'agile-1',
    category: 'agile',
    difficulty: 'junior',
    question: 'Qual o papel do QA em uma sprint Agile?',
    answer: 'Participar de refinement (critérios de aceite testáveis), estimar esforço de teste, testar stories durante a sprint, automatizar regressão, pair com devs, e garantir DoD. QA não é "fase final" — é contínuo.',
    bullets: [
      'Three Amigos: PO, Dev, QA alinham cenários',
      'Shift-left: testes pensados antes do código pronto',
      'Demo: mostrar evidência de qualidade, não só "testei"',
    ],
    tip: 'Evite dizer "sou o gatekeeper" — prefira "habilito qualidade no time".',
  },
  {
    id: 'agile-2',
    category: 'agile',
    difficulty: 'mid',
    question: 'Como escrever critérios de aceite testáveis?',
    answer: 'Use formato Given/When/Then ou checklist objetivo. Cada critério deve ser verificável, sem ambiguidade, e cobrir happy path + erros principais. Inclua requisitos não funcionais quando relevante.',
    bullets: [
      'Ruim: "Sistema deve ser rápido"',
      'Bom: "Lista carrega em ≤ 2s com 1000 registros em staging"',
      'Incluir edge cases acordados com PO',
    ],
    tip: 'Link com /bdd/ para exemplos Gherkin no sandbox.',
  },
  {
    id: 'agile-3',
    category: 'agile',
    difficulty: 'senior',
    question: 'Como você lida com pressão para pular testes antes do release?',
    answer: 'Comunico riscos de forma factual: o que não foi testado, impacto potencial, mitigação (feature flag, rollback, monitoramento). Proponho testes mínimos baseados em risco, nunca "OK sem testar" silenciosamente. Documento decisão.',
    bullets: [
      'Risk-based: o que é inaceitável falhar?',
      'Alternativas: canary, beta, kill switch',
      'Post-release: testes exploratórios direcionados + observabilidade',
    ],
    tip: 'Entrevistadores querem maturidade e comunicação, não heroísmo.',
  },
  {
    id: 'beh-1',
    category: 'behavioral',
    difficulty: 'junior',
    question: 'Conte sobre um bug difícil que você encontrou.',
    answer: 'Use STAR: Situação (contexto do sistema), Tarefa (seu papel), Ação (como investigou — logs, bisect, repro steps), Resultado (impacto evitado, lição aprendida). Seja específico, quantifique quando possível.',
    bullets: [
      'Mostre método: hipótese → experimento → evidência',
      'Colaboração com dev/ops se aplicável',
      'O que mudou no processo depois',
    ],
    tip: 'Prepare 2–3 histórias reais antes da entrevista; evite culpar pessoas.',
  },
  {
    id: 'beh-2',
    category: 'behavioral',
    difficulty: 'mid',
    question: 'Como você lida com discordância com um desenvolvedor sobre se algo é bug?',
    answer: 'Volto aos requisitos, critérios de aceite e impacto ao usuário. Busco dados (spec, design, comportamento em prod concorrente). Discuto com respeito, escalo ao PO se necessário, documento decisão. Foco no produto, não em "ganhar".',
    bullets: [
      'Separar bug de enhancement — ambos podem ser válidos',
      'Reproduzir ao vivo ou gravar evidência',
      'Retrospectiva: specs mais claros na próxima vez',
    ],
    tip: 'Demonstrar emotional intelligence é tão importante quanto técnica.',
  },
  {
    id: 'beh-3',
    category: 'behavioral',
    difficulty: 'mid',
    question: 'Por que você quer trabalhar como QA?',
    answer: 'Conecte paixão por qualidade, impacto no usuário final, curiosidade técnica e melhoria contínua. Mencione que QA combina pensamento analítico, automação e colaboração — não é "clicar botões".',
    bullets: [
      'Exemplo genuíno: frustração com produtos mal testados que virou motivação',
      'Evolução para quality engineering / SDET se for seu caminho',
      'Alinhamento com valores da empresa pesquisada',
    ],
    tip: 'Personalize — respostas genéricas são detectadas.',
  },
  {
    id: 'beh-4',
    category: 'behavioral',
    difficulty: 'senior',
    question: 'Como você mentoria QAs júnior ou melhora qualidade no time?',
    answer: 'Pair testing, code review de testes, documentação de padrões, workshops de exploração, métricas visíveis (escape rate, flakiness), e criar ambiente seguro para perguntas. Delego com suporte, não microgerenciamento.',
    bullets: [
      'Guild/chapter de QA para compartilhar práticas',
      'Celebrar catches importantes, não só bugs em prod',
      'Roadmap de carreira alinhado a /roadmap/',
    ],
    tip: 'Para vaga sênior/lead, mostre impacto em escala de time, não só individual.',
  },
  {
    id: 'a11y-1',
    category: 'fundamentals',
    difficulty: 'mid',
    question: 'O que é teste de acessibilidade e por que QA deve se importar?',
    answer: 'Garante que pessoas com deficiência usam o produto — leitores de tela, teclado, contraste, foco. É requisito legal em muitos mercados, melhora UX para todos, e reduz risco de exclusão e litígio.',
    bullets: [
      'WCAG 2.x níveis A, AA como baseline comum',
      'Ferramentas: axe, Lighthouse, teclado-only manual',
      'Automatização detecta ~30–50% — manual é essencial',
    ],
    tip: 'Pratique /a11y/lab.html vs /a11y/fixed.html.',
  },
]

const QUESTIONS = QUESTIONS_CORE.concat(
  typeof QUESTIONS_EXTRA !== 'undefined' ? QUESTIONS_EXTRA : [],
)

let activeCategory = 'all'
let activeDifficulty = 'all'
let searchQuery = ''
let openQuestionId = null
let currentPage = 1
let pageAllExpanded = false

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function getTotalPages(count) {
  return Math.max(1, Math.ceil(count / PAGE_SIZE))
}

function findPageForQuestionId(id, filtered) {
  const index = filtered.findIndex((item) => item.id === id)
  if (index === -1) return 1
  return Math.floor(index / PAGE_SIZE) + 1
}

function clampCurrentPage(filteredCount) {
  const totalPages = getTotalPages(filteredCount)
  if (currentPage > totalPages) currentPage = totalPages
  if (currentPage < 1) currentPage = 1
  return totalPages
}

function getPageSlice(filtered) {
  clampCurrentPage(filtered.length)
  const start = (currentPage - 1) * PAGE_SIZE
  return filtered.slice(start, start + PAGE_SIZE)
}

function scrollToQuestionsList() {
  document.getElementById('questions')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function goToPage(page, { scroll = true } = {}) {
  currentPage = page
  syncUrl()
  renderQuestions()
  if (scroll) scrollToQuestionsList()
}

function getFilteredQuestions() {
  const q = searchQuery.trim().toLowerCase()
  const categories = getCategories()
  return QUESTIONS.filter((item) => {
    if (activeCategory !== 'all' && item.category !== activeCategory) return false
    if (activeDifficulty !== 'all' && item.difficulty !== activeDifficulty) return false
    if (!q) return true
    const localized = localizeQuestion(item)
    const haystack = [
      localized.question,
      localized.answer,
      localized.tip || '',
      ...(localized.bullets || []),
      categories[item.category]?.label || '',
    ].join(' ').toLowerCase()
    return haystack.includes(q)
  })
}

function getCategoryCounts() {
  const counts = { all: QUESTIONS.length }
  QUESTIONS.forEach((item) => {
    counts[item.category] = (counts[item.category] || 0) + 1
  })
  return counts
}

function getDifficultyCounts() {
  const counts = { all: QUESTIONS.length }
  QUESTIONS.forEach((item) => {
    counts[item.difficulty] = (counts[item.difficulty] || 0) + 1
  })
  return counts
}

function appendChipMark(parentBtn, key, style, filterType) {
  const mark = document.createElement('span')
  mark.setAttribute('aria-hidden', 'true')

  if (filterType === 'level' && style.tier) {
    mark.className = 'interviews-chip-mark interviews-chip-mark--tier'
    for (let i = 1; i <= 3; i += 1) {
      const bar = document.createElement('span')
      bar.className = `interviews-chip-tier-bar${i <= style.tier ? ' is-filled' : ''}`
      mark.appendChild(bar)
    }
  } else {
    mark.className = 'interviews-chip-mark'
    mark.textContent = style.mark
  }

  parentBtn.appendChild(mark)
  return mark
}

function createFilterChip({ key, label, count, isActive, filterType, datasetKey, testId, styles }) {
  const style = styles[key] || styles.all
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = `interviews-chip interviews-chip--${filterType}${key === 'all' ? ' interviews-chip--all' : ''} interviews-chip--${key}${isActive ? ' is-active' : ''}`
  btn.dataset[datasetKey] = key
  btn.dataset.testid = testId
  btn.setAttribute('aria-pressed', isActive ? 'true' : 'false')
  btn.setAttribute('aria-label', `${label}, ${count}`)
  btn.style.setProperty('--chip-accent', style.accent)

  appendChipMark(btn, key, style, filterType)

  const labelEl = document.createElement('span')
  labelEl.className = 'interviews-chip-label'
  labelEl.textContent = label

  const countEl = document.createElement('span')
  countEl.className = 'interviews-chip-count'
  countEl.textContent = String(count)
  countEl.setAttribute('aria-hidden', 'true')

  btn.append(labelEl, countEl)
  return btn
}

function getSortedCategoryEntries() {
  const categories = getCategories()
  const locale = typeof InterviewsLocale !== 'undefined' && InterviewsLocale.getLocale() === 'en' ? 'en' : 'pt-BR'
  return Object.entries(categories).sort(([keyA, metaA], [keyB, metaB]) => {
    if (keyA === 'all') return -1
    if (keyB === 'all') return 1
    return metaA.label.localeCompare(metaB.label, locale, { sensitivity: 'base' })
  })
}

function renderCategoryChips(container) {
  const counts = getCategoryCounts()
  container.replaceChildren()
  getSortedCategoryEntries().forEach(([key, meta]) => {
    container.appendChild(
      createFilterChip({
        key,
        label: meta.label,
        count: counts[key] ?? 0,
        isActive: activeCategory === key,
        filterType: 'category',
        datasetKey: 'category',
        testId: meta.testId,
        styles: CATEGORY_STYLES,
      }),
    )
  })
}

function renderDifficultyChips(container) {
  const difficulty = getDifficulty()
  const counts = getDifficultyCounts()
  container.replaceChildren()
  Object.entries(difficulty).forEach(([key, meta]) => {
    container.appendChild(
      createFilterChip({
        key,
        label: meta.label,
        count: counts[key] ?? 0,
        isActive: activeDifficulty === key,
        filterType: 'level',
        datasetKey: 'difficulty',
        testId: meta.testId,
        styles: DIFFICULTY_STYLES,
      }),
    )
  })
}

function updateToggleAllButton() {
  const btn = document.getElementById('interviews-toggle-all')
  if (!btn) return
  const s = uiStrings()
  const label = pageAllExpanded ? s.collapseAll : s.expandAll
  btn.textContent = label
  btn.setAttribute('aria-label', label)
  btn.setAttribute('aria-pressed', pageAllExpanded ? 'true' : 'false')
}

function expandCurrentPageCards() {
  getPageSlice(getFilteredQuestions()).forEach((item) => {
    const card = document.getElementById(`q-${item.id}`)
    if (!card) return
    card.classList.add('is-open')
    card.querySelector('.interview-card-trigger')?.setAttribute('aria-expanded', 'true')
  })
}

function togglePageExpansion() {
  if (pageAllExpanded) {
    pageAllExpanded = false
    openQuestionId = null
    syncUrl()
    renderQuestions()
    return
  }
  pageAllExpanded = true
  expandCurrentPageCards()
  updateToggleAllButton()
}

function resetPageExpansion() {
  pageAllExpanded = false
  updateToggleAllButton()
}

function hasActiveFilters() {
  return activeCategory !== 'all' || activeDifficulty !== 'all' || searchQuery.trim() !== ''
}

function getActiveFilterLabels() {
  const categories = getCategories()
  const difficulty = getDifficulty()
  const labels = []
  if (activeCategory !== 'all') labels.push(categories[activeCategory]?.label || activeCategory)
  if (activeDifficulty !== 'all') labels.push(difficulty[activeDifficulty]?.label || activeDifficulty)
  if (searchQuery.trim()) labels.push(uiStrings().searchFilter(searchQuery.trim()))
  return labels
}

function clearFilters() {
  activeCategory = 'all'
  activeDifficulty = 'all'
  searchQuery = ''
  openQuestionId = null
  currentPage = 1
  pageAllExpanded = false
  const searchInput = document.getElementById('interviews-search')
  if (searchInput) searchInput.value = ''
  const categoryContainer = document.getElementById('interviews-category-chips')
  const difficultyContainer = document.getElementById('interviews-difficulty-chips')
  if (categoryContainer) renderCategoryChips(categoryContainer)
  if (difficultyContainer) renderDifficultyChips(difficultyContainer)
  syncUrl()
  renderQuestions()
}

function renderPagination(filteredCount, totalPages) {
  const nav = document.getElementById('interviews-pagination')
  if (!nav) return

  nav.replaceChildren()

  if (filteredCount === 0 || totalPages <= 1) {
    nav.classList.add('is-hidden')
    return
  }

  nav.classList.remove('is-hidden')
  const s = uiStrings()
  const from = (currentPage - 1) * PAGE_SIZE + 1
  const to = Math.min(currentPage * PAGE_SIZE, filteredCount)

  const info = document.createElement('p')
  info.className = 'interviews-pagination-info'
  info.dataset.testid = 'interviews-pagination-info'
  info.innerHTML = s.paginationShowing(from, to, filteredCount)

  const controls = document.createElement('div')
  controls.className = 'interviews-pagination-controls'

  const prevBtn = document.createElement('button')
  prevBtn.type = 'button'
  prevBtn.className = 'interviews-pagination-btn'
  prevBtn.dataset.testid = 'interviews-pagination-prev'
  prevBtn.textContent = s.paginationPrev
  prevBtn.disabled = currentPage <= 1
  prevBtn.addEventListener('click', () => goToPage(currentPage - 1))

  const status = document.createElement('span')
  status.className = 'interviews-pagination-status'
  status.dataset.testid = 'interviews-pagination-status'
  status.textContent = s.paginationPage(currentPage, totalPages)

  const nextBtn = document.createElement('button')
  nextBtn.type = 'button'
  nextBtn.className = 'interviews-pagination-btn'
  nextBtn.dataset.testid = 'interviews-pagination-next'
  nextBtn.textContent = s.paginationNext
  nextBtn.disabled = currentPage >= totalPages
  nextBtn.addEventListener('click', () => goToPage(currentPage + 1))

  controls.append(prevBtn, status, nextBtn)
  nav.append(info, controls)
}

function renderQuestions() {
  const list = document.getElementById('interviews-list')
  const meta = document.getElementById('interviews-meta')
  const clearBtn = document.getElementById('interviews-clear-filters')
  const filtered = getFilteredQuestions()
  const total = QUESTIONS.length
  const totalPages = clampCurrentPage(filtered.length)
  const pageItems = getPageSlice(filtered)
  const pageOffset = (currentPage - 1) * PAGE_SIZE
  const s = uiStrings()
  const categories = getCategories()
  const difficulty = getDifficulty()

  if (meta) {
    meta.replaceChildren()
    const count = document.createElement('span')
    count.dataset.testid = 'interviews-count'
    if (hasActiveFilters() && filtered.length !== total) {
      count.innerHTML = s.countFiltered(filtered.length, total)
    } else {
      count.innerHTML = s.countTotal(total)
    }
    meta.appendChild(count)

    const labels = getActiveFilterLabels()
    if (labels.length) {
      const hint = document.createElement('span')
      hint.className = 'interviews-meta-filters'
      hint.dataset.testid = 'interviews-active-filters'
      hint.textContent = `${s.filtersPrefix} ${labels.join(' · ')}`
      meta.appendChild(hint)
    }
  }

  if (clearBtn) {
    clearBtn.classList.toggle('is-hidden', !hasActiveFilters())
  }

  list.replaceChildren()

  if (filtered.length === 0) {
    const empty = document.createElement('div')
    empty.className = 'interviews-empty'
    empty.dataset.testid = 'interviews-empty'
    empty.textContent = s.emptyState
    list.appendChild(empty)
    renderPagination(0, 1)
    return
  }

  pageItems.forEach((item, index) => {
    const localized = localizeQuestion(item)
    const isOpen = openQuestionId === item.id
    const card = document.createElement('article')
    card.className = `interview-card${isOpen ? ' is-open' : ''}${openQuestionId === item.id ? ' is-highlight' : ''}`
    card.dataset.testid = `interview-card-${item.id}`
    card.id = `q-${item.id}`

    const trigger = document.createElement('button')
    trigger.type = 'button'
    trigger.className = 'interview-card-trigger'
    trigger.dataset.testid = `interview-trigger-${item.id}`
    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
    trigger.setAttribute('aria-controls', `panel-${item.id}`)

    const num = document.createElement('span')
    num.className = 'interview-card-num'
    num.textContent = String(pageOffset + index + 1)

    const head = document.createElement('div')
    head.className = 'interview-card-head'

    const questionEl = document.createElement('p')
    questionEl.className = 'interview-card-question'
    questionEl.textContent = localized.question

    const badges = document.createElement('div')
    badges.className = 'interview-card-badges'

    const catBadge = document.createElement('span')
    catBadge.className = 'interview-badge interview-badge--category'
    catBadge.textContent = categories[item.category]?.label || item.category

    const diffBadge = document.createElement('span')
    diffBadge.className = `interview-badge interview-badge--${item.difficulty}`
    diffBadge.textContent = difficulty[item.difficulty]?.label || item.difficulty

    badges.append(catBadge, diffBadge)
    head.append(questionEl, badges)

    const chevron = document.createElement('span')
    chevron.className = 'interview-card-chevron'
    chevron.setAttribute('aria-hidden', 'true')
    chevron.textContent = '▼'

    trigger.append(num, head, chevron)

    const panel = document.createElement('div')
    panel.className = 'interview-card-panel'
    panel.id = `panel-${item.id}`
    panel.dataset.testid = `interview-panel-${item.id}`

    const answerBlock = document.createElement('div')
    answerBlock.className = 'interview-answer-block'
    const answerTitle = document.createElement('h4')
    answerTitle.textContent = s.expectedAnswer
    const answerP = document.createElement('p')
    answerP.textContent = localized.answer
    answerBlock.append(answerTitle, answerP)

    if (localized.bullets?.length) {
      const bulletsTitle = document.createElement('h4')
      bulletsTitle.textContent = s.keyPoints
      const ul = document.createElement('ul')
      localized.bullets.forEach((bullet) => {
        const li = document.createElement('li')
        li.textContent = bullet
        ul.appendChild(li)
      })
      answerBlock.append(bulletsTitle, ul)
    }

    if (localized.tip) {
      const tip = document.createElement('div')
      tip.className = 'interview-tip'
      tip.dataset.testid = `interview-tip-${item.id}`
      tip.innerHTML = `<strong>${escapeHtml(s.interviewTip)}:</strong> ${escapeHtml(localized.tip)}`
      answerBlock.appendChild(tip)
    }

    panel.appendChild(answerBlock)
    card.append(trigger, panel)
    list.appendChild(card)

    trigger.addEventListener('click', () => {
      pageAllExpanded = false
      openQuestionId = isOpen ? null : item.id
      syncUrl()
      renderQuestions()
      if (!isOpen) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      }
    })
  })

  renderPagination(filtered.length, totalPages)
  if (pageAllExpanded) {
    requestAnimationFrame(() => expandCurrentPageCards())
  }
  updateToggleAllButton()
}

function syncUrl() {
  const params = new URLSearchParams()
  if (typeof InterviewsLocale !== 'undefined' && InterviewsLocale.getLocale() === 'pt') {
    params.set('lang', 'pt')
  }
  if (activeCategory !== 'all') params.set('category', activeCategory)
  if (activeDifficulty !== 'all') params.set('level', activeDifficulty)
  if (openQuestionId) params.set('q', openQuestionId)
  if (searchQuery.trim()) params.set('search', searchQuery.trim())
  if (currentPage > 1) params.set('page', String(currentPage))
  const qs = params.toString()
  const next = `${window.location.pathname}${qs ? `?${qs}` : ''}`
  window.history.replaceState(null, '', next)
}

function readUrlParams() {
  const params = new URLSearchParams(window.location.search)
  const lang = params.get('lang')
  if (typeof InterviewsLocale !== 'undefined' && (lang === 'en' || lang === 'pt')) {
    InterviewsLocale.setLocale(lang, { skipStorage: true })
  }
  const category = params.get('category')
  const level = params.get('level')
  const q = params.get('q')
  const search = params.get('search')
  const pageParam = parseInt(params.get('page'), 10)
  const categories = getCategories()
  const difficulty = getDifficulty()
  if (category && categories[category]) activeCategory = category
  if (level && difficulty[level]) activeDifficulty = level
  if (search) searchQuery = search
  if (q && QUESTIONS.some((item) => item.id === q)) openQuestionId = q

  const filtered = getFilteredQuestions()
  if (openQuestionId) {
    currentPage = findPageForQuestionId(openQuestionId, filtered)
  } else if (Number.isFinite(pageParam) && pageParam > 0) {
    currentPage = pageParam
    clampCurrentPage(filtered.length)
  }
}

function switchLocale() {
  if (typeof InterviewsLocale === 'undefined') return
  InterviewsLocale.toggleLocale()
  InterviewsLocale.applyStaticText()
  updateToggleAllButton()
  const categoryContainer = document.getElementById('interviews-category-chips')
  const difficultyContainer = document.getElementById('interviews-difficulty-chips')
  renderCategoryChips(categoryContainer)
  renderDifficultyChips(difficultyContainer)
  syncUrl()
  renderQuestions()
}

function initInterviews() {
  if (typeof QUESTIONS_EN !== 'undefined' && typeof InterviewsLocale !== 'undefined') {
    InterviewsLocale.setEnQuestions(QUESTIONS_EN)
  }
  if (typeof InterviewsLocale !== 'undefined') {
    InterviewsLocale.applyStaticText()
  }

  readUrlParams()

  const categoryContainer = document.getElementById('interviews-category-chips')
  const difficultyContainer = document.getElementById('interviews-difficulty-chips')
  const searchInput = document.getElementById('interviews-search')
  const toggleAllBtn = document.getElementById('interviews-toggle-all')
  const clearFiltersBtn = document.getElementById('interviews-clear-filters')
  const langToggle = document.getElementById('interviews-lang-toggle')

  langToggle?.addEventListener('click', switchLocale)
  toggleAllBtn?.addEventListener('click', togglePageExpansion)

  renderCategoryChips(categoryContainer)
  renderDifficultyChips(difficultyContainer)

  clearFiltersBtn?.addEventListener('click', clearFilters)

  if (searchInput) {
    searchInput.value = searchQuery
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value
      currentPage = 1
      pageAllExpanded = false
      syncUrl()
      renderQuestions()
    })
  }

  categoryContainer?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-category]')
    if (!btn) return
    activeCategory = btn.dataset.category
    currentPage = 1
    pageAllExpanded = false
    renderCategoryChips(categoryContainer)
    syncUrl()
    renderQuestions()
  })

  difficultyContainer?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-difficulty]')
    if (!btn) return
    activeDifficulty = btn.dataset.difficulty
    currentPage = 1
    pageAllExpanded = false
    renderDifficultyChips(difficultyContainer)
    syncUrl()
    renderQuestions()
  })

  renderQuestions()

  if (openQuestionId) {
    requestAnimationFrame(() => {
      document.getElementById(`q-${openQuestionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  const statTotal = document.querySelector('[data-stat-total]')
  if (statTotal) statTotal.textContent = String(QUESTIONS.length)

  const statCategories = document.querySelector('[data-stat-categories]')
  if (statCategories) statCategories.textContent = String(Object.keys(CATEGORIES).length - 1)

  const heroBadgeCount = document.querySelector('[data-testid="interviews-hero-badge-count"]')
  if (heroBadgeCount) {
    const s = typeof InterviewsLocale !== 'undefined' ? InterviewsLocale.strings() : null
    heroBadgeCount.textContent = s?.heroBadgeCount ?? `${QUESTIONS.length} questions`
  }
}

document.addEventListener('DOMContentLoaded', initInterviews)
window.updateInterviewsToggleAllButton = updateToggleAllButton
