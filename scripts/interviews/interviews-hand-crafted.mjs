export const HAND_CRAFTED = [
  {
    "id": "fund-7",
    "category": "fundamentals",
    "difficulty": "junior",
    "question": "O que é um caso de teste positivo e negativo?",
    "answer": "Caso positivo valida o comportamento esperado com dados válidos (happy path). Caso negativo valida como o sistema reage a entradas inválidas, limites ou condições de erro — mensagens, códigos e integridade dos dados.",
    "bullets": [
      "Positivo: login com credenciais corretas",
      "Negativo: senha errada, campos vazios, SQL injection",
      "Ambos são obrigatórios para cobertura real"
    ],
    "tip": "Dê exemplo de boundary: idade 0, -1, 150 para campo numérico."
  },
  {
    "id": "fund-8",
    "category": "fundamentals",
    "difficulty": "junior",
    "question": "O que significa SDLC e onde QA se encaixa?",
    "answer": "SDLC (Software Development Life Cycle) descreve fases do software: requisitos, design, implementação, teste, deploy, manutenção. QA participa em todas — não só na fase de teste — com shift-left e validação contínua.",
    "bullets": [
      "Shift-left: QA no refinement e design reviews",
      "Testes em cada sprint, não só no final",
      "Feedback loop com produção e incidentes"
    ],
    "tip": "Mencione que QA moderno é quality engineer, não gatekeeper final."
  },
  {
    "id": "fund-9",
    "category": "fundamentals",
    "difficulty": "junior",
    "question": "Qual a diferença entre defect, bug e incident?",
    "answer": "Defect/bug é falha no software detectada antes ou durante testes. Incident é evento em produção que impacta usuários — pode ser causado por bug não detectado ou por configuração/infra.",
    "bullets": [
      "Bug: desvio do esperado em ambiente controlado",
      "Incident: outage, degradação, perda parcial em prod",
      "Post-mortem liga incidentes a gaps de teste"
    ],
    "tip": "Use métrica escape rate: bugs em prod vs. capturados em QA."
  },
  {
    "id": "fund-10",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "Explique equivalence partitioning e boundary value analysis.",
    "answer": "Particionamento de equivalência divide inputs em classes que o sistema trata igual — teste um representante por classe. Análise de valor limite foca nos edges (min, max, min-1, max+1) onde bugs frequentemente aparecem.",
    "bullets": [
      "Campo 1–100: classes inválida (<1), válida (1–100), inválida (>100)",
      "Limites: 0, 1, 100, 101",
      "Reduz combinações sem perder cobertura crítica"
    ],
    "tip": "Combine com tabela de decisão para regras complexas."
  },
  {
    "id": "fund-11",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "O que é rastreabilidade de requisitos (traceability matrix)?",
    "answer": "Matriz que liga requisitos/user stories a casos de teste e resultados. Garante que todo requisito foi testado e que cada teste tem propósito — essencial para auditorias e releases regulados.",
    "bullets": [
      "Colunas: req ID, caso de teste, status, evidência",
      "Identifica requisitos sem cobertura",
      "Facilita impact analysis quando req muda"
    ],
    "tip": "Ferramentas: Jira + Zephyr, TestRail, Xray — ou planilha em times pequenos."
  },
  {
    "id": "fund-12",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "Teste estático vs. dinâmico — exemplos?",
    "answer": "Estático analisa artefatos sem executar código: reviews de requisitos, design, código, checklists. Dinâmico executa o software: manual, automação, performance. Ambos complementam — estático é barato e cedo.",
    "bullets": [
      "Estático: walkthrough de user story, code review",
      "Dinâmico: E2E, API, unit com execução",
      "Estático encontra ambiguidade antes de codar"
    ],
    "tip": "Cite três amigos como forma de teste estático colaborativo."
  },
  {
    "id": "fund-13",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "O que é test data management e por que importa?",
    "answer": "Gestão de dados de teste garante ambientes com dados consistentes, repetíveis e seguros — sem PII real. Inclui factories, seed scripts, anonymization e refresh de ambientes.",
    "bullets": [
      "Dados determinísticos evitam flaky tests",
      "Nunca copiar prod sem mascarar PII",
      "Fixtures por cenário: user admin, user bloqueado, carrinho vazio"
    ],
    "tip": "Mencione /shop/ e factories no sandbox para checkout flows."
  },
  {
    "id": "fund-14",
    "category": "fundamentals",
    "difficulty": "senior",
    "question": "Como você mede qualidade de testes (não só cobertura de código)?",
    "answer": "Cobertura de código mede linhas executadas, não qualidade. Métricas úteis: defect escape rate, flakiness, tempo de feedback, cobertura de requisitos críticos, mutation score, e eficácia de testes (bugs encontrados por área).",
    "bullets": [
      "Coverage ≠ confidence — 100% lines pode não testar edge cases",
      "Mutation testing avalia se asserts são fracos",
      "Escape rate por severidade orienta investimento"
    ],
    "tip": "Evite otimizar só por % coverage — entrevistadores valorizam pensamento crítico."
  },
  {
    "id": "fund-15",
    "category": "fundamentals",
    "difficulty": "senior",
    "question": "Shift-left vs. shift-right — o que são?",
    "answer": "Shift-left move testes e qualidade para fases mais cedo (design, PR, unit local). Shift-right estende validação em produção: monitoramento, feature flags, canary, chaos engineering, synthetic checks.",
    "bullets": [
      "Left: prevenir defeitos cedo — mais barato",
      "Right: observabilidade e testes em prod controlados",
      "QA moderno opera nos dois extremos"
    ],
    "tip": "Exemplo shift-right: smoke sintético pós-deploy a cada 5 min."
  },
  {
    "id": "fund-16",
    "category": "fundamentals",
    "difficulty": "junior",
    "question": "O que é ambiente de teste e quais tipos existem?",
    "answer": "Ambiente isolado onde o software roda para validação. Tipos comuns: dev (instável), QA/staging (espelha prod), UAT (usuários de negócio), pre-prod, prod (smoke limitado). Cada um tem propósito e dados diferentes.",
    "bullets": [
      "Staging deve ser o mais próximo possível de prod",
      "Dados sintéticos em QA; nunca secrets de prod",
      "Config via env vars — mesmo build, configs diferentes"
    ],
    "tip": "Explique que bug \"só em prod\" muitas vezes é diferença de ambiente/dados."
  },
  {
    "id": "fund-17",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "O que é regression testing e quando executá-lo?",
    "answer": "Regressão verifica que mudanças não quebraram funcionalidade existente. Roda após bugfix, refactor, dependency upgrade, merge para main e antes de release. Pode ser manual direcionado ou suite automatizada.",
    "bullets": [
      "Full regression: antes de major release",
      "Partial: áreas impactadas pelo diff",
      "Automatize o core; manual para áreas novas"
    ],
    "tip": "Relacione com test impact analysis para otimizar tempo."
  },
  {
    "id": "fund-18",
    "category": "fundamentals",
    "difficulty": "senior",
    "question": "Como você avalia build vs. buy para ferramentas de teste?",
    "answer": "Critérios: custo total (licença + manutenção), curva de aprendizado do time, integração CI, suporte a stack (web, mobile, API), vendor lock-in, comunidade e requisitos de compliance. POC com critérios objetivos antes de decidir.",
    "bullets": [
      "Playwright vs. Cypress vs. Selenium — fit por contexto",
      "Open source vs. SaaS (BrowserStack, Sauce Labs)",
      "ROI: tempo economizado vs. custo de ownership"
    ],
    "tip": "Mostre que você já comparou ferramentas na prática, não só leu blog posts."
  },
  {
    "id": "manual-4",
    "category": "manual",
    "difficulty": "junior",
    "question": "O que é um checklist de teste?",
    "answer": "Lista de verificações rápidas para uma funcionalidade ou release — menos detalhado que caso de teste, mais ágil. Útil para smoke, sanity e exploração guiada.",
    "bullets": [
      "Itens curtos e verificáveis",
      "Bom para releases frequentes",
      "Complementa casos formais, não substitui regressão crítica"
    ],
    "tip": "Exemplo: checklist de login — campos, validação, lockout, redirect."
  },
  {
    "id": "manual-5",
    "category": "manual",
    "difficulty": "junior",
    "question": "Como você documenta evidências de teste?",
    "answer": "Screenshots, gravações, logs, HAR files, request/response, timestamps e build version. Evidência deve permitir que outra pessoa reproduza ou entenda o resultado sem você presente.",
    "bullets": [
      "Anexar ao ticket Jira/Azure DevOps",
      "Nomear arquivos com data + cenário",
      "Vídeo curto > dezenas de screenshots"
    ],
    "tip": "Mencione ferramentas: Loom, ShareX, browser DevTools."
  },
  {
    "id": "manual-6",
    "category": "manual",
    "difficulty": "mid",
    "question": "O que são heurísticas de teste (ex.: SFDPOT, CRUD)?",
    "answer": "Mnemônicos que guiam exploração sistemática. SFDPOT: Structure, Function, Data, Platform, Operations, Time. CRUD: Create, Read, Update, Delete. Tours (FedEx, landmark) exploram áreas específicas da UI.",
    "bullets": [
      "Heurísticas não são scripts — são lentes",
      "James Bach e Cem Kaner popularizaram no contexto ágil",
      "Combinar 2–3 heurísticas por session"
    ],
    "tip": "Mostre que exploração tem método, não é \"clicar aleatório\"."
  },
  {
    "id": "manual-7",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como conduzir uma session de teste exploratório?",
    "answer": "Defina charter (missão, escopo, riscos), timebox (60–90 min), execute com notas contínuas, debrief ao final com findings, cobertura alcançada e follow-ups.",
    "bullets": [
      "Charter: \"Explorar checkout com cupom inválido e edge cases de frete\"",
      "Notas: o que testou, o que não testou, suspeitas",
      "Debrief com PO/dev se findings críticos"
    ],
    "tip": "Session-based test management (SBTM) é termo reconhecido internacionalmente."
  },
  {
    "id": "manual-8",
    "category": "manual",
    "difficulty": "mid",
    "question": "O que é pairwise testing?",
    "answer": "Técnica combinatória que testa pares de variáveis em vez de todas as combinações — reduz explosão combinatória mantendo boa detecção de bugs de interação.",
    "bullets": [
      "Ex.: browser × OS × idioma — ferramentas geram pares",
      "Não substitui testes de regras de negócio específicas",
      "PICT, AllPairs são geradores comuns"
    ],
    "tip": "Use quando muitas configurações independentes existem."
  },
  {
    "id": "manual-9",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como testar localização (i18n) manualmente?",
    "answer": "Validar strings traduzidas, formatos de data/moeda/número, layout com textos longos (alemão), RTL se aplicável, pluralização e fallback de idioma.",
    "bullets": [
      "Trocar locale no app ou header Accept-Language",
      "Pseudo-localização detecta strings hardcoded",
      "Pratique em /i18n/ do sandbox"
    ],
    "tip": "Bug comum: concatenação \"Hello \" + name quebra em idiomas com ordem diferente."
  },
  {
    "id": "manual-10",
    "category": "manual",
    "difficulty": "senior",
    "question": "Como montar uma estratégia de teste exploratório para release?",
    "answer": "Mapear áreas de risco do diff, alocar charters por tester, timebox paralelo, consolidar findings em triage, priorizar retest de fixes. Complementa automação — não compete.",
    "bullets": [
      "Risco × mudança recente × histórico de bugs",
      "Charters rotativos para evitar viés",
      "Métricas: findings por hora, severidade, áreas descobertas"
    ],
    "tip": "Para release crítico, combine tour guiado + exploração livre."
  },
  {
    "id": "manual-11",
    "category": "manual",
    "difficulty": "junior",
    "question": "O que é UAT e qual o papel do QA?",
    "answer": "User Acceptance Testing valida que o sistema atende necessidades de negócio — conduzido por usuários finais ou PO. QA facilita ambiente, dados, scripts de apoio, triagem de feedback e regressão pós-ajustes.",
    "bullets": [
      "UAT ≠ QA funcional — perspectiva diferente",
      "QA prepara cenários realistas de negócio",
      "Documentar sign-off formal"
    ],
    "tip": "QA não \"aprova\" sozinho em UAT — usuário de negócio assina."
  },
  {
    "id": "manual-12",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como testar compatibilidade cross-browser?",
    "answer": "Defina matriz suportada (Chrome, Firefox, Safari, Edge × versões). Priorize fluxos críticos. Use BrowserStack/Sauce para coverage; manual para Safari/iOS real quando possível.",
    "bullets": [
      "CSS/JS diferenças, date pickers, file upload",
      "Mobile viewport + desktop",
      "Automação multi-browser: Playwright projects"
    ],
    "tip": "Não teste todos os browsers para todo cenário — risk-based matrix."
  },
  {
    "id": "manual-13",
    "category": "manual",
    "difficulty": "mid",
    "question": "O que é error guessing?",
    "answer": "Técnica baseada em experiência para antecipar onde o software falha — campos nulos, divisão por zero, concorrência, timeout, double submit. Complementa técnicas formais.",
    "bullets": [
      "Histórico de bugs da área informa palpites",
      "Lista de \"coisas que sempre quebram\": paginação, sort, upload",
      "Experiente ≠ ad hoc — documente cenários descobertos"
    ],
    "tip": "Converta bons palpites em casos automatizados depois."
  },
  {
    "id": "manual-14",
    "category": "manual",
    "difficulty": "senior",
    "question": "Como validar requisitos antes de testar?",
    "answer": "Review de user stories: critérios testáveis, completude, consistência, dependências, NFRs. Questionar ambiguidades no refinement — mais barato que bug tardio.",
    "bullets": [
      "INVEST para stories",
      "Perguntas: \"O que acontece se…?\", \"Qual mensagem de erro?\"",
      "Prototipar casos negativos cedo"
    ],
    "tip": "QA proativo no refinement é diferencial em entrevistas."
  },
  {
    "id": "manual-15",
    "category": "manual",
    "difficulty": "senior",
    "question": "Como balancear documentação vs. velocidade em Agile?",
    "answer": "Documente o mínimo valioso: critérios de aceite, casos críticos, charters exploratórios resumidos, automação como documentação viva. Evite planos de teste de 100 páginas que ninguém lê.",
    "bullets": [
      "Living documentation: BDD features, README de testes",
      "Confluence/wiki para decisões de qualidade",
      "Retrospectiva ajusta nível de doc"
    ],
    "tip": "Automação bem nomeada substitui centenas de casos manuais repetitivos."
  },
  {
    "id": "auto-7",
    "category": "automation",
    "difficulty": "junior",
    "question": "Qual a diferença entre Cypress e Selenium?",
    "answer": "Cypress roda in-browser com API fluente, auto-wait, time travel — ideal para apps web modernos, mas limitado a JS e mesma origin em alguns casos. Selenium WebDriver é multi-linguagem, multi-browser, padrão W3C — mais flexível, mais verboso.",
    "bullets": [
      "Cypress: DX excelente, debug fácil, component testing",
      "Selenium: Grid, mobile via Appium, legado enterprise",
      "Playwright compete em ambos os mundos hoje"
    ],
    "tip": "Sandbox tem /cypress/ e /playwright/ — cite experiência real."
  },
  {
    "id": "auto-8",
    "category": "automation",
    "difficulty": "junior",
    "question": "O que é um fixture em testes automatizados?",
    "answer": "Dado ou estado preparado antes do teste — usuário logado, produto no carrinho, mock de API. Garante isolamento e repetibilidade. Setup/teardown ou hooks beforeEach/afterEach.",
    "bullets": [
      "Fixture ≠ hardcode no teste",
      "Factory pattern para criar entidades",
      "Limpar estado após teste — DB, cache, cookies"
    ],
    "tip": "Cypress cy.fixture() e Playwright test fixtures são exemplos."
  },
  {
    "id": "auto-9",
    "category": "automation",
    "difficulty": "junior",
    "question": "O que significa headless browser?",
    "answer": "Browser sem UI gráfica — usado em CI para velocidade e servidores sem display. Chromium, Firefox e WebKit têm modo headless. Comportamento deve ser igual ao headed; exceções existem (PDF, alguns codecs).",
    "bullets": [
      "CI roda headless por padrão",
      "Debug local: headed + slowMo",
      "Screenshots/traces compensam falta de UI"
    ],
    "tip": "Se teste passa headed e falha headless, investigue timing/viewport."
  },
  {
    "id": "auto-10",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como mockar APIs em testes E2E?",
    "answer": "Interceptar requests (cy.intercept, page.route) e retornar respostas controladas — isola frontend, acelera testes, simula erros. Cuidado: mock excessivo vira teste de mock, não integração.",
    "bullets": [
      "Mock: cenários de erro 500, timeout, payload edge",
      "Stub parcial: só endpoints instáveis",
      "Contract tests validam API real separadamente"
    ],
    "tip": "Padrão: E2E com mock leve + suite API sem mock."
  },
  {
    "id": "auto-11",
    "category": "automation",
    "difficulty": "mid",
    "question": "O que é data-driven testing?",
    "answer": "Mesmo teste executado com múltiplos conjuntos de dados — CSV, JSON, parametrized tests. Reduz duplicação e aumenta cobertura de combinações.",
    "bullets": [
      "pytest.mark.parametrize, JUnit @Parameterized",
      "Separar dados do código do teste",
      "Tag cenários negativos explicitamente"
    ],
    "tip": "Exemplo: login válido, senha errada, user locked, campos vazios — um test, 4 rows."
  },
  {
    "id": "auto-12",
    "category": "automation",
    "difficulty": "mid",
    "question": "Explicit wait vs. implicit wait vs. fluent wait?",
    "answer": "Implicit: timeout global do driver para encontrar elemento. Explicit: espera condição específica (clickable, visible). Fluent: polling com intervalo e ignore exceptions. Prefer explicit/ auto-wait frameworks modernos.",
    "bullets": [
      "Selenium: WebDriverWait + ExpectedConditions",
      "Playwright/Cypress: auto-retry built-in",
      "Evite Thread.sleep — causa flaky ou suite lenta"
    ],
    "tip": "Flaky Lab em /stability/ demonstra waits errados."
  },
  {
    "id": "auto-13",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como organizar tags/annotations para suites?",
    "answer": "Tags categorizam testes: @smoke, @regression, @api, @slow. CI filtra por tag — smoke no PR, regressão nightly. Convenção documentada e enforced no code review.",
    "bullets": [
      "Smoke: < 10 min, caminhos críticos",
      "Regressão: completa, paralelizada",
      "Quarantine tag para flaky em investigação"
    ],
    "tip": "Cypress grep, Playwright grep, pytest markers — mesmo conceito."
  },
  {
    "id": "auto-14",
    "category": "automation",
    "difficulty": "mid",
    "question": "O que é visual regression testing?",
    "answer": "Compara screenshots baseline vs. atual — detecta mudanças visuais não intencionais. Ferramentas: Percy, Applitools, BackstopJS, Playwright snapshot.",
    "bullets": [
      "Baseline aprovada manualmente na primeira run",
      "Falsos positivos: fonts, animações, ads — estabilize",
      "Pratique em /visual/ do sandbox"
    ],
    "tip": "Não substitui teste funcional — complementa para UI estável."
  },
  {
    "id": "auto-15",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como fazer testes de componente (component testing)?",
    "answer": "Testa componente isolado com props/state controlados — mais rápido que E2E, mais real que unit puro. Cypress Component Testing, Playwright CT, Storybook + testes.",
    "bullets": [
      "Ideal para design system e forms complexos",
      "Mock de context/providers na montagem",
      "A11y check por componente"
    ],
    "tip": "Pirâmide: component tests no meio, entre unit e E2E."
  },
  {
    "id": "auto-16",
    "category": "automation",
    "difficulty": "mid",
    "question": "O que é test parallelization e sharding?",
    "answer": "Executar testes em paralelo em múltiplos workers/machines. Sharding divide suite em chunks por tempo ou count — reduz pipeline de 40 min para 8 min.",
    "bullets": [
      "Isolamento de dados obrigatório — senão race conditions",
      "Cypress Cloud, Playwright sharding, pytest-xdist",
      "Balancear shards por duração, não só count"
    ],
    "tip": "Métrica: tempo do shard mais lento define pipeline."
  },
  {
    "id": "auto-17",
    "category": "automation",
    "difficulty": "senior",
    "question": "Como implementar retry inteligente no CI?",
    "answer": "Retry só em CI, limitado (1–2x), com log e quarentena se persistir. Nunca retry silencioso infinito — mascara flakiness. Separar infra flake de test flake.",
    "bullets": [
      "pytest-rerunfailures, Cypress retries",
      "Após N falhas consecutivas → quarantine issue",
      "Retry não substitui fix"
    ],
    "tip": "Entrevistadores penalizam \"só aumentei retry para 5\"."
  },
  {
    "id": "auto-18",
    "category": "automation",
    "difficulty": "senior",
    "question": "Design patterns além de Page Object?",
    "answer": "Facade (fluxos de alto nível), Factory (dados/usuários), Singleton (config), Strategy (drivers diferentes), Screenplay (tasks/questions — Serenity BDD). Escolha conforme complexidade.",
    "bullets": [
      "Screenplay escala melhor em suites grandes",
      "Evite God Object page com 500 linhas",
      "Composition over inheritance"
    ],
    "tip": "Mencione quando POM ficou pequeno demais e você evoluiu."
  },
  {
    "id": "auto-19",
    "category": "automation",
    "difficulty": "senior",
    "question": "Como testar aplicações com feature flags?",
    "answer": "Parametrize testes por flag on/off, use API de flags ou env vars, valide ambos os caminhos, teste transição e rollback. Documente combinações críticas.",
    "bullets": [
      "LaunchDarkly, Unleash — override em test env",
      "Matriz: flag A × flag B para interações",
      "Smoke em prod com flag canary"
    ],
    "tip": "Flag off esquecido em teste causa falso verde."
  },
  {
    "id": "auto-20",
    "category": "automation",
    "difficulty": "junior",
    "question": "O que é assert/expectation em teste?",
    "answer": "Verificação do resultado — assert.equal, expect(x).toBe(y). Assert falha = teste falha. Boas práticas: um conceito por teste, mensagens claras, assert específico (not just truthy).",
    "bullets": [
      "Arrange-Act-Assert (AAA) pattern",
      "Soft asserts em relatórios longos (com cautela)",
      "Evitar assert sem mensagem em suites grandes"
    ],
    "tip": "Explique AAA com exemplo de login."
  },
  {
    "id": "auto-21",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como integrar automação com BDD (Cucumber/Gherkin)?",
    "answer": "Features em linguagem natural, step definitions ligam aos passos automatizados. Living documentation se Gherkin é mantido. Risco: scenarios muito UI-detailed ficam frágeis.",
    "bullets": [
      "Given/When/Then colaborativo com PO",
      "Step reuse sem duplicação",
      "Pratique em /bdd/ do sandbox"
    ],
    "tip": "BDD é colaboração, não só ferramenta Cucumber."
  },
  {
    "id": "auto-22",
    "category": "automation",
    "difficulty": "mid",
    "question": "Playwright vs. Cypress — quando escolher cada um?",
    "answer": "Playwright: multi-tab, multi-browser, API nativa, mobile emulation, paralelo free. Cypress: DX, time travel, ecossistema — excelente para SPAs. Ambos são válidos; escolha por stack e necessidades.",
    "bullets": [
      "Playwright: cross-browser CI sem custo extra",
      "Cypress: real-time reload, Component Testing maduro",
      "POC de 1 sprint antes de padronizar"
    ],
    "tip": "Mostre que conhece trade-offs, não fanboy de uma ferramenta."
  },
  {
    "id": "auto-23",
    "category": "automation",
    "difficulty": "senior",
    "question": "Como versionar e manter testes como código de produção?",
    "answer": "PR review, lint, naming conventions, CI obrigatório, ownership por squad, deletar testes obsoletos, refactor regular. Test debt acumula como tech debt.",
    "bullets": [
      "Testes no mesmo repo (monorepo) ou repo dedicado",
      "CODEOWNERS para área crítica",
      "Métricas: skipped tests, TODO count"
    ],
    "tip": "Cite exemplo onde deletou testes redundantes e suite ficou mais rápida."
  },
  {
    "id": "auto-24",
    "category": "automation",
    "difficulty": "senior",
    "question": "O que é test impact analysis?",
    "answer": "Mapeia mudanças de código (diff) para testes relevantes — roda subset em PR em vez de suite inteira. Ferramentas: Launchable, pytest-testmon, custom com coverage map.",
    "bullets": [
      "Requer mapeamento código ↔ testes confiável",
      "Fallback: smoke full se mapping incerto",
      "Ganho enorme em monorepos"
    ],
    "tip": "Complementa sharding — não substitui regressão periódica full."
  },
  {
    "id": "auto-25",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como testar upload e download de arquivos?",
    "answer": "Upload: input file ou setInputFiles (Playwright). Download: esperar evento download, validar nome/tamanho/conteúdo. Testar tipos inválidos, tamanho limite, vírus scan se aplicável.",
    "bullets": [
      "Temp dir limpo a cada teste",
      "Pratique em /files/ do sandbox",
      "Headless suporta download em tmp"
    ],
    "tip": "Edge case: upload simultâneo, cancel mid-upload."
  },
  {
    "id": "auto-26",
    "category": "automation",
    "difficulty": "junior",
    "question": "O que é CI em relação à automação de testes?",
    "answer": "Continuous Integration executa testes automatizados a cada commit/PR — feedback rápido, previne merge de código quebrado. Automação sem CI perde metade do valor.",
    "bullets": [
      "GitHub Actions, GitLab CI, Jenkins, CircleCI",
      "Pipeline as code: YAML versionado",
      "Artefatos: report, screenshot, video on failure"
    ],
    "tip": "Templates em /cicd/ do sandbox."
  },
  {
    "id": "api-5",
    "category": "api",
    "difficulty": "junior",
    "question": "O que são métodos HTTP e quando usar cada um?",
    "answer": "GET (ler), POST (criar), PUT (substituir), PATCH (atualizar parcial), DELETE (remover). HEAD/OPTIONS para metadados e CORS. Status codes indicam resultado.",
    "bullets": [
      "GET idempotente e safe",
      "POST não idempotente — cuidado com retry",
      "PUT vs PATCH: semântica de substituição vs parcial"
    ],
    "tip": "Teste método errado — POST em endpoint GET-only deve falhar."
  },
  {
    "id": "api-6",
    "category": "api",
    "difficulty": "junior",
    "question": "O que é JSON Schema validation?",
    "answer": "Schema define estrutura esperada do JSON — tipos, campos obrigatórios, enums. Validar response contra schema detecta breaking changes silenciosos.",
    "bullets": [
      "Ferramentas: ajv, Postman test scripts",
      "Integrar no CI para contract stability",
      "Pratique em /contracts/"
    ],
    "tip": "Schema versionado junto com API."
  },
  {
    "id": "api-7",
    "category": "api",
    "difficulty": "mid",
    "question": "Como testar autenticação OAuth 2.0 / JWT?",
    "answer": "Fluxos: client credentials, authorization code, refresh token. Validar token expirado, scope insuficiente, tampered signature, alg none attack. Nunca logar tokens completos.",
    "bullets": [
      "Sandbox /oauth/ para prática",
      "Testar 401 vs 403 corretamente",
      "Clock skew em exp claim"
    ],
    "tip": "Diferencie auth (quem é) de authz (o que pode fazer)."
  },
  {
    "id": "api-8",
    "category": "api",
    "difficulty": "mid",
    "question": "O que é idempotência em APIs e como testar?",
    "answer": "Mesma request repetida produz mesmo efeito — PUT/DELETE devem ser idempotentes. POST geralmente não. Teste double-submit, retry de rede, duplicate keys.",
    "bullets": [
      "Payment APIs: idempotency-key header",
      "Segundo POST igual não deve criar duplicata",
      "Logs devem mostrar deduplication"
    ],
    "tip": "Bug clássico: double charge por retry sem idempotency."
  },
  {
    "id": "api-9",
    "category": "api",
    "difficulty": "mid",
    "question": "Como testar paginação, filtros e ordenação?",
    "answer": "Validar page/size defaults, limites max, total count, links next/prev, filtros combinados, sort asc/desc, empty results, invalid params (400).",
    "bullets": [
      "Boundary: page=0, size=0, size=99999",
      "Sort injection se sort field vem do client",
      "Consistência entre pages — item não duplica"
    ],
    "tip": "Performance: paginação grande não deve timeout."
  },
  {
    "id": "api-10",
    "category": "api",
    "difficulty": "mid",
    "question": "O que é consumer-driven contract testing (Pact)?",
    "answer": "Consumer define expectativas; provider verifica que atende — detecta breaking changes antes da integração. Roda isolado, rápido, versionado.",
    "bullets": [
      "Pact Broker centraliza contratos",
      "Provider verification no CI do backend",
      "Sandbox /contracts/ demonstra fluxo"
    ],
    "tip": "Complementa E2E — não substitui teste de integração real periódico."
  },
  {
    "id": "api-11",
    "category": "api",
    "difficulty": "senior",
    "question": "Como testar mensageria/eventos (Kafka, RabbitMQ)?",
    "answer": "Publicar evento, consumir e validar payload, ordering, retry, DLQ, idempotência do consumer. Testcontainers para broker real em CI.",
    "bullets": [
      "Sandbox /kafka/ para cenários",
      "Schema registry para Avro/Protobuf",
      "Chaos: consumer down, replay"
    ],
    "tip": "Teste async exige waits/polling — não sleep fixo."
  },
  {
    "id": "api-12",
    "category": "api",
    "difficulty": "senior",
    "question": "Estratégia de teste para microserviços?",
    "answer": "Unit por serviço, contract entre pares, integração seletiva, poucos E2E de jornada. Service virtualization para dependências instáveis. Observabilidade correlaciona trace IDs.",
    "bullets": [
      "Test pyramid por serviço + contract layer",
      "Ambiente efêmero com docker-compose",
      "Evitar E2E frágil cobrindo 15 serviços"
    ],
    "tip": "Mencione trace ID nos logs para debug de falha E2E."
  },
  {
    "id": "api-13",
    "category": "api",
    "difficulty": "junior",
    "question": "O que é Postman Collection e Newman?",
    "answer": "Collection agrupa requests, tests e variáveis. Newman executa collection via CLI — integra CI. Scripts de test em JavaScript por request.",
    "bullets": [
      "Environment variables: dev, staging",
      "Pre-request scripts para auth dinâmica",
      "Relatório HTML no pipeline"
    ],
    "tip": "Postman para exploração; código (Supertest) para manutenção longa."
  },
  {
    "id": "api-14",
    "category": "api",
    "difficulty": "mid",
    "question": "Como testar rate limiting e throttling?",
    "answer": "Enviar requests acima do limite, validar 429, headers Retry-After, reset window, comportamento por API key vs IP.",
    "bullets": [
      "Load tool ou script loop",
      "Verificar que legit user não bloqueia others",
      "Graceful degradation"
    ],
    "tip": "Segurança + performance — OWASP API4 Unrestricted Resource Consumption."
  },
  {
    "id": "api-15",
    "category": "api",
    "difficulty": "mid",
    "question": "REST vs gRPC — diferenças para QA?",
    "answer": "REST: JSON/HTTP, legível, Postman-friendly. gRPC: protobuf binário, streaming, performance — exige ferramentas específicas (grpcurl, BloomRPC). Testar ambos: schema, status, deadlines.",
    "bullets": [
      "gRPC: strong typing via .proto",
      "Error codes diferentes de HTTP",
      "Contract testing também aplica"
    ],
    "tip": "Mostre curiosidade se não usou gRPC — como aprenderia."
  },
  {
    "id": "api-16",
    "category": "api",
    "difficulty": "senior",
    "question": "Como validar integridade de dados em API + DB?",
    "answer": "Após POST, query DB confirma registro. Validar transações, rollback em erro, constraints, soft delete vs hard delete, timestamps.",
    "bullets": [
      "Testcontainers PostgreSQL em CI",
      "Sandbox /mongodb/ para NoSQL",
      "Nunca testar contra prod DB"
    ],
    "tip": "API retorna 201 mas DB inconsistente = bug crítico de confiança."
  },
  {
    "id": "cicd-4",
    "category": "cicd",
    "difficulty": "junior",
    "question": "O que é pipeline de CI?",
    "answer": "Sequência automatizada ao push/PR: checkout, install, lint, build, test, artifact. Feedback em minutos. Falha bloqueia merge se configurado.",
    "bullets": [
      "Stages: build → test → deploy",
      "YAML versionado no repo",
      "Badges no README mostram saúde"
    ],
    "tip": "Explique pipeline que você já usou (GitHub Actions, etc.)."
  },
  {
    "id": "cicd-5",
    "category": "cicd",
    "difficulty": "junior",
    "question": "O que é artefato de teste em CI?",
    "answer": "Outputs salvos quando testes rodam: JUnit XML, HTML report, screenshots, videos, traces, coverage. Essenciais para debug de falhas intermitentes no CI.",
    "bullets": [
      "Upload on failure sempre",
      "Retenção 7–30 dias",
      "JUnit parser integra com GitHub Checks"
    ],
    "tip": "Sem artefato, debug de CI flake é adivinhação."
  },
  {
    "id": "cicd-6",
    "category": "cicd",
    "difficulty": "mid",
    "question": "Como configurar smoke tests no deploy?",
    "answer": "Suite mínima pós-deploy em staging/prod: health check, login, transação crítica. Falha dispara rollback ou alerta. Roda contra URL real com credenciais de teste.",
    "bullets": [
      "Separar smoke de regressão completa",
      "Synthetic monitoring contínuo",
      "Feature flag off se smoke falha"
    ],
    "tip": "Smoke em prod com dados de teste isolados — nunca afetar clientes."
  },
  {
    "id": "cicd-7",
    "category": "cicd",
    "difficulty": "mid",
    "question": "O que é CD (Continuous Deployment) vs Continuous Delivery?",
    "answer": "Continuous Delivery: software sempre deployável, deploy manual ou aprovado. Continuous Deployment: todo commit que passa pipeline vai automaticamente para prod. QA define confiança nos gates.",
    "bullets": [
      "Delivery: botão de release humano",
      "Deployment: fully automated",
      "Feature flags reduzem risco em CD"
    ],
    "tip": "Mencione qual modelo a empresa usa e como QA se adapta."
  },
  {
    "id": "cicd-8",
    "category": "cicd",
    "difficulty": "mid",
    "question": "Como lidar com secrets no CI?",
    "answer": "Secrets em vault/GitHub Secrets — nunca no código ou logs. Rotate regularmente. Testes usam credenciais de sandbox. Masking nos logs do CI.",
    "bullets": [
      "OIDC para cloud sem static keys",
      "Separate secrets por ambiente",
      "Scan repo com gitleaks/trufflehog"
    ],
    "tip": "QA deve reportar secret exposto — responsabilidade compartilhada."
  },
  {
    "id": "cicd-9",
    "category": "cicd",
    "difficulty": "mid",
    "question": "O que é matrix build em GitHub Actions?",
    "answer": "Executa job com múltiplas combinações — ex.: Node 18/20 × OS ubuntu/windows. Garante compatibilidade cross-platform.",
    "bullets": [
      "fail-fast: false para ver todas combinações",
      "Cache por matrix leg",
      "Shard tests dentro de cada leg"
    ],
    "tip": "Matrix grande aumenta custo CI — seja intencional."
  },
  {
    "id": "cicd-10",
    "category": "cicd",
    "difficulty": "senior",
    "question": "Como implementar deployment gates com testes?",
    "answer": "Stages sequenciais: unit → integration → E2E staging → manual approval (opcional) → prod smoke. Quality metrics (coverage delta, vuln scan) como gates.",
    "bullets": [
      "Canary: 5% traffic + monitor error rate",
      "Blue-green: switch instant rollback",
      "DORA metrics: deployment frequency, MTTR"
    ],
    "tip": "Relacionar gates com risk appetite do negócio."
  },
  {
    "id": "cicd-11",
    "category": "cicd",
    "difficulty": "senior",
    "question": "Estratégia de testes em monorepo?",
    "answer": "Affected detection (só testa pacotes alterados), cache agressivo, shared fixtures, contract entre packages. Ferramentas: Nx, Turborepo, Bazel.",
    "bullets": [
      "Path filters no CI trigger",
      "Shared lint/test config",
      "Evitar run all on every PR"
    ],
    "tip": "Monorepo sem otimização = pipeline de 2 horas."
  },
  {
    "id": "cicd-12",
    "category": "cicd",
    "difficulty": "mid",
    "question": "O que é flaky test quarantine no pipeline?",
    "answer": "Testes instáveis movidos para job separado que não bloqueia merge — enquanto investiga fix. Ticket obrigatório com owner e SLA.",
    "bullets": [
      "Quarantine ≠ delete",
      "Métrica: % quarantined trending down",
      "Re-enable após fix verificado"
    ],
    "tip": "Política clara evita quarantine virar lixeira."
  },
  {
    "id": "cicd-13",
    "category": "cicd",
    "difficulty": "junior",
    "question": "O que faz um linter no pipeline?",
    "answer": "Analisa código estaticamente — ESLint, Prettier, style violations. Falha rápida antes de testes caros. Shift-left de qualidade.",
    "bullets": [
      "Lint roda em segundos",
      "Pre-commit hook + CI",
      "Test code também deve ter lint"
    ],
    "tip": "Lint failing no PR é feedback mais rápido que E2E."
  },
  {
    "id": "perf-3",
    "category": "performance",
    "difficulty": "junior",
    "question": "O que é load testing?",
    "answer": "Simula carga esperada de usuários/requests para validar comportamento sob uso normal. Mede latência, throughput, erros — baseline antes de releases grandes.",
    "bullets": [
      "k6, JMeter, Gatling",
      "Pratique em /perf/",
      "Ambiente representativo"
    ],
    "tip": "Diferencie load (esperado) de stress (além do limite)."
  },
  {
    "id": "perf-4",
    "category": "performance",
    "difficulty": "junior",
    "question": "O que é stress testing?",
    "answer": "Empurra sistema além da carga normal até falhar — encontra ponto de ruptura, degradação graceful, recovery. Responde \"quantos usuários até cair?\".",
    "bullets": [
      "Ramp-up agressivo",
      "Monitor CPU, memória, connections",
      "Documentar comportamento na falha"
    ],
    "tip": "Negócio quer saber capacidade máxima para Black Friday."
  },
  {
    "id": "perf-5",
    "category": "performance",
    "difficulty": "mid",
    "question": "O que são SLI, SLO e SLA?",
    "answer": "SLI: métrica medida (latência p99). SLO: target interno (p99 < 300ms). SLA: compromisso contratual com penalidade. QA alinha testes de perf com SLOs.",
    "bullets": [
      "Error budget: margem antes de violar SLO",
      "Perf tests validam SLO em staging",
      "Synthetic checks monitoram SLO em prod"
    ],
    "tip": "Mostre que pensa em negócio, não só RPS."
  },
  {
    "id": "perf-6",
    "category": "performance",
    "difficulty": "mid",
    "question": "Como identificar gargalo em teste de performance?",
    "answer": "Correlacionar métricas: se CPU baixa mas latência alta → DB ou rede. APM traces, slow query log, connection pool exhaustion. Teste uma variável por vez.",
    "bullets": [
      "Gargalos comuns: N+1 queries, cache miss, lock",
      "Flame graphs para CPU",
      "Network waterfall para frontend"
    ],
    "tip": "Não otimize antes de medir — profiling first."
  },
  {
    "id": "perf-7",
    "category": "performance",
    "difficulty": "mid",
    "question": "O que é soak/endurance testing?",
    "answer": "Carga sustentada por horas/dias — detecta memory leaks, connection leaks, disk fill, cache degradation. Complementa load de curta duração.",
    "bullets": [
      "Rodar overnight em staging",
      "Monitor heap growth",
      "Especialmente importante para microserviços long-running"
    ],
    "tip": "Leak sutil só aparece após 8+ horas."
  },
  {
    "id": "perf-8",
    "category": "performance",
    "difficulty": "mid",
    "question": "Core Web Vitals — o que QA deve validar?",
    "answer": "LCP (loading), INP (interactivity), CLS (visual stability). Lighthouse CI no pipeline, RUM em prod. Budgets por página crítica.",
    "bullets": [
      "LCP < 2.5s good threshold",
      "Testar mobile throttling",
      "Regressão perf frontend como teste funcional"
    ],
    "tip": "Performance é requisito não funcional testável."
  },
  {
    "id": "perf-9",
    "category": "performance",
    "difficulty": "senior",
    "question": "Como evitar que teste de carga cause incident?",
    "answer": "Rodar só em ambiente dedicado, rate limit conhecido, avisar ops, dados sintéticos, horário acordado, kill switch. Nunca apontar load tool para prod sem autorização.",
    "bullets": [
      "Staging com paridade de infra",
      "Gradual ramp-up",
      "Monitoramento em tempo real durante teste"
    ],
    "tip": "História real de load em prod acidental impressiona mal — evite."
  },
  {
    "id": "perf-10",
    "category": "performance",
    "difficulty": "senior",
    "question": "Capacity planning com dados de performance?",
    "answer": "Extrapolar: se 100 VUs = 200 RPS com p95 100ms, quantos servers para 2000 RPS? Incluir headroom 30%, custo, auto-scaling triggers.",
    "bullets": [
      "Resultados de load test alimentam infra",
      "Re-test após major architecture change",
      "Documentar assumptions"
    ],
    "tip": "QA entrega dados; infra decide scaling — colaboração."
  },
  {
    "id": "perf-11",
    "category": "performance",
    "difficulty": "mid",
    "question": "O que é spike testing?",
    "answer": "Aumento súbito de carga — simula viral traffic, flash sale, DDoS-like pattern. Valida auto-scale e recovery.",
    "bullets": [
      "0 → max VUs em segundos",
      "Observar cold start, queue backlog",
      "Comparar com gradual ramp"
    ],
    "tip": "Black Friday é spike, não load gradual."
  },
  {
    "id": "perf-12",
    "category": "performance",
    "difficulty": "junior",
    "question": "Frontend vs backend performance — diferença para QA?",
    "answer": "Frontend: bundle size, render, assets, CDN, CWV. Backend: query time, cache, API latency, throughput. Ambos afetam UX — teste na camada certa.",
    "bullets": [
      "DevTools Network tab para frontend",
      "APM para backend",
      "N+1 é backend; CLS é frontend"
    ],
    "tip": "Bug \"lento\" precisa diagnóstico de camada antes de fix."
  },
  {
    "id": "sec-3",
    "category": "security",
    "difficulty": "junior",
    "question": "O que é OWASP Top 10?",
    "answer": "Lista das vulnerabilidades web mais críticas — injection, broken auth, XSS, etc. QA deve conhecer para testes negativos básicos, mesmo sem ser security engineer.",
    "bullets": [
      "Atualizada periodicamente (2021/2025)",
      "Sandbox /security/playground.html",
      "Integrar checks no CI com SAST/DAST"
    ],
    "tip": "Cite 2–3 itens relevantes ao contexto da vaga."
  },
  {
    "id": "sec-4",
    "category": "security",
    "difficulty": "junior",
    "question": "O que é XSS e como testar superficialmente?",
    "answer": "Cross-Site Scripting — script malicioso injetado e executado no browser da vítima. Teste inputs com <script>alert(1)</script>, validar encoding/escape.",
    "bullets": [
      "Stored vs reflected vs DOM XSS",
      "Content-Security-Policy mitiga",
      "Não testar XSS em prod real"
    ],
    "tip": "Playground XSS no portal Security."
  },
  {
    "id": "sec-5",
    "category": "security",
    "difficulty": "mid",
    "question": "O que é SQL injection e como QA testa?",
    "answer": "Input malicioso manipula query SQL. Teste payloads clássicos em forms/params — expectativa: sanitização, parameterized queries, erro genérico (não stack trace).",
    "bullets": [
      "' OR '1'='1",
      "UNION SELECT",
      "Error message não expõe schema"
    ],
    "tip": "Somente em ambiente autorizado — unauthorized testing é ilegal."
  },
  {
    "id": "sec-6",
    "category": "security",
    "difficulty": "mid",
    "question": "Diferença entre autenticação e autorização?",
    "answer": "Autenticação: provar identidade (login). Autorização: o que identidade pode acessar (roles, permissions). Testar ambos — user comum não acessa admin API.",
    "bullets": [
      "401 Unauthorized vs 403 Forbidden",
      "Test matrix: role × resource × action",
      "Privilege escalation é bug crítico"
    ],
    "tip": "Confundir 401/403 em teste indica spec mal entendida."
  },
  {
    "id": "sec-7",
    "category": "security",
    "difficulty": "mid",
    "question": "O que é SAST e DAST?",
    "answer": "SAST: análise estática do código-fonte — roda no CI cedo. DAST: teste dinâmico contra app running — simula atacante. QA integra ambos no pipeline e triage findings.",
    "bullets": [
      "SAST: SonarQube, Semgrep",
      "DAST: OWASP ZAP, Burp (com autorização)",
      "False positives exigem triage humano"
    ],
    "tip": "QA não precisa ser expert — precisa saber escalar e retestar."
  },
  {
    "id": "sec-8",
    "category": "security",
    "difficulty": "mid",
    "question": "Como testar logout e gestão de sessão?",
    "answer": "Logout invalida token/sessão — request subsequente falha. Timeout por inatividade, concurrent sessions, secure/httpOnly cookies, CSRF token rotation.",
    "bullets": [
      "Back button após logout",
      "Session fixation attack scenario",
      "JWT blacklist ou short expiry"
    ],
    "tip": "MFA flow em /mfa/ do sandbox."
  },
  {
    "id": "sec-9",
    "category": "security",
    "difficulty": "senior",
    "question": "Security testing em pipeline — o que automatizar?",
    "answer": "Dependency scan (Snyk, Dependabot), SAST, secret scan, DAST smoke em staging, container scan. Block merge on critical CVE com SLA de fix.",
    "bullets": [
      "Shift-left: pre-commit secret scan",
      "False positive policy documentada",
      "QA valida fix de vuln reportado"
    ],
    "tip": "CVE-2025 e afins — mostrar awareness de supply chain."
  },
  {
    "id": "sec-10",
    "category": "security",
    "difficulty": "senior",
    "question": "O que é threat modeling para QA?",
    "answer": "Identificar ameaças por componente (STRIDE) e derivar casos de teste. QA participa da sessão e garante que controles foram testados.",
    "bullets": [
      "STRIDE: Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation",
      "Data flow diagram → trust boundaries",
      "Testes derivados de threats"
    ],
    "tip": "Mostra maturidade em empresas com compliance (finance, health)."
  },
  {
    "id": "sec-11",
    "category": "security",
    "difficulty": "mid",
    "question": "Como validar headers de segurança HTTP?",
    "answer": "Content-Security-Policy, X-Frame-Options, HSTS, X-Content-Type-Options. Verificar com securityheaders.com ou script no CI.",
    "bullets": [
      "Missing HSTS em login = red flag",
      "CSP too permissive = XSS risk",
      "Sandbox security portal demonstra"
    ],
    "tip": "Quick win automatizável no CI."
  },
  {
    "id": "sec-12",
    "category": "security",
    "difficulty": "junior",
    "question": "O que é dados sensíveis (PII) em testes?",
    "answer": "Informação pessoal identificável — CPF, email real, cartão. Testes devem usar dados fictícios/mascarados. LGPD/GDPR aplicam mesmo em QA mal configurado.",
    "bullets": [
      "Faker libraries para gerar dados",
      "Nunca screenshot com PII real",
      "Ambiente QA isolado de prod data"
    ],
    "tip": "Compliance awareness diferencia candidatos."
  },
  {
    "id": "sec-13",
    "category": "security",
    "difficulty": "mid",
    "question": "O que é CSRF e como testar?",
    "answer": "Cross-Site Request Forgery — site malicioso força ação autenticada. Verificar token CSRF em forms, SameSite cookies, validação Origin/Referer.",
    "bullets": [
      "POST state-changing sem token deve falhar",
      "Double-submit cookie pattern",
      "Sandbox security scenarios"
    ],
    "tip": "Relacionar com OWASP A01 broken access control."
  },
  {
    "id": "agile-4",
    "category": "agile",
    "difficulty": "junior",
    "question": "O que é Definition of Done (DoD)?",
    "answer": "Checklist acordado que story deve cumprir para ser \"done\" — code review, testes, docs, deploy staging. QA garante critérios de qualidade estão no DoD.",
    "bullets": [
      "DoD de team vs DoD de release",
      "Incluir: testes automatizados, a11y, perf se aplicável",
      "DoD evolui com maturidade"
    ],
    "tip": "Exemplo concreto do DoD do seu time atual."
  },
  {
    "id": "agile-5",
    "category": "agile",
    "difficulty": "junior",
    "question": "O que é refinement/grooming?",
    "answer": "Sessão para detalhar backlog — estimar, esclarecer critérios de aceite, identificar dependências. QA contribui com cenários de teste e riscos cedo.",
    "bullets": [
      "INVEST criteria para stories",
      "Split stories grandes",
      "QA pergunta \"como testamos isso?\""
    ],
    "tip": "Participação ativa no refinement é shift-left na prática."
  },
  {
    "id": "agile-6",
    "category": "agile",
    "difficulty": "mid",
    "question": "Como estimar esforço de teste em story points?",
    "answer": "Considerar complexidade funcional, automação necessária, dependências, dados de teste, riscos. QA vota no planning — não subestimar setup e edge cases.",
    "bullets": [
      "Spike para investigação técnica",
      "Separar story de automação se grande",
      "Velocity inclui todo trabalho de QA"
    ],
    "tip": "Estimativa honesta > prometer \"testo em 1 hora\"."
  },
  {
    "id": "agile-7",
    "category": "agile",
    "difficulty": "mid",
    "question": "O que são Three Amigos?",
    "answer": "Reunião PO + Dev + QA (ou triade) para alinhar story antes do dev — cenários, critérios, riscos. Reduz rework e ambiguidade.",
    "bullets": [
      "15–30 min por story complexa",
      "Output: exemplos concretos e casos edge",
      "BDD nasce aqui frequentemente"
    ],
    "tip": "Mostre que você facilita, não só consome requisitos."
  },
  {
    "id": "agile-8",
    "category": "agile",
    "difficulty": "mid",
    "question": "Como QA participa de retrospectiva?",
    "answer": "Traz dados: bugs encontrados, escapes, flakiness, bottlenecks de teste. Propõe ações: melhor DoD, mais automação, ambiente instável. Ambiente seguro para falar.",
    "bullets": [
      "Start/Stop/Continue ou 4Ls",
      "Ações com owner e prazo",
      "Follow-up na retro seguinte"
    ],
    "tip": "Retro action \"melhorar ambiente QA\" mostra impacto sistêmico."
  },
  {
    "id": "agile-9",
    "category": "agile",
    "difficulty": "mid",
    "question": "Scrum vs Kanban para QA — diferenças práticas?",
    "answer": "Scrum: sprints fixos, planning, commitment. Kanban: fluxo contínuo, WIP limits, pull. QA em ambos testa continuamente — Kanban enfatiza cycle time.",
    "bullets": [
      "Scrum: regression end of sprint",
      "Kanban: test as card moves columns",
      "Híbridos existem (Scrumban)"
    ],
    "tip": "Adapte resposta ao processo da empresa entrevistadora."
  },
  {
    "id": "agile-10",
    "category": "agile",
    "difficulty": "senior",
    "question": "Como implementar quality culture em squad ágil?",
    "answer": "Quality is everyone's job — dev escreve unit, QA foca estratégia e automação E2E, PO define critérios. Pairing, shared metrics, blameless postmortems, celebrate quality wins.",
    "bullets": [
      "Eliminar \"joga pro QA testar\"",
      "Quality guild cross-squad",
      "Leading indicators: escaped defects, cycle time"
    ],
    "tip": "Liderança sem autoridade formal — influência."
  },
  {
    "id": "agile-11",
    "category": "agile",
    "difficulty": "senior",
    "question": "Como priorizar tech debt de testes vs features?",
    "answer": "Quantificar custo: horas perdidas com flaky, manual regression, escapes. Propor % capacity fixo para test debt. Alinhar com eng manager e PO com dados.",
    "bullets": [
      "20% rule em alguns times",
      "ROI: flaky fix libera 30 min/dia de CI",
      "Feature flag para ship com debt documentado"
    ],
    "tip": "Negociação com dados, não \"preciso de tempo\"."
  },
  {
    "id": "agile-12",
    "category": "agile",
    "difficulty": "junior",
    "question": "O que é bug triage?",
    "answer": "Reunião para classificar bugs novos — severidade, prioridade, owner, sprint target. QA apresenta impacto e repro steps; PO decide prioridade de negócio.",
    "bullets": [
      "Daily ou 2x/semana dependendo volume",
      "Duplicate detection",
      "SLA por severidade"
    ],
    "tip": "Bug bem reportado acelera triage — link seu processo."
  },
  {
    "id": "agile-13",
    "category": "agile",
    "difficulty": "mid",
    "question": "Como lidar com scope creep na sprint?",
    "answer": "Escalar ao PO — trade-off explícito. Se entra feature, sai algo ou estende sprint (raro). QA comunica impacto em teste. Não absorver silenciosamente.",
    "bullets": [
      "Scope creep mata qualidade",
      "Documentar o que não será testado",
      "Retro: por que entrou mid-sprint?"
    ],
    "tip": "Proteger qualidade é profissionalismo, não inflexibilidade."
  },
  {
    "id": "agile-14",
    "category": "agile",
    "difficulty": "mid",
    "question": "O que é spike em Agile?",
    "answer": "Story time-boxed de investigação — sem entregável de prod, só aprendizado. QA usa para avaliar ferramenta, POC automação, reproduzir bug complexo.",
    "bullets": [
      "Output: documento de decisão ou prototype",
      "Não vira eterno — timebox 1–2 dias",
      "Findings viram stories implementáveis"
    ],
    "tip": "Pedir spike para flaky root cause analysis."
  },
  {
    "id": "beh-5",
    "category": "behavioral",
    "difficulty": "junior",
    "question": "Fale sobre um projeto do qual você se orgulha.",
    "answer": "STAR com foco em qualidade: o que testou, automação criada, bugs críticos evitados, colaboração. Quantifique: \"reduzi regressão manual de 4h para 20min\".",
    "bullets": [
      "Escolha projeto relevante à vaga",
      "Seu papel específico, não só \"participei\"",
      "Resultado mensurável"
    ],
    "tip": "2 minutos max — entrevistador pode interromper com follow-ups."
  },
  {
    "id": "beh-6",
    "category": "behavioral",
    "difficulty": "junior",
    "question": "Como você lida com prazos apertados?",
    "answer": "Priorizo por risco, comunico trade-offs cedo, proponho MVP de teste (smoke + exploratório focado), documento o que ficou de fora. Nunca \"passar\" sem informar riscos.",
    "bullets": [
      "Transparência com stakeholders",
      "Automatizar depois se necessário com ticket",
      "Evitar heroísmo silencioso"
    ],
    "tip": "Empresas querem gestão de risco, não mártir."
  },
  {
    "id": "beh-7",
    "category": "behavioral",
    "difficulty": "mid",
    "question": "Conte quando você encontrou um problema de processo, não só bug.",
    "answer": "Exemplo: specs ambíguas causavam rework — propôs three amigos, template de critérios, métrica de escapes. Resultado: menos bugs de misunderstanding.",
    "bullets": [
      "Process fix > bug fix individual",
      "Dados antes/depois",
      "Resistência inicial e como convenceu"
    ],
    "tip": "Mostra seniority mesmo em cargo pleno."
  },
  {
    "id": "beh-8",
    "category": "behavioral",
    "difficulty": "mid",
    "question": "Como você aprende uma tecnologia nova?",
    "answer": "Curso/docs oficial, projeto sandbox, POC pequeno, pair com expert, contribuir em PR. Exemplo concreto: \"aprendi Playwright em 2 semanas com /playwright/ lab\".",
    "bullets": [
      "Learning plan estruturado",
      "Documentar aprendizado pro time",
      "Humildade: perguntar cedo"
    ],
    "tip": "Honestidade sobre nível atual + plano de ramp-up."
  },
  {
    "id": "beh-9",
    "category": "behavioral",
    "difficulty": "mid",
    "question": "Descreva um conflito com stakeholder e como resolveu.",
    "answer": "STAR: PO queria ship sem teste — apresentou risk matrix, propôs canary + monitoramento, acordou scope reduzido. Foco em objetivo comum (usuário), não confronto.",
    "bullets": [
      "Escuta ativa primeiro",
      "Dados e alternativas, não ultimato",
      "Relacionamento preservado"
    ],
    "tip": "Nunca fale mal de ex-colegas."
  },
  {
    "id": "beh-10",
    "category": "behavioral",
    "difficulty": "mid",
    "question": "Como você prioriza quando tudo é urgente?",
    "answer": "Matriz impacto × urgência, alinhar com PO/lead, transparente sobre WIP limit. Uma coisa \"urgente\" empurra outra — explicitar trade-off.",
    "bullets": [
      "Perguntar: \"urgente para quem?\"",
      "Quick wins vs deep work scheduling",
      "Dizer não com alternativa"
    ],
    "tip": "Kanban WIP limits são argumento sólido."
  },
  {
    "id": "beh-11",
    "category": "behavioral",
    "difficulty": "senior",
    "question": "Como você influenciou arquitetura para testabilidade?",
    "answer": "Exemplo: propôs data-testid padrão, API contracts, feature flags, separação de concerns. Participou de ADRs. Resultado: automação 40% mais estável.",
    "bullets": [
      "Engenharia de qualidade, não só execução",
      "Relacionamento com arquitetos",
      "Long-term thinking"
    ],
    "tip": "Vaga sênior espera impacto além de executar casos."
  },
  {
    "id": "beh-12",
    "category": "behavioral",
    "difficulty": "senior",
    "question": "Como você conduz post-mortem blameless?",
    "answer": "Timeline factual, contributing factors (não root cause única), action items com owners. QA traz gaps de teste sem culpar indivíduos. Follow-up público.",
    "bullets": [
      "Five whys com cuidado — evitar culpa",
      "Systemic fixes > \"foi human error\"",
      "Share learnings cross-team"
    ],
    "tip": "Cultura de aprendizado atrai bons times."
  },
  {
    "id": "beh-13",
    "category": "behavioral",
    "difficulty": "junior",
    "question": "Qual sua maior fraqueza como QA?",
    "answer": "Escolha fraqueza real mas com plano de melhoria — ex.: \"fui tímido em falar em refinement, pratiquei preparar 3 perguntas antes\". Evite clichê \"sou perfeccionista demais\" sem substância.",
    "bullets": [
      "Autoconhecimento",
      "Ações concretas de melhoria",
      "Progresso demonstrável"
    ],
    "tip": "Fraqueza + growth > fake strength."
  },
  {
    "id": "beh-14",
    "category": "behavioral",
    "difficulty": "mid",
    "question": "Como você documenta e compartilha conhecimento?",
    "answer": "Confluence/wiki, README de testes, lunch & learn, pair sessions, PR descriptions detalhadas. Exemplo: \"documentei padrão de API tests — onboarding caiu de 2 semanas para 3 dias\".",
    "bullets": [
      "Documentação viva > estática",
      "Bus factor reduction",
      "Templates reutilizáveis"
    ],
    "tip": "Knowledge sharing é critério em promoções."
  },
  {
    "id": "beh-15",
    "category": "behavioral",
    "difficulty": "senior",
    "question": "Como você contrataria um QA júnior?",
    "answer": "Competências: curiosidade, comunicação, pensamento crítico, basics técnicos. Processo: exercício prático (testar app simples), behavioral STAR, pair session. Red flags: \"QA é fácil\", zero perguntas.",
    "bullets": [
      "Practical > trivia memorizada",
      "Diversidade de background valorizada",
      "Onboarding plan claro"
    ],
    "tip": "Para lead roles — mostre visão de people development."
  },
  {
    "id": "beh-16",
    "category": "behavioral",
    "difficulty": "mid",
    "question": "Onde você se vê em 3–5 anos?",
    "answer": "Alinhe com trilha realista: senior QA, SDET, quality lead, especialista em perf/sec. Mencione crescimento em automação, mentoria, estratégia — coerente com vaga.",
    "bullets": [
      "Pesquise leveling da empresa",
      "Ambição sem parecer job hopper",
      "Contribuição além do cargo atual"
    ],
    "tip": "Conecte com /roadmap/ de carreira QA."
  },
  {
    "id": "a11y-2",
    "category": "fundamentals",
    "difficulty": "junior",
    "question": "O que é WCAG e quais níveis existem?",
    "answer": "Web Content Accessibility Guidelines — padrão internacional. Níveis A (mínimo), AA (padrão legal comum), AAA (mais rigoroso). AA é target típico em contratos.",
    "bullets": [
      "Quatro princípios: Perceivable, Operable, Understandable, Robust",
      "AA inclui contraste 4.5:1 texto normal",
      "Legislação: ADA, EAA, LBI brasileira"
    ],
    "tip": "Não confunda WCAG com Section 508 — relacionados mas distintos."
  },
  {
    "id": "a11y-3",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "Como testar navegação apenas por teclado?",
    "answer": "Tab/Shift+Tab percorre foco lógico, Enter/Space ativam, Esc fecha modais. Foco visível sempre. Sem keyboard trap. Skip links para conteúdo principal.",
    "bullets": [
      "Ordem de tab matches visual order",
      "Modais retornam foco ao trigger",
      "Pratique /a11y/lab.html teclado-only"
    ],
    "tip": "Desconecte mouse durante teste — força foco real."
  },
  {
    "id": "a11y-4",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "O que verificar com leitor de tela (NVDA/VoiceOver)?",
    "answer": "Labels anunciados, headings hierarchy, alt text significativo, live regions, estados (expanded/checked), landmarks. Ordem de leitura coerente.",
    "bullets": [
      "Img decorativa: alt=\"\"",
      "Botão só ícone precisa aria-label",
      "Tables: headers associados"
    ],
    "tip": "5 min com VoiceOver no Mac já impressiona em entrevista."
  },
  {
    "id": "a11y-5",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "O que é contraste de cores e como medir?",
    "answer": "Razão entre foreground e background — WCAG AA exige 4.5:1 texto normal, 3:1 texto grande. Ferramentas: axe, Colour Contrast Analyser, DevTools.",
    "bullets": [
      "Não confiar só no olho",
      "Estados hover/focus/disabled também",
      "Dark mode precisa revalidar"
    ],
    "tip": "Brand colors frequentemente falham AA — QA flag early."
  },
  {
    "id": "a11y-6",
    "category": "fundamentals",
    "difficulty": "senior",
    "question": "Como integrar a11y no Definition of Done?",
    "answer": "Critérios: axe 0 critical, keyboard nav OK, contraste AA, screen reader spot check. Automatizar axe no CI; manual checklist para releases.",
    "bullets": [
      "Training devs em ARIA basics",
      "Design system com componentes acessíveis",
      "Regressão a11y como regressão funcional"
    ],
    "tip": "Shift-left a11y no design review, não só QA final."
  },
  {
    "id": "a11y-7",
    "category": "fundamentals",
    "difficulty": "junior",
    "question": "O que é ARIA e quando usar?",
    "answer": "Accessible Rich Internet Applications — atributos que complementam HTML semântico quando componentes custom (tabs, modals) não têm elemento nativo. First rule: use HTML nativo quando possível.",
    "bullets": [
      "role, aria-label, aria-expanded, aria-live",
      "ARIA misuse piora a11y",
      "Testar com AT real"
    ],
    "tip": "div com role=button é plan B — <button> é plan A."
  },
  {
    "id": "a11y-8",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "Automated a11y vs manual — o que cada um pega?",
    "answer": "Automated (axe): ~30–50% issues — contraste, labels missing, duplicate IDs. Manual: focus order, screen reader UX, alt text quality, keyboard traps.",
    "bullets": [
      "CI com axe-core em component tests",
      "Manual checklist por release",
      "Usuários reais com disabilities = gold standard"
    ],
    "tip": "Nunca diga \"axe passou, a11y done\"."
  },
  {
    "id": "a11y-9",
    "category": "fundamentals",
    "difficulty": "mid",
    "question": "Como testar formulários acessíveis?",
    "answer": "Labels associados (for/id), errors anunciados (aria-describedby, aria-invalid), required indicado textualmente, focus no primeiro erro, validação não só por cor.",
    "bullets": [
      "Placeholder ≠ label",
      "Error summary no topo opcional",
      "Autocomplete attributes corretos"
    ],
    "tip": "Formulário bonito visualmente pode ser pesadelo com NVDA."
  },
  {
    "id": "a11y-10",
    "category": "fundamentals",
    "difficulty": "senior",
    "question": "Como priorizar remediação de issues a11y?",
    "answer": "Severidade WCAG + impacto usuário + esforço fix. Blockers: conteúdo inacessível core flow. Roadmap incremental — não parar release por typo alt, mas por modal trap.",
    "bullets": [
      "VPAT/ACR para enterprise sales",
      "Bug severity alinhada a legal risk",
      "Celebrate fixes que unblock users"
    ],
    "tip": "Balance pragmatismo legal vs perfectionism."
  },
  {
    "id": "mobile-1",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como testar aplicações mobile — diferenças para web?",
    "answer": "Devices reais vs emuladores, gestos, orientação, push notifications, offline, app store builds, OS fragmentation. Appium/Detox/Espresso/XCUITest.",
    "bullets": [
      "Sandbox /mobile/ para responsive",
      "Cloud device farms para coverage",
      "Performance e battery em mobile"
    ],
    "tip": "Responsive web ≠ native app — experiências diferentes."
  },
  {
    "id": "mobile-2",
    "category": "automation",
    "difficulty": "mid",
    "question": "O que é testar deep links e app links?",
    "answer": "URLs que abrem app em tela específica. Validar cold/warm start, fallback web, params corretos, auth state.",
    "bullets": [
      "Universal links iOS vs App Links Android",
      "Broken deep link = marketing campaign fail",
      "Automatizar com Appium deep link API"
    ],
    "tip": "Edge case: app não instalado → store ou web."
  },
  {
    "id": "mobile-3",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como testar offline/intermitente em mobile?",
    "answer": "Airplane mode, network throttling, sync ao reconectar, conflict resolution, mensagens ao usuário, cache integrity.",
    "bullets": [
      "Charles Proxy para simular 3G/loss",
      "Background/foreground transitions",
      "PWA offline em /mobile/"
    ],
    "tip": "Usuário no metrô é cenário real — não edge case."
  },
  {
    "id": "mobile-4",
    "category": "automation",
    "difficulty": "senior",
    "question": "Estratégia de automação mobile em CI?",
    "answer": "Espresso/XCUITest nativos para speed; Appium para cross-platform. Device farm parallel, app upload por build, screenshot compare, crash logs.",
    "bullets": [
      "Simulators rápidos no PR; devices reais nightly",
      "App binary versioned com commit SHA",
      "Flaky mobile: animation, timing"
    ],
    "tip": "Mobile CI é mais caro — priorize smoke automatizado."
  },
  {
    "id": "mobile-5",
    "category": "manual",
    "difficulty": "junior",
    "question": "O que verificar em release de app (App Store/Play Store)?",
    "answer": "Metadata, screenshots, permissions, privacy policy, version code, release notes, staged rollout, crash-free rate monitor pós-launch.",
    "bullets": [
      "TestFlight/Internal testing antes prod",
      "Phased rollout 10% → 100%",
      "Hotfix path preparado"
    ],
    "tip": "Store rejection por permission undeclared é evitável."
  },
  {
    "id": "mobile-6",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como testar push notifications?",
    "answer": "Recebimento foreground/background/killed, tap action, deep link, permission prompt, opt-out, payload personalizado, rate limit.",
    "bullets": [
      "FCM/APNs sandbox environment",
      "Não spam em teste — use test segment",
      "Badge count iOS"
    ],
    "tip": "Notification pode ser único link com promo — testar jornada."
  },
  {
    "id": "mobile-7",
    "category": "automation",
    "difficulty": "mid",
    "question": "Appium vs Espresso/XCUITest — trade-offs?",
    "answer": "Appium: cross-platform, WebDriver protocol, mais lento. Nativos: faster, estável, mas por plataforma. Híbrido comum: nativos smoke + Appium regressão.",
    "bullets": [
      "Appium 2 plugin architecture",
      "Flutter/React Native precisam drivers específicos",
      "Page Object aplica igual"
    ],
    "tip": "Escolha depende de team skills e app stack."
  },
  {
    "id": "mobile-8",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como testar biometria (Face ID / fingerprint)?",
    "answer": "Simuladores têm toggle biometric; validar fallback PIN, lockout, change biometric mid-flow, error states.",
    "bullets": [
      "Nunca biometric real em CI",
      "Secure enclave behavior device-only",
      "Accessibility: alternative auth"
    ],
    "tip": "Regulated apps (bank) exigem cenários extensos."
  },
  {
    "id": "db-1",
    "category": "api",
    "difficulty": "mid",
    "question": "Como QA valida dados no banco sem ser DBA?",
    "answer": "Queries read-only acordadas, fixtures conhecidas, APIs de admin em test env, Testcontainers. Validar side effects de API — registro criado, status correto.",
    "bullets": [
      "Sandbox /mongodb/ para NoSQL",
      "SQL simples: SELECT após POST",
      "Nunca DELETE em shared env sem coordenação"
    ],
    "tip": "Validação DB pega bugs que API 200 esconde."
  },
  {
    "id": "db-2",
    "category": "api",
    "difficulty": "senior",
    "question": "Como testar migrations de banco?",
    "answer": "Rodar migration up/down em staging clone, validar schema, data integrity, rollback plan, performance em tabela grande. Smoke após migration deploy.",
    "bullets": [
      "Backward compatible migrations quando possível",
      "Backup antes de prod migration",
      "QA sign-off em staging post-migration"
    ],
    "tip": "Migration failure em prod = incident severo."
  },
  {
    "id": "db-3",
    "category": "api",
    "difficulty": "mid",
    "question": "O que é cache (Redis) do ponto de vista de QA?",
    "answer": "Cache acelera leitura — invalidação incorreta causa stale data. Testar consistência após update/delete, TTL expiry, cache miss, concurrent updates.",
    "bullets": [
      "Sandbox /redis/ com auth",
      "Bug: UI mostra dado antigo após edit",
      "Load test com cache warm vs cold"
    ],
    "tip": "CVE awareness: Redis deve exigir autenticação."
  },
  {
    "id": "db-4",
    "category": "api",
    "difficulty": "mid",
    "question": "Como testar consistência eventual (event-driven)?",
    "answer": "Após ação, polling até estado convergir ou timeout. Validar ordem parcial, duplicatas idempotentes, DLQ para falhas.",
    "bullets": [
      "Async ≠ broken — document expected delay",
      "Sandbox /kafka/ patterns",
      "Evitar sleep(5000) — use retry with backoff"
    ],
    "tip": "Product question: \"quanto delay é aceitável?\""
  },
  {
    "id": "web-1",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como testar WebSockets?",
    "answer": "Conectar, enviar/receber mensagens, reconexão após drop, auth no handshake, rate limit. Playwright/Cypress com WS stub ou real server.",
    "bullets": [
      "Sandbox /ws/ portal",
      "Chaos: kill connection mid-message",
      "Load: many concurrent connections"
    ],
    "tip": "WS stateful — setup/teardown cuidadoso."
  },
  {
    "id": "web-2",
    "category": "manual",
    "difficulty": "mid",
    "question": "Como testar cookies e consent (LGPD/GDPR)?",
    "answer": "Banner aparece, opt-in/out funciona, cookies não essenciais bloqueados antes consent, persistência preferência, analytics respeitando escolha.",
    "bullets": [
      "Região EU vs BR behavior",
      "Re-open preferences link",
      "No pre-checked boxes"
    ],
    "tip": "Compliance bug pode gerar multa — severity alta."
  },
  {
    "id": "web-3",
    "category": "automation",
    "difficulty": "mid",
    "question": "Como lidar com iframes e shadow DOM?",
    "answer": "Playwright frameLocator, Cypress dentro cy.iframe (limitado). Shadow DOM: pierce selectors ou data-testid no component. Preferir expor hooks testáveis no design system.",
    "bullets": [
      "Cross-origin iframe: stub ou contract",
      "Shadow closed não acessível — design issue",
      "Component tests reduzem dor"
    ],
    "tip": "Shadow DOM frágil = pedir data-testid ao dev."
  },
  {
    "id": "web-4",
    "category": "manual",
    "difficulty": "junior",
    "question": "O que testar em email transacional?",
    "answer": "Recebimento, assunto, links funcionam, personalização correta, unsubscribe, spam score, render mobile, idioma. Mailhog/Mailtrap em test env.",
    "bullets": [
      "Reset password flow end-to-end",
      "Não enviar email real em teste automatizado",
      "Timing: email dentro SLA"
    ],
    "tip": "Link expirado em email = support ticket garantido."
  }
]
