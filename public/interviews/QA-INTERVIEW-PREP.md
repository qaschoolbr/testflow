# QA Interview Prep — Banco de Perguntas

> **TestFlow** (QA School) — 500 perguntas para preparação de entrevistas de QA (Manual, Automação, API, CI/CD, Performance, Segurança, Agile e Comportamental).
> Conteúdo espelhado do portal interativo [`/interviews/`](/interviews/) · [`/interviews/?lang=en`](/interviews/?lang=en) para English.
> Generated on **2026-06-11** via `scripts/interviews/generate-interviews-markdown.mjs`.

## Como usar

- Estude por **categoria** ou **nível** usando o índice abaixo.
- Cada pergunta inclui resposta esperada, pontos-chave e dica para impressionar o entrevistador.
- No portal web, use deep-links como `?q=fund-1`, `?category=automation`, `?level=senior` ou `?lang=en`.

## Índice por categoria

- [Fundamentos (102)](#fundamentos)
- [Manual & Exploratório (67)](#manual-exploratorio)
- [Automação (102)](#automacao)
- [API & Backend (56)](#api-backend)
- [CI/CD (36)](#ci-cd)
- [Performance (32)](#performance)
- [Segurança (35)](#seguranca)
- [Agile & Processo (30)](#agile-processo)
- [Comportamental (40)](#comportamental)

## Resumo por nível

| Nível | Quantidade |
| --- | ---: |
| Júnior | 108 |
| Pleno | 292 |
| Sênior | 100 |

---

## Fundamentos

<a id="fund-1"></a>
### 1. Qual a diferença entre QA e QC?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-1` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-1`](/interviews/?q=fund-1) |

**Resposta esperada**

QA (Quality Assurance) foca em processos e prevenção — garantir que qualidade seja construída ao longo do ciclo. QC (Quality Control) foca em verificação do produto — inspeção, testes e validação do que foi entregue.

**Pontos-chave**

- QA: processos, padrões, treinamento, métricas, melhoria contínua
- QC: execução de testes, encontrar defeitos, validar requisitos
- Na prática, muitas empresas usam "QA" como papel que faz ambos

**Dica para entrevista**

Mencione que QA atua antes e durante o desenvolvimento; QC valida o resultado.

---

<a id="fund-2"></a>
### 2. Qual a diferença entre verificação e validação?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-2` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-2`](/interviews/?q=fund-2) |

**Resposta esperada**

Verificação responde "estamos construindo o produto corretamente?" — conformidade com specs e requisitos. Validação responde "estamos construindo o produto certo?" — atende às necessidades reais do usuário e do negócio.

**Pontos-chave**

- Verificação: reviews, walkthroughs, testes contra requisitos documentados
- Validação: UAT, beta, feedback de usuário, testes exploratórios orientados a valor

**Dica para entrevista**

Use um exemplo concreto: formulário que passa em todos os testes mas não resolve o problema do usuário é verificado, não validado.

---

<a id="fund-3"></a>
### 3. Explique os tipos de teste: smoke, sanity e regressão.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-3` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-3`](/interviews/?q=fund-3) |

**Resposta esperada**

Smoke test é um cheque rápido de que o build é testável — funcionalidades críticas sobem. Sanity test valida uma área específica após uma correção pequena. Regressão garante que mudanças não quebraram comportamento existente.

**Pontos-chave**

- Smoke: curto, bloqueia build se falhar, roda em todo deploy
- Sanity: focado, após hotfix ou patch
- Regressão: suite ampla — manual ou automatizada — antes de release

**Dica para entrevista**

Relacione smoke com pipeline de CI e regressão com suite noturna ou pré-release.

---

<a id="fund-4"></a>
### 4. O que é um bug e como você reporta um defeito de qualidade?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-4` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-4`](/interviews/?q=fund-4) |

**Resposta esperada**

Bug é comportamento divergente do esperado (requisito, spec ou comportamento aceito). Um bom report inclui título claro, passos para reproduzir, resultado esperado vs. atual, evidências, ambiente, severidade/prioridade e impacto no negócio.

**Pontos-chave**

- Severidade: impacto técnico (crash, perda de dados)
- Prioridade: urgência de correção para o negócio
- Anexar logs, screenshots, vídeo, request/response quando aplicável

**Dica para entrevista**

Mostre que você separa severidade de prioridade — um typo visual pode ser baixa severidade mas alta prioridade em landing de marketing.

---

<a id="fund-5"></a>
### 5. Teste funcional vs. não funcional — exemplos?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-5` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-5`](/interviews/?q=fund-5) |

**Resposta esperada**

Testes funcionais validam o que o sistema faz (login, checkout, CRUD). Testes não funcionais validam como o sistema se comporta (performance, segurança, acessibilidade, usabilidade, confiabilidade).

**Pontos-chave**

- Funcional: "Usuário consegue resetar senha?"
- Não funcional: "Página carrega em < 2s com 500 usuários?"
- Ambos são essenciais; não funcionais frequentemente exigem ferramentas especializadas

**Dica para entrevista**

Cite portais do sandbox: /perf/ para performance, /a11y/ para acessibilidade.

---

<a id="fund-6"></a>
### 6. Como você define estratégia de testes para um produto novo?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-6` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-6`](/interviews/?q=fund-6) |

**Resposta esperada**

Começo entendendo riscos, personas, arquitetura e cronograma. Defino escopo por camadas (unit, integração, API, E2E), critérios de entrada/saída, ambientes, dados de teste, automação vs. manual, e métricas de qualidade alinhadas ao negócio.

**Pontos-chave**

- Análise de risco: o que não pode falhar?
- Pirâmide de testes: muitos testes rápidos na base, poucos E2E no topo
- Definition of Done inclui critérios de qualidade mensuráveis
- Revisão contínua conforme o produto amadurece

**Dica para entrevista**

Referencie risk-based testing e link com /pyramid/ e /roadmap/.

---

<a id="a11y-1"></a>
### 7. O que é teste de acessibilidade e por que QA deve se importar?

| Campo | Valor |
| --- | --- |
| **ID** | `a11y-1` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=a11y-1`](/interviews/?q=a11y-1) |

**Resposta esperada**

Garante que pessoas com deficiência usam o produto — leitores de tela, teclado, contraste, foco. É requisito legal em muitos mercados, melhora UX para todos, e reduz risco de exclusão e litígio.

**Pontos-chave**

- WCAG 2.x níveis A, AA como baseline comum
- Ferramentas: axe, Lighthouse, teclado-only manual
- Automatização detecta ~30–50% — manual é essencial

**Dica para entrevista**

Pratique /a11y/lab.html vs /a11y/fixed.html.

---

<a id="fund-7"></a>
### 8. O que é um caso de teste positivo e negativo?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-7` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-7`](/interviews/?q=fund-7) |

**Resposta esperada**

Caso positivo valida o comportamento esperado com dados válidos (happy path). Caso negativo valida como o sistema reage a entradas inválidas, limites ou condições de erro — mensagens, códigos e integridade dos dados.

**Pontos-chave**

- Positivo: login com credenciais corretas
- Negativo: senha errada, campos vazios, SQL injection
- Ambos são obrigatórios para cobertura real

**Dica para entrevista**

Dê exemplo de boundary: idade 0, -1, 150 para campo numérico.

---

<a id="fund-8"></a>
### 9. O que significa SDLC e onde QA se encaixa?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-8` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-8`](/interviews/?q=fund-8) |

**Resposta esperada**

SDLC (Software Development Life Cycle) descreve fases do software: requisitos, design, implementação, teste, deploy, manutenção. QA participa em todas — não só na fase de teste — com shift-left e validação contínua.

**Pontos-chave**

- Shift-left: QA no refinement e design reviews
- Testes em cada sprint, não só no final
- Feedback loop com produção e incidentes

**Dica para entrevista**

Mencione que QA moderno é quality engineer, não gatekeeper final.

---

<a id="fund-9"></a>
### 10. Qual a diferença entre defect, bug e incident?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-9` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-9`](/interviews/?q=fund-9) |

**Resposta esperada**

Defect/bug é falha no software detectada antes ou durante testes. Incident é evento em produção que impacta usuários — pode ser causado por bug não detectado ou por configuração/infra.

**Pontos-chave**

- Bug: desvio do esperado em ambiente controlado
- Incident: outage, degradação, perda parcial em prod
- Post-mortem liga incidentes a gaps de teste

**Dica para entrevista**

Use métrica escape rate: bugs em prod vs. capturados em QA.

---

<a id="fund-10"></a>
### 11. Explique equivalence partitioning e boundary value analysis.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-10` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-10`](/interviews/?q=fund-10) |

**Resposta esperada**

Particionamento de equivalência divide inputs em classes que o sistema trata igual — teste um representante por classe. Análise de valor limite foca nos edges (min, max, min-1, max+1) onde bugs frequentemente aparecem.

**Pontos-chave**

- Campo 1–100: classes inválida (<1), válida (1–100), inválida (>100)
- Limites: 0, 1, 100, 101
- Reduz combinações sem perder cobertura crítica

**Dica para entrevista**

Combine com tabela de decisão para regras complexas.

---

<a id="fund-11"></a>
### 12. O que é rastreabilidade de requisitos (traceability matrix)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-11` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-11`](/interviews/?q=fund-11) |

**Resposta esperada**

Matriz que liga requisitos/user stories a casos de teste e resultados. Garante que todo requisito foi testado e que cada teste tem propósito — essencial para auditorias e releases regulados.

**Pontos-chave**

- Colunas: req ID, caso de teste, status, evidência
- Identifica requisitos sem cobertura
- Facilita impact analysis quando req muda

**Dica para entrevista**

Ferramentas: Jira + Zephyr, TestRail, Xray — ou planilha em times pequenos.

---

<a id="fund-12"></a>
### 13. Teste estático vs. dinâmico — exemplos?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-12` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-12`](/interviews/?q=fund-12) |

**Resposta esperada**

Estático analisa artefatos sem executar código: reviews de requisitos, design, código, checklists. Dinâmico executa o software: manual, automação, performance. Ambos complementam — estático é barato e cedo.

**Pontos-chave**

- Estático: walkthrough de user story, code review
- Dinâmico: E2E, API, unit com execução
- Estático encontra ambiguidade antes de codar

**Dica para entrevista**

Cite três amigos como forma de teste estático colaborativo.

---

<a id="fund-13"></a>
### 14. O que é test data management e por que importa?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-13` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-13`](/interviews/?q=fund-13) |

**Resposta esperada**

Gestão de dados de teste garante ambientes com dados consistentes, repetíveis e seguros — sem PII real. Inclui factories, seed scripts, anonymization e refresh de ambientes.

**Pontos-chave**

- Dados determinísticos evitam flaky tests
- Nunca copiar prod sem mascarar PII
- Fixtures por cenário: user admin, user bloqueado, carrinho vazio

**Dica para entrevista**

Mencione /shop/ e factories no sandbox para checkout flows.

---

<a id="fund-14"></a>
### 15. Como você mede qualidade de testes (não só cobertura de código)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-14` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-14`](/interviews/?q=fund-14) |

**Resposta esperada**

Cobertura de código mede linhas executadas, não qualidade. Métricas úteis: defect escape rate, flakiness, tempo de feedback, cobertura de requisitos críticos, mutation score, e eficácia de testes (bugs encontrados por área).

**Pontos-chave**

- Coverage ≠ confidence — 100% lines pode não testar edge cases
- Mutation testing avalia se asserts são fracos
- Escape rate por severidade orienta investimento

**Dica para entrevista**

Evite otimizar só por % coverage — entrevistadores valorizam pensamento crítico.

---

<a id="fund-15"></a>
### 16. Shift-left vs. shift-right — o que são?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-15` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-15`](/interviews/?q=fund-15) |

**Resposta esperada**

Shift-left move testes e qualidade para fases mais cedo (design, PR, unit local). Shift-right estende validação em produção: monitoramento, feature flags, canary, chaos engineering, synthetic checks.

**Pontos-chave**

- Left: prevenir defeitos cedo — mais barato
- Right: observabilidade e testes em prod controlados
- QA moderno opera nos dois extremos

**Dica para entrevista**

Exemplo shift-right: smoke sintético pós-deploy a cada 5 min.

---

<a id="fund-16"></a>
### 17. O que é ambiente de teste e quais tipos existem?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-16` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-16`](/interviews/?q=fund-16) |

**Resposta esperada**

Ambiente isolado onde o software roda para validação. Tipos comuns: dev (instável), QA/staging (espelha prod), UAT (usuários de negócio), pre-prod, prod (smoke limitado). Cada um tem propósito e dados diferentes.

**Pontos-chave**

- Staging deve ser o mais próximo possível de prod
- Dados sintéticos em QA; nunca secrets de prod
- Config via env vars — mesmo build, configs diferentes

**Dica para entrevista**

Explique que bug "só em prod" muitas vezes é diferença de ambiente/dados.

---

<a id="fund-17"></a>
### 18. O que é regression testing e quando executá-lo?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-17` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-17`](/interviews/?q=fund-17) |

**Resposta esperada**

Regressão verifica que mudanças não quebraram funcionalidade existente. Roda após bugfix, refactor, dependency upgrade, merge para main e antes de release. Pode ser manual direcionado ou suite automatizada.

**Pontos-chave**

- Full regression: antes de major release
- Partial: áreas impactadas pelo diff
- Automatize o core; manual para áreas novas

**Dica para entrevista**

Relacione com test impact analysis para otimizar tempo.

---

<a id="fund-18"></a>
### 19. Como você avalia build vs. buy para ferramentas de teste?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-18` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-18`](/interviews/?q=fund-18) |

**Resposta esperada**

Critérios: custo total (licença + manutenção), curva de aprendizado do time, integração CI, suporte a stack (web, mobile, API), vendor lock-in, comunidade e requisitos de compliance. POC com critérios objetivos antes de decidir.

**Pontos-chave**

- Playwright vs. Cypress vs. Selenium — fit por contexto
- Open source vs. SaaS (BrowserStack, Sauce Labs)
- ROI: tempo economizado vs. custo de ownership

**Dica para entrevista**

Mostre que você já comparou ferramentas na prática, não só leu blog posts.

---

<a id="fund-19"></a>
### 20. O que é WCAG e quais níveis existem?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-19` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-19`](/interviews/?q=fund-19) |

**Resposta esperada**

Web Content Accessibility Guidelines — padrão internacional. Níveis A (mínimo), AA (padrão legal comum), AAA (mais rigoroso). AA é target típico em contratos.

**Pontos-chave**

- Quatro princípios: Perceivable, Operable, Understandable, Robust
- AA inclui contraste 4.5:1 texto normal
- Legislação: ADA, EAA, LBI brasileira

**Dica para entrevista**

Não confunda WCAG com Section 508 — relacionados mas distintos.

---

<a id="fund-20"></a>
### 21. Como testar navegação apenas por teclado?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-20` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-20`](/interviews/?q=fund-20) |

**Resposta esperada**

Tab/Shift+Tab percorre foco lógico, Enter/Space ativam, Esc fecha modais. Foco visível sempre. Sem keyboard trap. Skip links para conteúdo principal.

**Pontos-chave**

- Ordem de tab matches visual order
- Modais retornam foco ao trigger
- Pratique /a11y/lab.html teclado-only

**Dica para entrevista**

Desconecte mouse durante teste — força foco real.

---

<a id="fund-21"></a>
### 22. O que verificar com leitor de tela (NVDA/VoiceOver)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-21` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-21`](/interviews/?q=fund-21) |

**Resposta esperada**

Labels anunciados, headings hierarchy, alt text significativo, live regions, estados (expanded/checked), landmarks. Ordem de leitura coerente.

**Pontos-chave**

- Img decorativa: alt=""
- Botão só ícone precisa aria-label
- Tables: headers associados

**Dica para entrevista**

5 min com VoiceOver no Mac já impressiona em entrevista.

---

<a id="fund-22"></a>
### 23. O que é contraste de cores e como medir?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-22` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-22`](/interviews/?q=fund-22) |

**Resposta esperada**

Razão entre foreground e background — WCAG AA exige 4.5:1 texto normal, 3:1 texto grande. Ferramentas: axe, Colour Contrast Analyser, DevTools.

**Pontos-chave**

- Não confiar só no olho
- Estados hover/focus/disabled também
- Dark mode precisa revalidar

**Dica para entrevista**

Brand colors frequentemente falham AA — QA flag early.

---

<a id="fund-23"></a>
### 24. Como integrar a11y no Definition of Done?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-23` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-23`](/interviews/?q=fund-23) |

**Resposta esperada**

Critérios: axe 0 critical, keyboard nav OK, contraste AA, screen reader spot check. Automatizar axe no CI; manual checklist para releases.

**Pontos-chave**

- Training devs em ARIA basics
- Design system com componentes acessíveis
- Regressão a11y como regressão funcional

**Dica para entrevista**

Shift-left a11y no design review, não só QA final.

---

<a id="fund-24"></a>
### 25. O que é ARIA e quando usar?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-24` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-24`](/interviews/?q=fund-24) |

**Resposta esperada**

Accessible Rich Internet Applications — atributos que complementam HTML semântico quando componentes custom (tabs, modals) não têm elemento nativo. First rule: use HTML nativo quando possível.

**Pontos-chave**

- role, aria-label, aria-expanded, aria-live
- ARIA misuse piora a11y
- Testar com AT real

**Dica para entrevista**

div com role=button é plan B — <button> é plan A.

---

<a id="fund-25"></a>
### 26. Automated a11y vs manual — o que cada um pega?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-25` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-25`](/interviews/?q=fund-25) |

**Resposta esperada**

Automated (axe): ~30–50% issues — contraste, labels missing, duplicate IDs. Manual: focus order, screen reader UX, alt text quality, keyboard traps.

**Pontos-chave**

- CI com axe-core em component tests
- Manual checklist por release
- Usuários reais com disabilities = gold standard

**Dica para entrevista**

Nunca diga "axe passou, a11y done".

---

<a id="fund-26"></a>
### 27. Como testar formulários acessíveis?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-26` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-26`](/interviews/?q=fund-26) |

**Resposta esperada**

Labels associados (for/id), errors anunciados (aria-describedby, aria-invalid), required indicado textualmente, focus no primeiro erro, validação não só por cor.

**Pontos-chave**

- Placeholder ≠ label
- Error summary no topo opcional
- Autocomplete attributes corretos

**Dica para entrevista**

Formulário bonito visualmente pode ser pesadelo com NVDA.

---

<a id="fund-27"></a>
### 28. Como priorizar remediação de issues a11y?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-27` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-27`](/interviews/?q=fund-27) |

**Resposta esperada**

Severidade WCAG + impacto usuário + esforço fix. Blockers: conteúdo inacessível core flow. Roadmap incremental — não parar release por typo alt, mas por modal trap.

**Pontos-chave**

- VPAT/ACR para enterprise sales
- Bug severity alinhada a legal risk
- Celebrate fixes que unblock users

**Dica para entrevista**

Balance pragmatismo legal vs perfectionism.

---

<a id="fund-28"></a>
### 29. O que é teste alpha?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-28` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-28`](/interviews/?q=fund-28) |

**Resposta esperada**

Teste alpha é conduzido internamente antes do release público — time de dev/QA em ambiente controlado. Objetivo: encontrar bugs óbvios antes de beta.

**Pontos-chave**

- Ambiente próximo ao dev/staging
- Pode ser guiado ou exploratório
- Precede beta testing

**Dica para entrevista**

Alpha = interno; beta = usuários externos selecionados.

---

<a id="fund-29"></a>
### 30. O que é teste beta?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-29` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-29`](/interviews/?q=fund-29) |

**Resposta esperada**

Release limitado a usuários reais (closed/open beta) para feedback em condições reais de uso. QA monitora crashes, feedback e prepara regressão para GA.

**Pontos-chave**

- Closed beta: convite; open beta: público
- Feature flags controlam rollout
- Crash analytics essencial

**Dica para entrevista**

Beta não substitui QA interno — complementa.

---

<a id="fund-30"></a>
### 31. O que é happy path vs. sad path?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-30` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-30`](/interviews/?q=fund-30) |

**Resposta esperada**

Happy path é fluxo ideal sem erros — usuário faz tudo certo. Sad path (unhappy) inclui erros, cancelamentos, timeouts, dados inválidos.

**Pontos-chave**

- Automatize happy path primeiro
- Sad path frequentemente esquecido
- Ambos em critérios de aceite

**Dica para entrevista**

Checkout: happy = pagamento OK; sad = cartão recusado.

---

<a id="fund-31"></a>
### 32. O que é pré-condição e pós-condição?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-31` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-31`](/interviews/?q=fund-31) |

**Resposta esperada**

Pré-condição: estado necessário antes do teste (usuário logado, produto em estoque). Pós-condição: estado esperado após (pedido criado, estoque decrementado).

**Pontos-chave**

- Documentar no caso de teste
- Setup automatizado cria pré-condições
- Teardown restaura estado

**Dica para entrevista**

Teste sem pré-condição clara gera falso negativo.

---

<a id="fund-32"></a>
### 33. O que é teste caixa-preta?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-32` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-32`](/interviews/?q=fund-32) |

**Resposta esperada**

Teste sem conhecimento da implementação interna — foco em inputs/outputs e comportamento observável. QA funcional típico é caixa-preta.

**Pontos-chave**

- Baseado em requisitos e specs
- Complementa testes caixa-branca do dev
- Exploratório é caixa-preta

**Dica para entrevista**

Entrevista: maioria do QA manual é caixa-preta.

---

<a id="fund-33"></a>
### 34. O que é teste caixa-branca?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-33` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-33`](/interviews/?q=fund-33) |

**Resposta esperada**

Teste com conhecimento do código — paths, branches, condições. Feito por devs (unit) ou QA técnico. Cobertura de branches e mutation testing.

**Pontos-chave**

- Statement vs branch coverage
- QA SDET pode ler código para criar casos
- Complementa caixa-preta

**Dica para entrevista**

Não confundir com "testar caixa preta física".

---

<a id="fund-34"></a>
### 35. O que é teste caixa-cinza?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-34` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-34`](/interviews/?q=fund-34) |

**Resposta esperada**

Híbrido: conhecimento parcial da implementação (DB schema, API internals) para desenhar testes mais eficazes sem testar cada linha de código.

**Pontos-chave**

- Integração API + DB é cinza comum
- QA com SQL skills pratica cinza
- Documentação de arquitetura ajuda

**Dica para entrevista**

SDETs operam frequentemente em cinza.

---

<a id="fund-35"></a>
### 36. O que é Defect Removal Efficiency (DRE)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-35` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-35`](/interviews/?q=fund-35) |

**Resposta esperada**

Métrica: defeitos encontrados antes do release ÷ total de defeitos (pré + pós release). DRE alto = processo eficaz de detecção.

**Pontos-chave**

- DRE = (defeitos pré-release / total) × 100
- Escape rate baixo → DRE alto
- Usar com cautela — incentivos distorcidos

**Dica para entrevista**

Mostra pensamento em métricas de processo.

---

<a id="fund-36"></a>
### 37. O que é defect density?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-36` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-36`](/interviews/?q=fund-36) |

**Resposta esperada**

Número de defeitos por unidade (KLOC, story points, módulo). Compara qualidade relativa entre módulos — alto density indica área problemática.

**Pontos-chave**

- Normalizar por tamanho do módulo
- Histórico informa onde testar mais
- Não punir times — usar para melhoria

**Dica para entrevista**

Módulo com alta density merece refactor + testes.

---

<a id="fund-37"></a>
### 38. O que é entry e exit criteria de teste?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-37` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-37`](/interviews/?q=fund-37) |

**Resposta esperada**

Entry: condições para iniciar (build estável, ambiente pronto, casos revisados). Exit: condições para parar (critérios de cobertura, 0 blockers, sign-off).

**Pontos-chave**

- Evita testar build quebrado
- Exit alinhado ao DoD
- Documentar exceções

**Dica para entrevista**

Entry criteria bloqueiam waste de tempo.

---

<a id="fund-38"></a>
### 39. O que é test plan vs. test strategy?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-38` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-38`](/interviews/?q=fund-38) |

**Resposta esperada**

Strategy: documento de alto nível — abordagem, ferramentas, pirâmide, ambientes, riscos. Plan: detalhe por release/feature — escopo, cronograma, recursos.

**Pontos-chave**

- Strategy muda raramente
- Plan por release ou milestone
- Agile: plan leve, strategy viva

**Dica para entrevista**

Startups podem ter só strategy + backlog de testes.

---

<a id="fund-39"></a>
### 40. O que é monkey testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-39` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-39`](/interviews/?q=fund-39) |

**Resposta esperada**

Teste aleatório sem casos pré-definidos — inputs randomizados para crashar app. Ferramentas: Android Monkey, gremlins.js. Complementar, não principal.

**Pontos-chave**

- Encontra crashes inesperados
- Difícil reproduzir sem log
- Chaos-lite para mobile

**Dica para entrevista**

Diferencie de teste exploratório (tem charter).

---

<a id="fund-40"></a>
### 41. O que é gorilla testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-40` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-40`](/interviews/?q=fund-40) |

**Resposta esperada**

Tester foca intensamente em um módulo/feature — repetidamente, com variações — até esgotar edge cases. Útil para módulo novo ou refatorado.

**Pontos-chave**

- Um tester, uma área, profundidade
- Complementa breadth de regressão
- Timebox para evitar tunnel vision

**Dica para entrevista**

Nome memorável impressiona em entrevista.

---

<a id="fund-41"></a>
### 42. O que é ad hoc testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-41` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-41`](/interviews/?q=fund-41) |

**Resposta esperada**

Teste informal sem documentação prévia — sem charter estruturado. Útil para quick check mas não substitui testes planejados ou exploratórios disciplinados.

**Pontos-chave**

- Diferente de exploratório (sem charter/timebox)
- OK para hotfix rápido
- Documentar findings depois

**Dica para entrevista**

Ad hoc ≠ "QA não sabe o que faz".

---

<a id="fund-42"></a>
### 43. O que é risk-based testing (RBT)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-42` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-42`](/interviews/?q=fund-42) |

**Resposta esperada**

Aloca esforço proporcional ao risco: impacto × probabilidade. Matriz prioriza áreas críticas. Base para decisões de escopo quando tempo é limitado.

**Pontos-chave**

- Risco = impacto × probabilidade × detectability
- Revisar matriz a cada release
- Stakeholders alinham risco aceitável

**Dica para entrevista**

RBT é resposta sênior para "como testar tudo a tempo?".

---

<a id="fund-43"></a>
### 44. O que é test oracle?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-43` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-43`](/interviews/?q=fund-43) |

**Resposta esperada**

Mecanismo para determinar resultado correto — spec, produto concorrente, modelo matemático, human expert. Sem oracle, não há como saber se passou.

**Pontos-chave**

- Oracle ausente = teste inconclusivo
- Metamorphic testing quando oracle parcial
- AI outputs com oracle difícil

**Dica para entrevista**

Mostra profundidade teórica valorizada em sênior.

---

<a id="fund-44"></a>
### 45. Como aplicar ISTQB em times ágeis?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-44` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-44`](/interviews/?q=fund-44) |

**Resposta esperada**

ISTQB fornece vocabulário e técnicas — adaptar ao contexto ágil, não processo waterfall rígido. Certificação ajuda baseline; prática ágil exige flexibilidade.

**Pontos-chave**

- Foundation = conceitos universais
- Não usar "ISTQB diz" como dogma
- Combinar com exploratory e automação

**Dica para entrevista**

Certificação é plus, não substituto de experiência.

---

<a id="fund-45"></a>
### 46. O que é severity vs. priority?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-45` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-45`](/interviews/?q=fund-45) |

**Resposta esperada**

Severity: impacto técnico (critical, major, minor). Priority: ordem de correção para negócio (P1, P2). Alta severity pode ter baixa priority e vice-versa.

**Pontos-chave**

- Crash = high severity
- Typo em admin = low severity, maybe high priority
- PO define priority; QA propõe severity

**Dica para entrevista**

Exemplo clássico — domine para entrevista júnior.

---

<a id="fund-46"></a>
### 47. O que é blocker bug?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-46` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-46`](/interviews/?q=fund-46) |

**Resposta esperada**

Defeito que impede progresso — build não sobe, login quebrado, feature core inacessível. Bloqueia testing ou release até fix.

**Pontos-chave**

- Smoke failure = blocker candidate
- Comunicar imediatamente
- Retest prioritário após fix

**Dica para entrevista**

Diferencie blocker de critical — nem todo critical bloqueia.

---

<a id="fund-47"></a>
### 48. O que é test closure report?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-47` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-47`](/interviews/?q=fund-47) |

**Resposta esperada**

Documento pós-ciclo: o que foi testado, cobertura, bugs abertos/fechados, riscos residuais, recomendação go/no-go. Leve em agile — pode ser dashboard.

**Pontos-chave**

- Riscos residuais explícitos
- Métricas objetivas
- Sign-off stakeholders

**Dica para entrevista**

No-go com dados > no-go por feeling.

---

<a id="fund-48"></a>
### 49. O que é mutation testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-48` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-48`](/interviews/?q=fund-48) |

**Resposta esperada**

Ferramenta altera código (mutantes) — se testes passam, asserts são fracos. Mede qualidade da suite, não só coverage.

**Pontos-chave**

- Stryker, PIT, mutmut
- Caro computacionalmente — rodar nightly
- Complementa coverage

**Dica para entrevista**

Resposta sênior sobre "100% coverage".

---

<a id="fund-49"></a>
### 50. O que é soak testing em contexto geral?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-49` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-49`](/interviews/?q=fund-49) |

**Resposta esperada**

Carga ou operação sustentada por longo período — detecta leaks e degradação gradual. Aplica-se a performance e também apps mobile (battery drain).

**Pontos-chave**

- Horas a dias
- Monitor recursos continuamente
- Diferente de spike (súbito)

**Dica para entrevista**

Link com performance e mobile.

---

<a id="fund-50"></a>
### 51. O que é build e release?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-50` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-50`](/interviews/?q=fund-50) |

**Resposta esperada**

Build: binário/artifact compilado de uma versão do código. Release: build promovido a ambiente (staging/prod) para usuários. QA valida build antes de release.

**Pontos-chave**

- Build ID único rastreável
- Release notes para QA
- Rollback = release anterior

**Dica para entrevista**

Bug report deve incluir build version.

---

<a id="fund-51"></a>
### 52. O que é hotfix e como testar?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-51` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-51`](/interviews/?q=fund-51) |

**Resposta esperada**

Correção urgente em produção — escopo mínimo, deploy rápido. QA: sanity focado no fix + smoke regressão áreas adjacentes + monitor pós-deploy.

**Pontos-chave**

- Branch hotfix separado
- Risk acceptance documentado
- Retest completo depois se necessário

**Dica para entrevista**

Hotfix testado mal causa segundo incident.

---

<a id="fund-52"></a>
### 53. O que é compatibility testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-52` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-52`](/interviews/?q=fund-52) |

**Resposta esperada**

Valida software em combinações de OS, browser, device, resolução, versões de dependência. Matriz define escopo suportado.

**Pontos-chave**

- Matriz documentada e versionada
- Virtualization + device farm
- Pratique /mobile/ responsive

**Dica para entrevista**

Declaração "suportamos X" precisa ser testada.

---

<a id="fund-53"></a>
### 54. O que é usability testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-53` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-53`](/interviews/?q=fund-53) |

**Resposta esperada**

Avalia facilidade de uso com usuários reais ou heurísticas (Nielsen). QA pode aplicar heurísticas básicas; estudos formais envolvem UX researchers.

**Pontos-chave**

- 5 usuários encontram 85% issues (Nielsen)
- Heurísticas: visibility, consistency, error prevention
- Diferente de funcional

**Dica para entrevista**

QA flag UX confuso mesmo se "funciona".

---

<a id="fund-54"></a>
### 55. O que é recovery testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-54` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-54`](/interviews/?q=fund-54) |

**Resposta esperada**

Valida que sistema se recupera de falhas — crash restart, DB restore, failover, backup. Resiliência além de happy path.

**Pontos-chave**

- Chaos engineering em empresas maduras
- Simular kill pod, network partition
- RTO/RPO do negócio

**Dica para entrevista**

Relacionado a disaster recovery.

---

<a id="fund-55"></a>
### 56. O que é model-based testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-55` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-55`](/interviews/?q=fund-55) |

**Resposta esperada**

Modelos formais (state machine, decision table) geram casos automaticamente. Útil para sistemas complexos com muitos estados — curva de aprendizado alta.

**Pontos-chave**

- State transition diagrams
- Tools: Spec Explorer, GraphWalker
- ROI em domínios críticos (telecom, finance)

**Dica para entrevista**

Mostra conhecimento avançado sem precisar ter usado.

---

<a id="fund-56"></a>
### 57. Como definir test coverage de requisitos?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-56` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-56`](/interviews/?q=fund-56) |

**Resposta esperada**

Mapear cada req/story a ≥1 teste; medir % reqs com teste passando. Diferente de code coverage — foco em valor de negócio.

**Pontos-chave**

- Traceability matrix automatizada
- Gap analysis antes de release
- Reqs deprecated removidos da matrix

**Dica para entrevista**

100% req coverage > 100% line coverage para negócio.

---

<a id="fund-57"></a>
### 58. O que é test double (mock, stub, fake, spy)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-57` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-57`](/interviews/?q=fund-57) |

**Resposta esperada**

Objetos que substituem dependências em testes. Mock: comportamento programado + verificação. Stub: retorna dados fixos. Fake: implementação simplificada. Spy: registra chamadas.

**Pontos-chave**

- Unit tests usam doubles pesadamente
- E2E prefere real ou contract
- Terminologia Martin Fowler

**Dica para entrevista**

Dev pergunta isso — QA técnico deve saber.

---

<a id="fund-58"></a>
### 59. O que é configuration testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-58` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-58`](/interviews/?q=fund-58) |

**Resposta esperada**

Valida software com diferentes configs — env vars, feature flags, locales, permissions. Mesmo build, comportamentos diferentes.

**Pontos-chave**

- Matrix: config × feature
- 12-factor app: config no ambiente
- Pratique env switching no sandbox

**Dica para entrevista**

Bug "works on my machine" = config drift.

---

<a id="fund-59"></a>
### 60. O que é install/uninstall testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-59` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-59`](/interviews/?q=fund-59) |

**Resposta esperada**

Instalação limpa, upgrade, downgrade, uninstall limpo, permissões solicitadas, dados persistidos ou removidos corretamente.

**Pontos-chave**

- Upgrade de versão N-1 → N
- Silent install em enterprise
- Mobile: store vs sideload

**Dica para entrevista**

Upgrade path quebrado afeta retenção.

---

<a id="fund-60"></a>
### 61. O que é compliance testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-60` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-60`](/interviews/?q=fund-60) |

**Resposta esperada**

Valida aderência a regulamentos — LGPD, HIPAA, PCI-DSS, SOX. Checklists auditáveis, evidências formais, ambientes controlados.

**Pontos-chave**

- QA + legal/compliance colaboram
- Audit trail de testes
- Dados sintéticos only

**Dica para entrevista**

Finance/healthcare valorizam muito.

---

<a id="fund-61"></a>
### 62. O que é chaos engineering para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-61` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-61`](/interviews/?q=fund-61) |

**Resposta esperada**

Injetar falhas controladas em prod/staging — kill instances, latency, packet loss — para validar resiliência. QA define experimentos e success criteria.

**Pontos-chave**

- Princípios Netflix Chaos Monkey
- Hypothesis-driven experiments
- Blast radius limitado

**Dica para entrevista**

Shift-right avançado — diferencial sênior.

---

<a id="fund-62"></a>
### 63. Como priorizar automação com matriz effort vs. value?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-62` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-62`](/interviews/?q=fund-62) |

**Resposta esperada**

Eixo value: frequência × risco × estabilidade. Eixo effort: complexidade × flakiness potencial. Automatize quadrante high value, low effort primeiro.

**Pontos-chave**

- Quadrante quick wins primeiro
- Manual para low value mesmo se fácil
- Revisar trimestralmente

**Dica para entrevista**

Framework prático para "o que automatizar?".

---

<a id="fund-63"></a>
### 64. O que é sandbox environment?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-63` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-63`](/interviews/?q=fund-63) |

**Resposta esperada**

Ambiente isolado para experimentação — dados fictícios, sem impacto em prod. TestFlow é exemplo para prática de QA.

**Pontos-chave**

- Resetável e reproduzível
- Paridade parcial com prod OK
- Secrets de teste separados

**Dica para entrevista**

Mencione portais que praticou.

---

<a id="fund-64"></a>
### 65. O que é test harness?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-64` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-64`](/interviews/?q=fund-64) |

**Resposta esperada**

Infraestrutura que executa testes — runners, fixtures, reporting, CI integration. Framework + harness = execução confiável.

**Pontos-chave**

- JUnit, pytest, Mocha são harnesses
- Custom harness para needs específicos
- Harness mal configurado = flaky suite

**Dica para entrevista**

Diferencie framework de harness.

---

<a id="fund-65"></a>
### 66. O que é negative testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-65` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-65`](/interviews/?q=fund-65) |

**Resposta esperada**

Validar que sistema rejeita corretamente inputs inválidos — erros claros, sem crash, sem corrupção de dados.

**Pontos-chave**

- Todo campo de input merece negativos
- Error messages user-friendly
- Security: negativos = attack vectors

**Dica para entrevista**

Positive-only suite é cobertura ilusória.

---

<a id="fund-66"></a>
### 67. O que é end-to-end testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-66` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-66`](/interviews/?q=fund-66) |

**Resposta esperada**

Valida fluxo completo através de todas as camadas — UI, API, DB, integrações — simulando jornada real do usuário.

**Pontos-chave**

- Poucos, estáveis, críticos
- Topo da pirâmide
- Pratique E2E no sandbox web/shop

**Dica para entrevista**

E2E lento — não duplicar unit coverage.

---

<a id="fund-67"></a>
### 68. O que é observability-driven testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-67` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-67`](/interviews/?q=fund-67) |

**Resposta esperada**

Usar logs, metrics, traces de prod para informar casos de teste e detectar gaps. QA analisa dashboards antes de planejar regressão.

**Pontos-chave**

- Datadog, Grafana, OpenTelemetry
- Synthetic + RUM complementam
- Post-incident tests adicionados

**Dica para entrevista**

Shift-right com dados reais.

---

<a id="fund-68"></a>
### 69. O que é QA engineer vs. SDET?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-68` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-68`](/interviews/?q=fund-68) |

**Resposta esperada**

QA Engineer: foco estratégia, manual, automação E2E, processo. SDET: mais código — frameworks, tools, CI, infra de teste. Espectro, não binário.

**Pontos-chave**

- Títulos variam por empresa
- Ambos precisam pensar em qualidade
- Roadmap em /roadmap/

**Dica para entrevista**

Adapte resposta à vaga.

---

<a id="fund-69"></a>
### 70. O que é test environment parity?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-69` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-69`](/interviews/?q=fund-69) |

**Resposta esperada**

Quanto staging espelha prod — infra, dados, configs, integrações. Paridade alta reduz "works in staging, fails in prod".

**Pontos-chave**

- Paridade 100% é caro
- Documentar diferenças conhecidas
- Contract tests compensam gaps

**Dica para entrevista**

Comunicar limitações de paridade honestamente.

---

<a id="fund-70"></a>
### 71. O que é canary release do ponto de vista de QA?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-70` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-70`](/interviews/?q=fund-70) |

**Resposta esperada**

Deploy para subset de usuários/traffic — monitorar errors, latency, business metrics antes de full rollout. QA define smoke canary e thresholds.

**Pontos-chave**

- Rollback automático se SLO violado
- Feature flag + canary combinados
- Observar 30–60 min antes de 100%

**Dica para entrevista**

QA em canary = monitoramento ativo.

---

<a id="fund-71"></a>
### 72. Como construir quality metrics dashboard?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-71` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-71`](/interviews/?q=fund-71) |

**Resposta esperada**

Métricas: escape rate, test pass rate, flakiness %, pipeline duration, coverage req, MTTR bugs. Visível para squad — não escondido.

**Pontos-chave**

- Leading vs lagging indicators
- Evitar métricas que gamificam mal
- Review mensal com squad

**Dica para entrevista**

Dashboard concreto > buzzwords.

---

<a id="fund-72"></a>
### 73. O que é pairwise vs. orthogonal array testing?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-72` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-72`](/interviews/?q=fund-72) |

**Resposta esperada**

Ambos reduzem combinações. Pairwise: todos pares de valores testados. Orthogonal arrays: design estatístico sistemático para N fatores.

**Pontos-chave**

- Pairwise cobre maioria interações
- OA para fatores > 5 com budget fixo
- Ferramentas geram casos automaticamente

**Dica para entrevista**

Técnica combinatória para configs complexas.

---

<a id="fund-73"></a>
### 74. O que é retesting vs. regression?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-73` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-73`](/interviews/?q=fund-73) |

**Resposta esperada**

Retesting: reexecutar teste que falhou após fix — confirma correção. Regression: verificar que fix não quebrou outras áreas.

**Pontos-chave**

- Retest = escopo narrow
- Regression = escopo broad
- Ambos após bugfix

**Dica para entrevista**

Confundir os dois é erro comum em júnior.

---

<a id="fund-74"></a>
### 75. O que é test basis?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-74` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-74`](/interviews/?q=fund-74) |

**Resposta esperada**

Artefato usado como base para derivar testes — requisitos, user stories, design docs, código, regulations. Quanto melhor o basis, melhores os testes.

**Pontos-chave**

- Basis incompleto = gaps de teste
- QA questiona basis fraco cedo
- Versionamento alinhado

**Dica para entrevista**

Shift-left no basis, não só execução.

---

<a id="fund-75"></a>
### 76. Como avaliar maturity model de QA (TMMi, TMMI)?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-75` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-75`](/interviews/?q=fund-75) |

**Resposta esperada**

Modelos definem níveis de maturidade — ad hoc → managed → measured → optimized. QA lead usa para roadmap de melhoria com gaps objetivos.

**Pontos-chave**

- Não buscar nível 5 overnight
- Assessment honesto com squad
- Quick wins no nível atual

**Dica para entrevista**

Para vagas lead/principal.

---

<a id="fund-76"></a>
### 77. O que é exploratory test charter template?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-76` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-76`](/interviews/?q=fund-76) |

**Resposta esperada**

Template: Explore [target] with [resources] to discover [risks] — timebox, notas, findings. Padroniza exploração entre QAs.

**Pontos-chave**

- Charter no ticket ou session sheet
- Debrief checklist
- Métricas por charter

**Dica para entrevista**

Template mostra processo maduro.

---

<a id="fund-77"></a>
### 78. O que é sign-off em QA?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-77` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-77`](/interviews/?q=fund-77) |

**Resposta esperada**

Aprovação formal de que critérios de qualidade foram atendidos para release. Em agile, pode ser checkbox no DoD + PO approval — não necessariamente documento pesado.

**Pontos-chave**

- Riscos residuais documentados
- Sign-off ≠ zero bugs
- Responsabilidade compartilhada

**Dica para entrevista**

QA recomenda; stakeholder decide go/no-go.

---

<a id="fund-78"></a>
### 79. Como QA usa TestRail no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-78` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-78`](/interviews/?q=fund-78) |

**Resposta esperada**

Test case management — suites, runs, milestones, reports. Integração Jira bidirecional.

**Pontos-chave**

- Traceability to requirements
- Import/export cases
- Metrics: pass rate per run

**Dica para entrevista**

Cite experiência real com TestRail se possível.

---

<a id="fund-79"></a>
### 80. O que é TDD e qual relevância para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-79` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-79`](/interviews/?q=fund-79) |

**Resposta esperada**

Test-Driven Development — write failing test first, minimal code to pass, refactor. Dev practice; QA understands for collaboration.

**Pontos-chave**

- Red-Green-Refactor
- Unit level primarily
- QA reviews testability

**Dica para entrevista**

Relacione TDD com seu workflow.

---

<a id="fund-80"></a>
### 81. O que é BDD e qual relevância para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-80` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-80`](/interviews/?q=fund-80) |

**Resposta esperada**

Behavior-Driven Development — examples in Gherkin drive dev and test. Collaboration PO/Dev/QA.

**Pontos-chave**

- Pratique /bdd/
- Not silver bullet
- Living documentation

**Dica para entrevista**

Relacione BDD com seu workflow.

---

<a id="fund-81"></a>
### 82. Explique causa raiz (root cause analysis) no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-81` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-81`](/interviews/?q=fund-81) |

**Resposta esperada**

Técnica 5 Whys, fishbone diagram — encontrar causa sistêmica, não sintoma.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-82"></a>
### 83. Explique test maturity no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-82` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-82`](/interviews/?q=fund-82) |

**Resposta esperada**

Níveis ad hoc → reactive → proactive → optimized — avaliar onde time está.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-83"></a>
### 84. Explique quality gatekeeper myth no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-83` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-83`](/interviews/?q=fund-83) |

**Resposta esperada**

QA não bloqueia — habilita qualidade. Whole team responsible.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-84"></a>
### 85. Explique exploratory vs scripted ratio no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-84` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-84`](/interviews/?q=fund-84) |

**Resposta esperada**

Balance depends on risk, release cadence, automation coverage — não fórmula fixa.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-85"></a>
### 86. Explique test oracle problem no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-85` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-85`](/interviews/?q=fund-85) |

**Resposta esperada**

Quando output esperado é difícil definir — metamorphic, sampling, human judgment.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-86"></a>
### 87. Explique heuristic ORacles no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-86` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-86`](/interviews/?q=fund-86) |

**Resposta esperada**

Consistency: compare versions. Reference: spec. Statistical: sample audit.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-87"></a>
### 88. Explique testing quadrants no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-87` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-87`](/interviews/?q=fund-87) |

**Resposta esperada**

Agile testing quadrants — business facing, technology facing, support team vs critique product.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-88"></a>
### 89. Explique testing trophy no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-88` |
| **Categoria** | Fundamentos |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=fund-88`](/interviews/?q=fund-88) |

**Resposta esperada**

Kent C. Dodds — static + unit + integration > E2E heavy for frontend.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-89"></a>
### 90. Explique ice cream cone anti-pattern no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-89` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-89`](/interviews/?q=fund-89) |

**Resposta esperada**

Too many E2E, too few unit — slow fragile suite.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-90"></a>
### 91. Explique testing iceberg no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-90` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-90`](/interviews/?q=fund-90) |

**Resposta esperada**

Visible tests vs hidden — monitoring, logs, analytics also validate quality.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-91"></a>
### 92. Explique pre-mortem no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-91` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-91`](/interviews/?q=fund-91) |

**Resposta esperada**

Antes release: imaginar falha e listar causas — gera testes preventivos.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-92"></a>
### 93. Explique quality narrative no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-92` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-92`](/interviews/?q=fund-92) |

**Resposta esperada**

Comunicar qualidade para execs em risco/revenue terms — não só bug count.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-93"></a>
### 94. Explique defect clustering no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-93` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-93`](/interviews/?q=fund-93) |

**Resposta esperada**

Bugs cluster in modules — Pareto 80/20 guide test allocation.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-94"></a>
### 95. Explique pesticide paradox no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-94` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-94`](/interviews/?q=fund-94) |

**Resposta esperada**

Same tests repeated stop finding bugs — rotate, mutate, explore.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-95"></a>
### 96. Explique absence of errors fallacy no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-95` |
| **Categoria** | Fundamentos |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=fund-95`](/interviews/?q=fund-95) |

**Resposta esperada**

No bugs found ≠ quality — wrong product possible.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-96"></a>
### 97. Explique early testing saves cost no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-96` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-96`](/interviews/?q=fund-96) |

**Resposta esperada**

1-10-100 rule — fix in dev vs staging vs prod cost escalation.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-97"></a>
### 98. Explique independent testing no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-97` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-97`](/interviews/?q=fund-97) |

**Resposta esperada**

Tester independent from dev team reduces bias — mas colocation também tem valor.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-98"></a>
### 99. Explique crowdtesting no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-98` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-98`](/interviews/?q=fund-98) |

**Resposta esperada**

External testers at scale — complement internal QA for devices/locales.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-99"></a>
### 100. Explique beta feedback loop no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-99` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-99`](/interviews/?q=fund-99) |

**Resposta esperada**

Channel beta user feedback to test cases — close the loop.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-100"></a>
### 101. Explique quality coaching no contexto de QA.

| Campo | Valor |
| --- | --- |
| **ID** | `fund-100` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-100`](/interviews/?q=fund-100) |

**Resposta esperada**

QA coaches team on quality practices — not only executes tests.

**Pontos-chave**

- Practical example from experience
- Connect to team process
- Not just textbook definition

**Dica para entrevista**

Conceito + aplicação prática = resposta forte.

---

<a id="fund-101"></a>
### 102. Como QA contribui para observabilidade?

| Campo | Valor |
| --- | --- |
| **ID** | `fund-101` |
| **Categoria** | Fundamentos |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=fund-101`](/interviews/?q=fund-101) |

**Resposta esperada**

Define synthetic checks, valida dashboards de SLI, analisa traces em staging, propõe logs/assertions pós-incident.

**Pontos-chave**

- Logs estruturados facilitam debug
- Correlation ID end-to-end
- Runbooks para alertas comuns

**Dica para entrevista**

Shift-right com ownership QA.

---

## Manual & Exploratório

<a id="manual-1"></a>
### 1. Como você escreve um caso de teste?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-1` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-1`](/interviews/?q=manual-1) |

**Resposta esperada**

Um caso de teste documenta pré-condições, passos, dados de entrada, resultado esperado e pós-condições. Deve ser claro, repetível e rastreável a um requisito ou user story.

**Pontos-chave**

- ID único, título descritivo, prioridade
- Passos atômicos — um verbo por ação
- Resultado esperado objetivo e verificável
- Evitar dependência de conhecimento tribal

**Dica para entrevista**

Mencione que casos detalhados demais podem limitar exploração; balance com charters exploratórios.

---

<a id="manual-2"></a>
### 2. O que é teste exploratório e como difere de teste ad hoc?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-2` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-2`](/interviews/?q=manual-2) |

**Resposta esperada**

Teste exploratório é simultaneamente aprender, projetar e executar testes — com charter, timebox e notas. Ad hoc é informal e sem estrutura. Exploratório é disciplinado e gera relatório de findings.

**Pontos-chave**

- Charter: missão, escopo, riscos a investigar
- Session-based: timebox (ex.: 90 min) com debrief
- Heurísticas: CRUD, SFDPOT, tours

**Dica para entrevista**

Explique que exploratório complementa automação — encontra edge cases que scripts não cobrem.

---

<a id="manual-3"></a>
### 3. Como você prioriza o que testar com tempo limitado?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-3` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-3`](/interviews/?q=manual-3) |

**Resposta esperada**

Uso testes baseados em risco: impacto no negócio × probabilidade de falha × frequência de uso. Foco em fluxos críticos, áreas alteradas recentemente, integrações frágeis e histórico de defeitos.

**Pontos-chave**

- Matriz risco: alto impacto + alta probabilidade primeiro
- Smoke nos caminhos felizes críticos
- Regressão direcionada nas áreas do diff, não suite inteira cega

**Dica para entrevista**

Dê exemplo: perto de Black Friday, priorizar checkout e pagamento sobre configurações secundárias.

---

<a id="manual-4"></a>
### 4. O que é um checklist de teste?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-4` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-4`](/interviews/?q=manual-4) |

**Resposta esperada**

Lista de verificações rápidas para uma funcionalidade ou release — menos detalhado que caso de teste, mais ágil. Útil para smoke, sanity e exploração guiada.

**Pontos-chave**

- Itens curtos e verificáveis
- Bom para releases frequentes
- Complementa casos formais, não substitui regressão crítica

**Dica para entrevista**

Exemplo: checklist de login — campos, validação, lockout, redirect.

---

<a id="manual-5"></a>
### 5. Como você documenta evidências de teste?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-5` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-5`](/interviews/?q=manual-5) |

**Resposta esperada**

Screenshots, gravações, logs, HAR files, request/response, timestamps e build version. Evidência deve permitir que outra pessoa reproduza ou entenda o resultado sem você presente.

**Pontos-chave**

- Anexar ao ticket Jira/Azure DevOps
- Nomear arquivos com data + cenário
- Vídeo curto > dezenas de screenshots

**Dica para entrevista**

Mencione ferramentas: Loom, ShareX, browser DevTools.

---

<a id="manual-6"></a>
### 6. O que são heurísticas de teste (ex.: SFDPOT, CRUD)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-6` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-6`](/interviews/?q=manual-6) |

**Resposta esperada**

Mnemônicos que guiam exploração sistemática. SFDPOT: Structure, Function, Data, Platform, Operations, Time. CRUD: Create, Read, Update, Delete. Tours (FedEx, landmark) exploram áreas específicas da UI.

**Pontos-chave**

- Heurísticas não são scripts — são lentes
- James Bach e Cem Kaner popularizaram no contexto ágil
- Combinar 2–3 heurísticas por session

**Dica para entrevista**

Mostre que exploração tem método, não é "clicar aleatório".

---

<a id="manual-7"></a>
### 7. Como conduzir uma session de teste exploratório?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-7` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-7`](/interviews/?q=manual-7) |

**Resposta esperada**

Defina charter (missão, escopo, riscos), timebox (60–90 min), execute com notas contínuas, debrief ao final com findings, cobertura alcançada e follow-ups.

**Pontos-chave**

- Charter: "Explorar checkout com cupom inválido e edge cases de frete"
- Notas: o que testou, o que não testou, suspeitas
- Debrief com PO/dev se findings críticos

**Dica para entrevista**

Session-based test management (SBTM) é termo reconhecido internacionalmente.

---

<a id="manual-8"></a>
### 8. O que é pairwise testing?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-8` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-8`](/interviews/?q=manual-8) |

**Resposta esperada**

Técnica combinatória que testa pares de variáveis em vez de todas as combinações — reduz explosão combinatória mantendo boa detecção de bugs de interação.

**Pontos-chave**

- Ex.: browser × OS × idioma — ferramentas geram pares
- Não substitui testes de regras de negócio específicas
- PICT, AllPairs são geradores comuns

**Dica para entrevista**

Use quando muitas configurações independentes existem.

---

<a id="manual-9"></a>
### 9. Como testar localização (i18n) manualmente?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-9` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-9`](/interviews/?q=manual-9) |

**Resposta esperada**

Validar strings traduzidas, formatos de data/moeda/número, layout com textos longos (alemão), RTL se aplicável, pluralização e fallback de idioma.

**Pontos-chave**

- Trocar locale no app ou header Accept-Language
- Pseudo-localização detecta strings hardcoded
- Pratique em /i18n/ do sandbox

**Dica para entrevista**

Bug comum: concatenação "Hello " + name quebra em idiomas com ordem diferente.

---

<a id="manual-10"></a>
### 10. Como montar uma estratégia de teste exploratório para release?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-10` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-10`](/interviews/?q=manual-10) |

**Resposta esperada**

Mapear áreas de risco do diff, alocar charters por tester, timebox paralelo, consolidar findings em triage, priorizar retest de fixes. Complementa automação — não compete.

**Pontos-chave**

- Risco × mudança recente × histórico de bugs
- Charters rotativos para evitar viés
- Métricas: findings por hora, severidade, áreas descobertas

**Dica para entrevista**

Para release crítico, combine tour guiado + exploração livre.

---

<a id="manual-11"></a>
### 11. O que é UAT e qual o papel do QA?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-11` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-11`](/interviews/?q=manual-11) |

**Resposta esperada**

User Acceptance Testing valida que o sistema atende necessidades de negócio — conduzido por usuários finais ou PO. QA facilita ambiente, dados, scripts de apoio, triagem de feedback e regressão pós-ajustes.

**Pontos-chave**

- UAT ≠ QA funcional — perspectiva diferente
- QA prepara cenários realistas de negócio
- Documentar sign-off formal

**Dica para entrevista**

QA não "aprova" sozinho em UAT — usuário de negócio assina.

---

<a id="manual-12"></a>
### 12. Como testar compatibilidade cross-browser?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-12` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-12`](/interviews/?q=manual-12) |

**Resposta esperada**

Defina matriz suportada (Chrome, Firefox, Safari, Edge × versões). Priorize fluxos críticos. Use BrowserStack/Sauce para coverage; manual para Safari/iOS real quando possível.

**Pontos-chave**

- CSS/JS diferenças, date pickers, file upload
- Mobile viewport + desktop
- Automação multi-browser: Playwright projects

**Dica para entrevista**

Não teste todos os browsers para todo cenário — risk-based matrix.

---

<a id="manual-13"></a>
### 13. O que é error guessing?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-13` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-13`](/interviews/?q=manual-13) |

**Resposta esperada**

Técnica baseada em experiência para antecipar onde o software falha — campos nulos, divisão por zero, concorrência, timeout, double submit. Complementa técnicas formais.

**Pontos-chave**

- Histórico de bugs da área informa palpites
- Lista de "coisas que sempre quebram": paginação, sort, upload
- Experiente ≠ ad hoc — documente cenários descobertos

**Dica para entrevista**

Converta bons palpites em casos automatizados depois.

---

<a id="manual-14"></a>
### 14. Como validar requisitos antes de testar?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-14` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-14`](/interviews/?q=manual-14) |

**Resposta esperada**

Review de user stories: critérios testáveis, completude, consistência, dependências, NFRs. Questionar ambiguidades no refinement — mais barato que bug tardio.

**Pontos-chave**

- INVEST para stories
- Perguntas: "O que acontece se…?", "Qual mensagem de erro?"
- Prototipar casos negativos cedo

**Dica para entrevista**

QA proativo no refinement é diferencial em entrevistas.

---

<a id="manual-15"></a>
### 15. Como balancear documentação vs. velocidade em Agile?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-15` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-15`](/interviews/?q=manual-15) |

**Resposta esperada**

Documente o mínimo valioso: critérios de aceite, casos críticos, charters exploratórios resumidos, automação como documentação viva. Evite planos de teste de 100 páginas que ninguém lê.

**Pontos-chave**

- Living documentation: BDD features, README de testes
- Confluence/wiki para decisões de qualidade
- Retrospectiva ajusta nível de doc

**Dica para entrevista**

Automação bem nomeada substitui centenas de casos manuais repetitivos.

---

<a id="manual-16"></a>
### 16. Como testar offline/intermitente em mobile?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-16` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-16`](/interviews/?q=manual-16) |

**Resposta esperada**

Airplane mode, network throttling, sync ao reconectar, conflict resolution, mensagens ao usuário, cache integrity.

**Pontos-chave**

- Charles Proxy para simular 3G/loss
- Background/foreground transitions
- PWA offline em /mobile/

**Dica para entrevista**

Usuário no metrô é cenário real — não edge case.

---

<a id="manual-17"></a>
### 17. O que verificar em release de app (App Store/Play Store)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-17` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-17`](/interviews/?q=manual-17) |

**Resposta esperada**

Metadata, screenshots, permissions, privacy policy, version code, release notes, staged rollout, crash-free rate monitor pós-launch.

**Pontos-chave**

- TestFlight/Internal testing antes prod
- Phased rollout 10% → 100%
- Hotfix path preparado

**Dica para entrevista**

Store rejection por permission undeclared é evitável.

---

<a id="manual-18"></a>
### 18. Como testar push notifications?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-18` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-18`](/interviews/?q=manual-18) |

**Resposta esperada**

Recebimento foreground/background/killed, tap action, deep link, permission prompt, opt-out, payload personalizado, rate limit.

**Pontos-chave**

- FCM/APNs sandbox environment
- Não spam em teste — use test segment
- Badge count iOS

**Dica para entrevista**

Notification pode ser único link com promo — testar jornada.

---

<a id="manual-19"></a>
### 19. Como testar biometria (Face ID / fingerprint)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-19` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-19`](/interviews/?q=manual-19) |

**Resposta esperada**

Simuladores têm toggle biometric; validar fallback PIN, lockout, change biometric mid-flow, error states.

**Pontos-chave**

- Nunca biometric real em CI
- Secure enclave behavior device-only
- Accessibility: alternative auth

**Dica para entrevista**

Regulated apps (bank) exigem cenários extensos.

---

<a id="manual-20"></a>
### 20. Como testar cookies e consent (LGPD/GDPR)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-20` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-20`](/interviews/?q=manual-20) |

**Resposta esperada**

Banner aparece, opt-in/out funciona, cookies não essenciais bloqueados antes consent, persistência preferência, analytics respeitando escolha.

**Pontos-chave**

- Região EU vs BR behavior
- Re-open preferences link
- No pre-checked boxes

**Dica para entrevista**

Compliance bug pode gerar multa — severity alta.

---

<a id="manual-21"></a>
### 21. O que testar em email transacional?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-21` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-21`](/interviews/?q=manual-21) |

**Resposta esperada**

Recebimento, assunto, links funcionam, personalização correta, unsubscribe, spam score, render mobile, idioma. Mailhog/Mailtrap em test env.

**Pontos-chave**

- Reset password flow end-to-end
- Não enviar email real em teste automatizado
- Timing: email dentro SLA

**Dica para entrevista**

Link expirado em email = support ticket garantido.

---

<a id="manual-22"></a>
### 22. Como testar formulário de cadastro?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-22` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-22`](/interviews/?q=manual-22) |

**Resposta esperada**

Validar campos obrigatórios, formatos (email, CPF), confirmação senha, mensagens erro, submit duplo, persistência, email confirmação se aplicável.

**Pontos-chave**

- Boundary: senha min/max length
- SQL injection em campos texto
- Tab order e a11y

**Dica para entrevista**

Formulário é clássico de entrevista júnior.

---

<a id="manual-23"></a>
### 23. Como testar fluxo de login?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-23` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-23`](/interviews/?q=manual-23) |

**Resposta esperada**

Credenciais válidas/inválidas, lockout após N tentativas, remember me, logout, sessão expirada, redirect pós-login, OAuth social login.

**Pontos-chave**

- Sandbox web portals
- Cookie/session inspection
- Concurrent sessions

**Dica para entrevista**

Login quebrado = blocker total.

---

<a id="manual-24"></a>
### 24. Como testar busca/search?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-24` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-24`](/interviews/?q=manual-24) |

**Resposta esperada**

Termo válido, vazio, especial chars, SQL injection, sem resultados, paginação resultados, sort, filtros combinados, performance com muitos resultados.

**Pontos-chave**

- Unicode e emoji em busca
- Autocomplete suggestions
- Case sensitivity

**Dica para entrevista**

Search mal testado frustra usuários.

---

<a id="manual-25"></a>
### 25. Como testar carrinho de compras?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-25` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-25`](/interviews/?q=manual-25) |

**Resposta esperada**

Add/remove items, quantidade, persistência sessão, cupom, frete, impostos, estoque esgotado mid-checkout, abandon cart.

**Pontos-chave**

- Pratique /shop/ sandbox
- Race: último item em estoque
- Price change during checkout

**Dica para entrevista**

E-commerce clássico — domine cenários.

---

<a id="manual-26"></a>
### 26. Como testar pagamento (sem cartão real)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-26` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-26`](/interviews/?q=manual-26) |

**Resposta esperada**

Gateways sandbox (Stripe test mode), cartões teste, 3DS flow, declined card, refund, webhook confirmation, idempotency.

**Pontos-chave**

- Nunca cartão real em test env
- Webhook delay e retry
- Currency e rounding

**Dica para entrevista**

PCI: nunca logar PAN completo.

---

<a id="manual-27"></a>
### 27. Como testar upload de arquivos?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-27` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-27`](/interviews/?q=manual-27) |

**Resposta esperada**

Tipos permitidos/bloqueados, tamanho max, múltiplos arquivos, cancel upload, virus scan, preview, filename special chars.

**Pontos-chave**

- Sandbox /files/
- Empty file, corrupted file
- Concurrent uploads

**Dica para entrevista**

Upload é superfície de ataque — teste negativos.

---

<a id="manual-28"></a>
### 28. Como testar paginação?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-28` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-28`](/interviews/?q=manual-28) |

**Resposta esperada**

First/prev/next/last page, page size change, total count accuracy, empty page, page beyond max, URL params persistência.

**Pontos-chave**

- Off-by-one clássico
- Sort + pagination interaction
- Performance page 1000

**Dica para entrevista**

Paginação quebra em edge cases constantemente.

---

<a id="manual-29"></a>
### 29. Como testar ordenação (sort)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-29` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-29`](/interviews/?q=manual-29) |

**Resposta esperada**

Sort asc/desc por coluna, multi-column sort, sort + filter, null values position, stable sort, default sort.

**Pontos-chave**

- Numeric vs alphabetic sort
- Locale-aware sort
- Sort indicator UI

**Dica para entrevista**

Sort errado = dados "errados" para usuário.

---

<a id="manual-30"></a>
### 30. Como testar filtros?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-30` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-30`](/interviews/?q=manual-30) |

**Resposta esperada**

Single filter, combined filters, clear filters, no results, filter persistence URL/state, filter + pagination.

**Pontos-chave**

- Filter overlap edge cases
- Date range filters timezone
- Performance many filters

**Dica para entrevista**

Filtros complexos = matriz combinatória.

---

<a id="manual-31"></a>
### 31. Como testar notificações in-app?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-31` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-31`](/interviews/?q=manual-31) |

**Resposta esperada**

Trigger conditions, dismiss, mark read, badge count, real-time vs poll, permission prompt, history page.

**Pontos-chave**

- WebSocket vs polling
- Notification overflow
- Cross-tab sync

**Dica para entrevista**

Relacionado a /ws/ sandbox.

---

<a id="manual-32"></a>
### 32. Como testar drag and drop?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-32` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-32`](/interviews/?q=manual-32) |

**Resposta esperada**

Drag válido, drop zones, cancel drag, touch devices, keyboard alternative (a11y), reorder lists.

**Pontos-chave**

- HTML5 DnD vs library
- Mobile drag gestures
- Undo after reorder

**Dica para entrevista**

DnD é frequentemente a11y problem.

---

<a id="manual-33"></a>
### 33. Como testar date/time pickers?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-33` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-33`](/interviews/?q=manual-33) |

**Resposta esperada**

Timezone handling, DST transition, min/max date, invalid manual input, locale format, keyboard entry.

**Pontos-chave**

- UTC storage vs local display
- Leap year Feb 29
- Past date blocked for booking

**Dica para entrevista**

Datetime bugs são sutis — sempre testar TZ.

---

<a id="manual-34"></a>
### 34. Como testar concorrência manualmente?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-34` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-34`](/interviews/?q=manual-34) |

**Resposta esperada**

Duas abas/usuários editando mesmo recurso, double submit, race on last inventory item. Reproduzir timing-sensitive bugs.

**Pontos-chave**

- Duas sessões browser incognito
- Network throttling aumenta race window
- Documentar steps exatos

**Dica para entrevista**

Concorrência difícil — combinar manual + load test.

---

<a id="manual-35"></a>
### 35. Como testar links e navegação?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-35` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-35`](/interviews/?q=manual-35) |

**Resposta esperada**

Links internos/externos, broken links, back button, breadcrumbs, deep links, 404 page, redirect chains.

**Pontos-chave**

- Link checker tools
- target=_blank security
- Navigation state preserved

**Dica para entrevista**

404 em fluxo crítico = bad UX.

---

<a id="manual-36"></a>
### 36. Como testar responsividade?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-36` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-36`](/interviews/?q=manual-36) |

**Resposta esperada**

Breakpoints mobile/tablet/desktop, orientação, touch targets, menu hamburger, scroll horizontal indesejado.

**Pontos-chave**

- DevTools device mode + real device
- Sandbox /mobile/
- Content reflow

**Dica para entrevista**

Responsive ≠ mobile app testing.

---

<a id="manual-37"></a>
### 37. Como testar tabelas de dados?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-37` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-37`](/interviews/?q=manual-37) |

**Resposta esperada**

Column headers, sort, filter, row selection, bulk actions, empty state, loading state, export CSV.

**Pontos-chave**

- Large dataset performance
- Sticky header scroll
- Accessibility table markup

**Dica para entrevista**

Data grids são complexos — foco em edge cases.

---

<a id="manual-38"></a>
### 38. Como testar modals e dialogs?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-38` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-38`](/interviews/?q=manual-38) |

**Resposta esperada**

Open/close ESC, click outside, focus trap, scroll lock, nested modals, confirm/cancel actions.

**Pontos-chave**

- Focus returns to trigger
- Screen reader announcement
- Z-index stacking

**Dica para entrevista**

Modal trap é bug a11y comum.

---

<a id="manual-39"></a>
### 39. Como testar tooltips e popovers?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-39` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-39`](/interviews/?q=manual-39) |

**Resposta esperada**

Hover trigger, keyboard focus, content accuracy, position viewport edge, dismiss behavior.

**Pontos-chave**

- Touch devices: tap instead hover
- Long content truncation
- Dynamic content update

**Dica para entrevista**

Hover-only = inacessível em mobile.

---

<a id="manual-40"></a>
### 40. Como testar autocomplete/typeahead?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-40` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-40`](/interviews/?q=manual-40) |

**Resposta esperada**

Debounce, min chars, no results, special chars, select item, keyboard nav, API error handling.

**Pontos-chave**

- XSS in suggestions
- Performance large dataset
- Recent searches

**Dica para entrevista**

Autocomplete lento frustra usuários.

---

<a id="manual-41"></a>
### 41. Como conduzir bug bash / testathon?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-41` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-41`](/interviews/?q=manual-41) |

**Resposta esperada**

Organizar sessão timeboxed com todos do time testando área — diversidade de perspectivas encontra bugs únicos. QA facilita, triage findings depois.

**Pontos-chave**

- Prêmio gamification opcional
- Charter por participante
- Consolidar duplicatas

**Dica para entrevista**

Bug bash antes de major release.

---

<a id="manual-42"></a>
### 42. Como testar sem requisitos formais?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-42` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-42`](/interviews/?q=manual-42) |

**Resposta esperada**

Exploratório charter, reverse engineer prod concorrente, falar com CS/support, analisar analytics, inferir de código/API docs.

**Pontos-chave**

- Documentar assumptions
- Validar com PO depois
- Risco maior — comunicar

**Dica para entrevista**

Startup reality — QA adaptável.

---

<a id="manual-43"></a>
### 43. Como testar export/import de dados?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-43` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-43`](/interviews/?q=manual-43) |

**Resposta esperada**

Formato correto, encoding UTF-8, large files, invalid import, partial import rollback, column mapping.

**Pontos-chave**

- Excel CSV delimiter locale
- PII in export audit
- Import duplicate handling

**Dica para entrevista**

Import corrompe DB se mal testado.

---

<a id="manual-44"></a>
### 44. Como testar permissões/roles (manual)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-44` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-44`](/interviews/?q=manual-44) |

**Resposta esperada**

Matriz role × action — admin pode, user comum não pode, guest read-only. UI hiding ≠ security — testar API também.

**Pontos-chave**

- Horizontal privilege escalation
- Role change mid-session
- Default least privilege

**Dica para entrevista**

UI esconde botão mas API exposta = bug.

---

<a id="manual-45"></a>
### 45. Como testar mensagens de erro?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-45` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-45`](/interviews/?q=manual-45) |

**Resposta esperada**

Clareza, actionable, sem stack trace ao usuário, i18n, consistent tone, error code para suporte.

**Pontos-chave**

- Generic vs specific errors
- Security: não revelar se email existe
- Retry guidance

**Dica para entrevista**

Bad error messages geram tickets suporte.

---

<a id="manual-46"></a>
### 46. Como testar infinite scroll?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-46` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-46`](/interviews/?q=manual-46) |

**Resposta esperada**

Load more on scroll, end of list, performance many items, scroll position restore back nav, empty state.

**Pontos-chave**

- Memory leak long session
- Duplicate items on reload
- Scroll jump on insert

**Dica para entrevista**

Infinite scroll = performance + UX test.

---

<a id="manual-47"></a>
### 47. Como testar multi-step wizard?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-47` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-47`](/interviews/?q=manual-47) |

**Resposta esperada**

Next/back navigation, data persistence between steps, validation per step, skip optional steps, abandon mid-flow.

**Pontos-chave**

- Browser refresh mid-wizard
- Edit previous step
- Summary review step

**Dica para entrevista**

Wizard state loss = abandono.

---

<a id="manual-48"></a>
### 48. Como testar preview mode?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-48` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-48`](/interviews/?q=manual-48) |

**Resposta esperada**

Draft vs published content, preview URL token, permissions quem pode preview, changes not visible until publish.

**Pontos-chave**

- Share preview link expiry
- SEO: noindex preview
- Cache invalidation on publish

**Dica para entrevista**

CMS preview mal testado vaza conteúdo.

---

<a id="manual-49"></a>
### 49. Como criar test ideas a partir de user journey map?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-49` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-49`](/interviews/?q=manual-49) |

**Resposta esperada**

Mapear touchpoints, emoções, pain points — cada pain point vira charter exploratório. Conecta QA a UX/negócio.

**Pontos-chave**

- Journey map workshop com PO/UX
- Priorizar pain points críticos
- Metrics: task success rate

**Dica para entrevista**

Mostra visão holística de qualidade.

---

<a id="manual-50"></a>
### 50. Como testar copy to clipboard?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-50` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=manual-50`](/interviews/?q=manual-50) |

**Resposta esperada**

Copy action, pasted content correct, permission prompt browser, fallback se unsupported, feedback toast.

**Pontos-chave**

- Secure context HTTPS required
- Format preserved plain vs rich
- Accessibility announcement

**Dica para entrevista**

Parece trivial — edge cases existem.

---

<a id="manual-51"></a>
### 51. Como testar dark mode / theme toggle?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-51` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-51`](/interviews/?q=manual-51) |

**Resposta esperada**

Toggle persistence, all components styled, contrast ratios, images/icons, system preference sync, flash on load.

**Pontos-chave**

- FOUC theme switch
- Charts and third-party widgets
- Email templates separate

**Dica para entrevista**

Dark mode incompleto = visual bugs.

---

<a id="manual-52"></a>
### 52. Como testar rich text editor?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-52` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-52`](/interviews/?q=manual-52) |

**Resposta esperada**

Formatting, paste from Word, embed images, XSS in content, undo/redo, maxlength, save/load HTML.

**Pontos-chave**

- Sanitization on display
- Collaborative editing conflicts
- Accessibility toolbar

**Dica para entrevista**

WYSIWYG = XSS surface.

---

<a id="manual-53"></a>
### 53. Como aplicar tours heuristics (FCUBED, etc.)?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-53` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-53`](/interviews/?q=manual-53) |

**Resposta esperada**

Tours: config tour, landmark tour, menu tour — cada um explora dimensão diferente da app sistematicamente.

**Pontos-chave**

- FedEx tour: CRUD completo
- Landmark: navegar só por logos/icons
- Documentar coverage por tour

**Dica para entrevista**

Heurísticas nomeadas mostram expertise exploratório.

---

<a id="manual-54"></a>
### 54. Como testar mapas e geolocalização?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-54` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-54`](/interviews/?q=manual-54) |

**Resposta esperada**

Permission prompt, location accuracy, mock GPS, offline maps, marker clustering, geofencing.

**Pontos-chave**

- Mock location dev tools
- Privacy: location not stored excess
- Different map providers

**Dica para entrevista**

LGPD: consent para localização.

---

<a id="manual-55"></a>
### 55. Como testar chat/messaging features?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-55` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-55`](/interviews/?q=manual-55) |

**Resposta esperada**

Send/receive, typing indicator, read receipts, attachments, offline queue, notification, history pagination.

**Pontos-chave**

- Real-time delivery order
- Message edit/delete
- End-to-end encryption if claimed

**Dica para entrevista**

Messaging = stateful + real-time complexity.

---

<a id="manual-56"></a>
### 56. Como testar e-commerce checkout?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-56` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-56`](/interviews/?q=manual-56) |

**Resposta esperada**

Validar carrinho, endereço, frete, imposto, pagamento, confirmação e email — incluindo abandono e retry.

**Pontos-chave**

- Pratique /shop/
- Promo codes e limites
- Estoque zero mid-checkout

**Dica para entrevista**

Use risk-based approach — happy path + negativos + NFRs.

---

<a id="manual-57"></a>
### 57. Quais edge cases são críticos em e-commerce checkout?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-57` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-57`](/interviews/?q=manual-57) |

**Resposta esperada**

Mapeie estados inválidos, concorrência, timeout, permissões e dados boundary específicos de e-commerce checkout.

**Pontos-chave**

- Liste 5+ edge cases concretos
- Priorize por impacto negócio
- Automatize regressão dos críticos

**Dica para entrevista**

Edge cases específicos > lista genérica.

---

<a id="manual-58"></a>
### 58. Como testar SaaS onboarding?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-58` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-58`](/interviews/?q=manual-58) |

**Resposta esperada**

Wizard signup, trial, feature discovery, upgrade prompt, downgrade — first-run experience crítica para retenção.

**Pontos-chave**

- Empty state UX
- Skip steps e resume
- Analytics funnel alignment

**Dica para entrevista**

Use risk-based approach — happy path + negativos + NFRs.

---

<a id="manual-59"></a>
### 59. Quais edge cases são críticos em SaaS onboarding?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-59` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-59`](/interviews/?q=manual-59) |

**Resposta esperada**

Mapeie estados inválidos, concorrência, timeout, permissões e dados boundary específicos de SaaS onboarding.

**Pontos-chave**

- Liste 5+ edge cases concretos
- Priorize por impacto negócio
- Automatize regressão dos críticos

**Dica para entrevista**

Edge cases específicos > lista genérica.

---

<a id="manual-60"></a>
### 60. Como testar admin dashboard?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-60` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-60`](/interviews/?q=manual-60) |

**Resposta esperada**

CRUD entidades, bulk actions, audit log, permissions, export — área admin frequentemente menos testada.

**Pontos-chave**

- Admin ≠ superuser always
- Destructive action confirm
- Pagination large datasets

**Dica para entrevista**

Use risk-based approach — happy path + negativos + NFRs.

---

<a id="manual-61"></a>
### 61. Quais edge cases são críticos em admin dashboard?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-61` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-61`](/interviews/?q=manual-61) |

**Resposta esperada**

Mapeie estados inválidos, concorrência, timeout, permissões e dados boundary específicos de admin dashboard.

**Pontos-chave**

- Liste 5+ edge cases concretos
- Priorize por impacto negócio
- Automatize regressão dos críticos

**Dica para entrevista**

Edge cases específicos > lista genérica.

---

<a id="manual-62"></a>
### 62. Como testar reporting module?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-62` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-62`](/interviews/?q=manual-62) |

**Resposta esperada**

Filtros data, aggregations, export PDF/CSV, timezone, empty data, performance com anos de histórico.

**Pontos-chave**

- Correct totals vs sum rows
- Drill-down navigation
- Print layout

**Dica para entrevista**

Use risk-based approach — happy path + negativos + NFRs.

---

<a id="manual-63"></a>
### 63. Quais edge cases são críticos em reporting module?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-63` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-63`](/interviews/?q=manual-63) |

**Resposta esperada**

Mapeie estados inválidos, concorrência, timeout, permissões e dados boundary específicos de reporting module.

**Pontos-chave**

- Liste 5+ edge cases concretos
- Priorize por impacto negócio
- Automatize regressão dos críticos

**Dica para entrevista**

Edge cases específicos > lista genérica.

---

<a id="manual-64"></a>
### 64. Como testar notification preferences?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-64` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-64`](/interviews/?q=manual-64) |

**Resposta esperada**

Opt-in/out por canal (email, SMS, push), frequency, unsubscribe one-click, legal compliance.

**Pontos-chave**

- Default preferences GDPR
- Sync across devices
- Immediate effect after save

**Dica para entrevista**

Use risk-based approach — happy path + negativos + NFRs.

---

<a id="manual-65"></a>
### 65. Quais edge cases são críticos em notification preferences?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-65` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-65`](/interviews/?q=manual-65) |

**Resposta esperada**

Mapeie estados inválidos, concorrência, timeout, permissões e dados boundary específicos de notification preferences.

**Pontos-chave**

- Liste 5+ edge cases concretos
- Priorize por impacto negócio
- Automatize regressão dos críticos

**Dica para entrevista**

Edge cases específicos > lista genérica.

---

<a id="manual-66"></a>
### 66. Como QA usa Charles Proxy no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-66` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=manual-66`](/interviews/?q=manual-66) |

**Resposta esperada**

HTTP proxy — inspect/modify traffic, throttle, SSL proxy. Debug mobile and web API calls.

**Pontos-chave**

- Map local/remote
- Breakpoints on requests
- Export HAR for bug report

**Dica para entrevista**

Cite experiência real com Charles Proxy se possível.

---

<a id="manual-67"></a>
### 67. Como testar fluxo de cancelamento/estorno?

| Campo | Valor |
| --- | --- |
| **ID** | `manual-67` |
| **Categoria** | Manual & Exploratório |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=manual-67`](/interviews/?q=manual-67) |

**Resposta esperada**

Cancel order, refund payment, inventory restore, email notification, partial refund, idempotency double-click cancel.

**Pontos-chave**

- Financial reconciliation
- Webhook payment provider
- Pratique /shop/ checkout

**Dica para entrevista**

Fluxos financeiros reversos são high risk.

---

## Automação

<a id="auto-1"></a>
### 1. Por que automatizar testes? Quando NÃO automatizar?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-1` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-1`](/interviews/?q=auto-1) |

**Resposta esperada**

Automação dá feedback rápido e repetível, reduz regressão manual e libera QA para exploração. Não automatize o que muda muito, tem ROI baixo, depende de julgamento humano ou UI instável sem estratégia de espera.

**Pontos-chave**

- Automatize: regressão estável, APIs, smoke crítico, contratos
- Evite: features experimentais, testes únicos, validação visual subjetiva sem baseline
- Automação é código — exige manutenção

**Dica para entrevista**

Cite a pirâmide: não comece automatizando só E2E frágil.

---

<a id="auto-2"></a>
### 2. O que é Page Object Model (POM)?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-2` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-2`](/interviews/?q=auto-2) |

**Resposta esperada**

POM encapsula elementos e ações de uma página/tela em uma classe ou módulo. Testes chamam métodos de alto nível ("loginAsUser") em vez de seletores espalhados — reduz duplicação e facilita manutenção quando a UI muda.

**Pontos-chave**

- Uma page object por tela ou componente significativo
- Seletores estáveis: data-testid > role > texto
- Não misturar asserções de negócio dentro do page object (depende do time)

**Dica para entrevista**

Mencione Cypress/Playwright support pages em /cypress/ e /playwright/.

---

<a id="auto-3"></a>
### 3. Como escolher seletores estáveis para automação web?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-3` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-3`](/interviews/?q=auto-3) |

**Resposta esperada**

Priorize atributos dedicados a teste (data-testid), roles ARIA e labels acessíveis. Evite XPath frágil, classes CSS geradas e índices. Seletores devem sobreviver a refactors visuais menores.

**Pontos-chave**

- data-testid: explícito, estável, recomendado pelo sandbox
- getByRole + name: alinha com a11y
- Evitar: nth-child, IDs dinâmicos, texto que muda com i18n

**Dica para entrevista**

Pratique em /web/ e /stability/ — o Flaky Lab mostra o oposto do que você quer.

---

<a id="auto-4"></a>
### 4. O que é um teste flaky e como você lida?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-4` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-4`](/interviews/?q=auto-4) |

**Resposta esperada**

Teste flaky passa e falha intermitentemente sem mudança de código — geralmente por timing, dados, ambiente ou dependências externas. Tratar causa raiz: waits explícitos, isolamento de dados, retry apenas como último recurso, quarentena com ticket.

**Pontos-chave**

- Nunca "só rodar de novo" sem investigar
- Reproduzir localmente, adicionar logs, reduzir paralelismo
- Métricas de flakiness no CI; bloquear merge se acima do threshold

**Dica para entrevista**

Referencie /stability/ com 8 padrões intencionais de instabilidade.

---

<a id="auto-5"></a>
### 5. Explique a pirâmide de testes e trade-offs de cada camada.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-5` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-5`](/interviews/?q=auto-5) |

**Resposta esperada**

Base: muitos unit tests (rápidos, baratos, feedback local). Meio: integração/API/component. Topo: poucos E2E (lentos, frágeis, alto valor de confiança). Inverter a pirâmide (ice cream cone) gera suite lenta e instável.

**Pontos-chave**

- Unit: lógica pura, mocks, ms de execução
- API/integração: contratos, banco, filas — bom ROI
- E2E: jornadas críticas do usuário — smoke + happy path

**Dica para entrevista**

Deep-link /pyramid/?layer=e2e na resposta se estiver em entrevista técnica ao vivo.

---

<a id="auto-6"></a>
### 6. Como estruturar um framework de automação do zero?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-6` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-6`](/interviews/?q=auto-6) |

**Resposta esperada**

Defina camadas (specs, pages, fixtures, helpers, config), convenções de naming, gestão de dados, relatórios, integração CI, e ownership. Escolha stack alinhada ao time (Cypress, Playwright, pytest). Documente como rodar local e no pipeline.

**Pontos-chave**

- Config por ambiente via env vars, nunca secrets no repo
- Fixtures/factories para dados determinísticos
- Tags para smoke vs. regressão
- Paralelismo e artefatos (screenshot, trace) em falha

**Dica para entrevista**

Mencione SOLID aplicado a test code — DRY sem over-abstraction.

---

<a id="auto-7"></a>
### 7. Qual a diferença entre Cypress e Selenium?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-7` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-7`](/interviews/?q=auto-7) |

**Resposta esperada**

Cypress roda in-browser com API fluente, auto-wait, time travel — ideal para apps web modernos, mas limitado a JS e mesma origin em alguns casos. Selenium WebDriver é multi-linguagem, multi-browser, padrão W3C — mais flexível, mais verboso.

**Pontos-chave**

- Cypress: DX excelente, debug fácil, component testing
- Selenium: Grid, mobile via Appium, legado enterprise
- Playwright compete em ambos os mundos hoje

**Dica para entrevista**

Sandbox tem /cypress/ e /playwright/ — cite experiência real.

---

<a id="auto-8"></a>
### 8. O que é um fixture em testes automatizados?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-8` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-8`](/interviews/?q=auto-8) |

**Resposta esperada**

Dado ou estado preparado antes do teste — usuário logado, produto no carrinho, mock de API. Garante isolamento e repetibilidade. Setup/teardown ou hooks beforeEach/afterEach.

**Pontos-chave**

- Fixture ≠ hardcode no teste
- Factory pattern para criar entidades
- Limpar estado após teste — DB, cache, cookies

**Dica para entrevista**

Cypress cy.fixture() e Playwright test fixtures são exemplos.

---

<a id="auto-9"></a>
### 9. O que significa headless browser?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-9` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-9`](/interviews/?q=auto-9) |

**Resposta esperada**

Browser sem UI gráfica — usado em CI para velocidade e servidores sem display. Chromium, Firefox e WebKit têm modo headless. Comportamento deve ser igual ao headed; exceções existem (PDF, alguns codecs).

**Pontos-chave**

- CI roda headless por padrão
- Debug local: headed + slowMo
- Screenshots/traces compensam falta de UI

**Dica para entrevista**

Se teste passa headed e falha headless, investigue timing/viewport.

---

<a id="auto-10"></a>
### 10. Como mockar APIs em testes E2E?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-10` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-10`](/interviews/?q=auto-10) |

**Resposta esperada**

Interceptar requests (cy.intercept, page.route) e retornar respostas controladas — isola frontend, acelera testes, simula erros. Cuidado: mock excessivo vira teste de mock, não integração.

**Pontos-chave**

- Mock: cenários de erro 500, timeout, payload edge
- Stub parcial: só endpoints instáveis
- Contract tests validam API real separadamente

**Dica para entrevista**

Padrão: E2E com mock leve + suite API sem mock.

---

<a id="auto-11"></a>
### 11. O que é data-driven testing?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-11` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-11`](/interviews/?q=auto-11) |

**Resposta esperada**

Mesmo teste executado com múltiplos conjuntos de dados — CSV, JSON, parametrized tests. Reduz duplicação e aumenta cobertura de combinações.

**Pontos-chave**

- pytest.mark.parametrize, JUnit @Parameterized
- Separar dados do código do teste
- Tag cenários negativos explicitamente

**Dica para entrevista**

Exemplo: login válido, senha errada, user locked, campos vazios — um test, 4 rows.

---

<a id="auto-12"></a>
### 12. Explicit wait vs. implicit wait vs. fluent wait?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-12` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-12`](/interviews/?q=auto-12) |

**Resposta esperada**

Implicit: timeout global do driver para encontrar elemento. Explicit: espera condição específica (clickable, visible). Fluent: polling com intervalo e ignore exceptions. Prefer explicit/ auto-wait frameworks modernos.

**Pontos-chave**

- Selenium: WebDriverWait + ExpectedConditions
- Playwright/Cypress: auto-retry built-in
- Evite Thread.sleep — causa flaky ou suite lenta

**Dica para entrevista**

Flaky Lab em /stability/ demonstra waits errados.

---

<a id="auto-13"></a>
### 13. Como organizar tags/annotations para suites?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-13` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-13`](/interviews/?q=auto-13) |

**Resposta esperada**

Tags categorizam testes: @smoke, @regression, @api, @slow. CI filtra por tag — smoke no PR, regressão nightly. Convenção documentada e enforced no code review.

**Pontos-chave**

- Smoke: < 10 min, caminhos críticos
- Regressão: completa, paralelizada
- Quarantine tag para flaky em investigação

**Dica para entrevista**

Cypress grep, Playwright grep, pytest markers — mesmo conceito.

---

<a id="auto-14"></a>
### 14. O que é visual regression testing?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-14` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-14`](/interviews/?q=auto-14) |

**Resposta esperada**

Compara screenshots baseline vs. atual — detecta mudanças visuais não intencionais. Ferramentas: Percy, Applitools, BackstopJS, Playwright snapshot.

**Pontos-chave**

- Baseline aprovada manualmente na primeira run
- Falsos positivos: fonts, animações, ads — estabilize
- Pratique em /visual/ do sandbox

**Dica para entrevista**

Não substitui teste funcional — complementa para UI estável.

---

<a id="auto-15"></a>
### 15. Como fazer testes de componente (component testing)?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-15` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-15`](/interviews/?q=auto-15) |

**Resposta esperada**

Testa componente isolado com props/state controlados — mais rápido que E2E, mais real que unit puro. Cypress Component Testing, Playwright CT, Storybook + testes.

**Pontos-chave**

- Ideal para design system e forms complexos
- Mock de context/providers na montagem
- A11y check por componente

**Dica para entrevista**

Pirâmide: component tests no meio, entre unit e E2E.

---

<a id="auto-16"></a>
### 16. O que é test parallelization e sharding?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-16` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-16`](/interviews/?q=auto-16) |

**Resposta esperada**

Executar testes em paralelo em múltiplos workers/machines. Sharding divide suite em chunks por tempo ou count — reduz pipeline de 40 min para 8 min.

**Pontos-chave**

- Isolamento de dados obrigatório — senão race conditions
- Cypress Cloud, Playwright sharding, pytest-xdist
- Balancear shards por duração, não só count

**Dica para entrevista**

Métrica: tempo do shard mais lento define pipeline.

---

<a id="auto-17"></a>
### 17. Como implementar retry inteligente no CI?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-17` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-17`](/interviews/?q=auto-17) |

**Resposta esperada**

Retry só em CI, limitado (1–2x), com log e quarentena se persistir. Nunca retry silencioso infinito — mascara flakiness. Separar infra flake de test flake.

**Pontos-chave**

- pytest-rerunfailures, Cypress retries
- Após N falhas consecutivas → quarantine issue
- Retry não substitui fix

**Dica para entrevista**

Entrevistadores penalizam "só aumentei retry para 5".

---

<a id="auto-18"></a>
### 18. Design patterns além de Page Object?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-18` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-18`](/interviews/?q=auto-18) |

**Resposta esperada**

Facade (fluxos de alto nível), Factory (dados/usuários), Singleton (config), Strategy (drivers diferentes), Screenplay (tasks/questions — Serenity BDD). Escolha conforme complexidade.

**Pontos-chave**

- Screenplay escala melhor em suites grandes
- Evite God Object page com 500 linhas
- Composition over inheritance

**Dica para entrevista**

Mencione quando POM ficou pequeno demais e você evoluiu.

---

<a id="auto-19"></a>
### 19. Como testar aplicações com feature flags?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-19` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-19`](/interviews/?q=auto-19) |

**Resposta esperada**

Parametrize testes por flag on/off, use API de flags ou env vars, valide ambos os caminhos, teste transição e rollback. Documente combinações críticas.

**Pontos-chave**

- LaunchDarkly, Unleash — override em test env
- Matriz: flag A × flag B para interações
- Smoke em prod com flag canary

**Dica para entrevista**

Flag off esquecido em teste causa falso verde.

---

<a id="auto-20"></a>
### 20. O que é assert/expectation em teste?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-20` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-20`](/interviews/?q=auto-20) |

**Resposta esperada**

Verificação do resultado — assert.equal, expect(x).toBe(y). Assert falha = teste falha. Boas práticas: um conceito por teste, mensagens claras, assert específico (not just truthy).

**Pontos-chave**

- Arrange-Act-Assert (AAA) pattern
- Soft asserts em relatórios longos (com cautela)
- Evitar assert sem mensagem em suites grandes

**Dica para entrevista**

Explique AAA com exemplo de login.

---

<a id="auto-21"></a>
### 21. Como integrar automação com BDD (Cucumber/Gherkin)?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-21` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-21`](/interviews/?q=auto-21) |

**Resposta esperada**

Features em linguagem natural, step definitions ligam aos passos automatizados. Living documentation se Gherkin é mantido. Risco: scenarios muito UI-detailed ficam frágeis.

**Pontos-chave**

- Given/When/Then colaborativo com PO
- Step reuse sem duplicação
- Pratique em /bdd/ do sandbox

**Dica para entrevista**

BDD é colaboração, não só ferramenta Cucumber.

---

<a id="auto-22"></a>
### 22. Playwright vs. Cypress — quando escolher cada um?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-22` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-22`](/interviews/?q=auto-22) |

**Resposta esperada**

Playwright: multi-tab, multi-browser, API nativa, mobile emulation, paralelo free. Cypress: DX, time travel, ecossistema — excelente para SPAs. Ambos são válidos; escolha por stack e necessidades.

**Pontos-chave**

- Playwright: cross-browser CI sem custo extra
- Cypress: real-time reload, Component Testing maduro
- POC de 1 sprint antes de padronizar

**Dica para entrevista**

Mostre que conhece trade-offs, não fanboy de uma ferramenta.

---

<a id="auto-23"></a>
### 23. Como versionar e manter testes como código de produção?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-23` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-23`](/interviews/?q=auto-23) |

**Resposta esperada**

PR review, lint, naming conventions, CI obrigatório, ownership por squad, deletar testes obsoletos, refactor regular. Test debt acumula como tech debt.

**Pontos-chave**

- Testes no mesmo repo (monorepo) ou repo dedicado
- CODEOWNERS para área crítica
- Métricas: skipped tests, TODO count

**Dica para entrevista**

Cite exemplo onde deletou testes redundantes e suite ficou mais rápida.

---

<a id="auto-24"></a>
### 24. O que é test impact analysis?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-24` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-24`](/interviews/?q=auto-24) |

**Resposta esperada**

Mapeia mudanças de código (diff) para testes relevantes — roda subset em PR em vez de suite inteira. Ferramentas: Launchable, pytest-testmon, custom com coverage map.

**Pontos-chave**

- Requer mapeamento código ↔ testes confiável
- Fallback: smoke full se mapping incerto
- Ganho enorme em monorepos

**Dica para entrevista**

Complementa sharding — não substitui regressão periódica full.

---

<a id="auto-25"></a>
### 25. Como testar upload e download de arquivos?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-25` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-25`](/interviews/?q=auto-25) |

**Resposta esperada**

Upload: input file ou setInputFiles (Playwright). Download: esperar evento download, validar nome/tamanho/conteúdo. Testar tipos inválidos, tamanho limite, vírus scan se aplicável.

**Pontos-chave**

- Temp dir limpo a cada teste
- Pratique em /files/ do sandbox
- Headless suporta download em tmp

**Dica para entrevista**

Edge case: upload simultâneo, cancel mid-upload.

---

<a id="auto-26"></a>
### 26. O que é CI em relação à automação de testes?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-26` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-26`](/interviews/?q=auto-26) |

**Resposta esperada**

Continuous Integration executa testes automatizados a cada commit/PR — feedback rápido, previne merge de código quebrado. Automação sem CI perde metade do valor.

**Pontos-chave**

- GitHub Actions, GitLab CI, Jenkins, CircleCI
- Pipeline as code: YAML versionado
- Artefatos: report, screenshot, video on failure

**Dica para entrevista**

Templates em /cicd/ do sandbox.

---

<a id="auto-27"></a>
### 27. Como testar aplicações mobile — diferenças para web?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-27` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-27`](/interviews/?q=auto-27) |

**Resposta esperada**

Devices reais vs emuladores, gestos, orientação, push notifications, offline, app store builds, OS fragmentation. Appium/Detox/Espresso/XCUITest.

**Pontos-chave**

- Sandbox /mobile/ para responsive
- Cloud device farms para coverage
- Performance e battery em mobile

**Dica para entrevista**

Responsive web ≠ native app — experiências diferentes.

---

<a id="auto-28"></a>
### 28. O que é testar deep links e app links?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-28` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-28`](/interviews/?q=auto-28) |

**Resposta esperada**

URLs que abrem app em tela específica. Validar cold/warm start, fallback web, params corretos, auth state.

**Pontos-chave**

- Universal links iOS vs App Links Android
- Broken deep link = marketing campaign fail
- Automatizar com Appium deep link API

**Dica para entrevista**

Edge case: app não instalado → store ou web.

---

<a id="auto-29"></a>
### 29. Estratégia de automação mobile em CI?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-29` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-29`](/interviews/?q=auto-29) |

**Resposta esperada**

Espresso/XCUITest nativos para speed; Appium para cross-platform. Device farm parallel, app upload por build, screenshot compare, crash logs.

**Pontos-chave**

- Simulators rápidos no PR; devices reais nightly
- App binary versioned com commit SHA
- Flaky mobile: animation, timing

**Dica para entrevista**

Mobile CI é mais caro — priorize smoke automatizado.

---

<a id="auto-30"></a>
### 30. Appium vs Espresso/XCUITest — trade-offs?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-30` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-30`](/interviews/?q=auto-30) |

**Resposta esperada**

Appium: cross-platform, WebDriver protocol, mais lento. Nativos: faster, estável, mas por plataforma. Híbrido comum: nativos smoke + Appium regressão.

**Pontos-chave**

- Appium 2 plugin architecture
- Flutter/React Native precisam drivers específicos
- Page Object aplica igual

**Dica para entrevista**

Escolha depende de team skills e app stack.

---

<a id="auto-31"></a>
### 31. Como testar WebSockets?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-31` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-31`](/interviews/?q=auto-31) |

**Resposta esperada**

Conectar, enviar/receber mensagens, reconexão após drop, auth no handshake, rate limit. Playwright/Cypress com WS stub ou real server.

**Pontos-chave**

- Sandbox /ws/ portal
- Chaos: kill connection mid-message
- Load: many concurrent connections

**Dica para entrevista**

WS stateful — setup/teardown cuidadoso.

---

<a id="auto-32"></a>
### 32. Como lidar com iframes e shadow DOM?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-32` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-32`](/interviews/?q=auto-32) |

**Resposta esperada**

Playwright frameLocator, Cypress dentro cy.iframe (limitado). Shadow DOM: pierce selectors ou data-testid no component. Preferir expor hooks testáveis no design system.

**Pontos-chave**

- Cross-origin iframe: stub ou contract
- Shadow closed não acessível — design issue
- Component tests reduzem dor

**Dica para entrevista**

Shadow DOM frágil = pedir data-testid ao dev.

---

<a id="auto-33"></a>
### 33. Como usar cy.intercept() no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-33` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-33`](/interviews/?q=auto-33) |

**Resposta esperada**

Intercepta network requests — stub, spy, wait. cy.intercept("GET", "/api/users").as("users") + cy.wait("@users").

**Pontos-chave**

- Substituir response com fixture
- Validar request body/headers
- Alias para wait determinístico

**Dica para entrevista**

Core skill Cypress — pratique /cypress/.

---

<a id="auto-34"></a>
### 34. Como usar cy.session() no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-34` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-34`](/interviews/?q=auto-34) |

**Resposta esperada**

Cache login state entre testes — acelera suite evitando login repetido. cy.session("user", () => { cy.login() }).

**Pontos-chave**

- Restore cookies/localStorage
- Validate session still valid
- Cypress 12+ feature

**Dica para entrevista**

Reduz runtime de suite E2E significativamente.

---

<a id="auto-35"></a>
### 35. Como usar Custom commands no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-35` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-35`](/interviews/?q=auto-35) |

**Resposta esperada**

Cypress.Commands.add() encapsula ações reutilizáveis — cy.login(), cy.dataCy(). Mantém specs limpos.

**Pontos-chave**

- TypeScript augmentation para autocomplete
- Evitar commands genéricos demais
- Documentar em support/commands.js

**Dica para entrevista**

DRY em Cypress via custom commands.

---

<a id="auto-36"></a>
### 36. Como usar cy.fixture() no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-36` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-36`](/interviews/?q=auto-36) |

**Resposta esperada**

Carrega JSON estático de cypress/fixtures — dados de teste versionados. cy.fixture("users").then(...).

**Pontos-chave**

- Não commitar PII
- Dynamic data via API preferível para E2E
- Combine com intercept

**Dica para entrevista**

Fixtures para dados estáveis; API para dinâmico.

---

<a id="auto-37"></a>
### 37. Como usar Test isolation no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-37` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-37`](/interviews/?q=auto-37) |

**Resposta esperada**

Cada test deve ser independente — reset state via API, cy.session clear, ou fresh DB seed. Evita order dependency.

**Pontos-chave**

- beforeEach cleanup
- Database reset strategies
- Parallel run requires isolation

**Dica para entrevista**

Isolation failure = flaky when parallelized.

---

<a id="auto-38"></a>
### 38. Como usar Component Testing no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-38` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-38`](/interviews/?q=auto-38) |

**Resposta esperada**

Cypress CT monta componente React/Vue isolado — cy.mount(<Button />). Rápido, real browser.

**Pontos-chave**

- Providers wrapper necessário
- Compare vs unit (Jest) vs E2E
- Storybook integration

**Dica para entrevista**

Meio da pirâmide para design systems.

---

<a id="auto-39"></a>
### 39. Como usar cy.origin() no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-39` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-39`](/interviews/?q=auto-39) |

**Resposta esperada**

Cross-origin testing no Cypress — múltiplos domínios em um test. cy.origin("https://other.com", () => {...}).

**Pontos-chave**

- Limitações de segurança browser
- Prefer same-origin quando possível
- Playwright melhor multi-origin

**Dica para entrevista**

Cypress limitation conhecida — cite workaround.

---

<a id="auto-40"></a>
### 40. Como usar Grep plugin no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-40` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-40`](/interviews/?q=auto-40) |

**Resposta esperada**

Filtra testes por tag @smoke — cypress run --env grepTags=smoke. Integra CI com subsets.

**Pontos-chave**

- grepTags vs grep
- Invert grep para exclude
- Document tags in README

**Dica para entrevista**

Essencial para pipeline staging.

---

<a id="auto-41"></a>
### 41. Como usar cy.task() no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-41` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-41`](/interviews/?q=auto-41) |

**Resposta esperada**

Executa Node code from test — DB seed, file ops, email check. cy.task("db:seed", data).

**Pontos-chave**

- Registered in setupNodeEvents
- Security: validate task inputs
- Alternative to cy.exec

**Dica para entrevista**

Bridge browser ↔ Node no Cypress.

---

<a id="auto-42"></a>
### 42. Como usar Screenshot e video no Cypress?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-42` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-42`](/interviews/?q=auto-42) |

**Resposta esperada**

Cypress grava video on failure, screenshot on demand cy.screenshot(). CI artifacts para debug.

**Pontos-chave**

- screenshotOnRunFailure config
- Full page vs viewport
- Artifact retention policy

**Dica para entrevista**

Evidência em CI é non-negotiable.

---

<a id="auto-43"></a>
### 43. Como funciona Auto-wait no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-43` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-43`](/interviews/?q=auto-43) |

**Resposta esperada**

Playwright espera automaticamente actionability — visible, stable, enabled. Reduz flaky vs Selenium raw.

**Pontos-chave**

- Locator actions retry until timeout
- Prefer locators over selectors
- web-first assertions

**Dica para entrevista**

Explique por que Playwright é menos flaky.

---

<a id="auto-44"></a>
### 44. Como funciona Trace viewer no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-44` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-44`](/interviews/?q=auto-44) |

**Resposta esperada**

playwright show-trace trace.zip — timeline, snapshots, network, console. Debug CI failures.

**Pontos-chave**

- trace: on-first-retry config
- Share trace in PR comment
- Better than video alone

**Dica para entrevista**

Trace é killer feature Playwright.

---

<a id="auto-45"></a>
### 45. Como funciona Fixtures no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-45` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-45`](/interviews/?q=auto-45) |

**Resposta esperada**

test.extend() cria fixtures custom — page com login, API context. Composable e typed.

**Pontos-chave**

- Worker-scoped vs test-scoped
- Auto cleanup
- Pratique /playwright/

**Dica para entrevista**

Playwright fixtures > beforeEach chains.

---

<a id="auto-46"></a>
### 46. Como funciona API testing no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-46` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-46`](/interviews/?q=auto-46) |

**Resposta esperada**

request fixture para API calls sem browser — apiRequestContext.get/post. Same config baseURL.

**Pontos-chave**

- Setup auth once in fixture
- Validate schema com expect
- Combine API setup + UI assert

**Dica para entrevista**

API + UI no mesmo framework.

---

<a id="auto-47"></a>
### 47. Como funciona Multi-browser projects no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-47` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-47`](/interviews/?q=auto-47) |

**Resposta esperada**

playwright.config projects: chromium, firefox, webkit. CI matrix nativo.

**Pontos-chave**

- Mobile emulation projects
- Shared tests across browsers
- Browser-specific skip if needed

**Dica para entrevista**

Cross-browser sem custo extra SaaS.

---

<a id="auto-48"></a>
### 48. Como funciona Codegen no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-48` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-48`](/interviews/?q=auto-48) |

**Resposta esperada**

npx playwright codegen gera código gravando ações — starting point, não suite final.

**Pontos-chave**

- Edit generated code
- Add assertions manually
- Teach locators best practices

**Dica para entrevista**

Codegen acelera onboarding, não substitui design.

---

<a id="auto-49"></a>
### 49. Como funciona Visual comparisons no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-49` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-49`](/interviews/?q=auto-49) |

**Resposta esperada**

expect(page).toHaveScreenshot() — snapshot testing built-in. Update com --update-snapshots.

**Pontos-chave**

- Mask dynamic regions
- Platform font differences
- Docker para consistent snapshots

**Dica para entrevista**

Pratique /visual/ concepts.

---

<a id="auto-50"></a>
### 50. Como funciona Parallel workers no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-50` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-50`](/interviews/?q=auto-50) |

**Resposta esperada**

workers: N in config — parallel local e CI. fullyParallel: true por file.

**Pontos-chave**

- Shard para CI distribuído
- Data isolation per worker
- workerIndex for unique data

**Dica para entrevista**

Playwright parallel é first-class.

---

<a id="auto-51"></a>
### 51. Como funciona Locators no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-51` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-51`](/interviews/?q=auto-51) |

**Resposta esperada**

getByRole, getByTestId, getByLabel — resilient locators. page.getByRole("button", { name: "Submit" }).

**Pontos-chave**

- User-facing attributes
- Avoid CSS/XPath brittle
- Strict mode catches ambiguity

**Dica para entrevista**

Alinha com Testing Library philosophy.

---

<a id="auto-52"></a>
### 52. Como funciona Network mocking no Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-52` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-52`](/interviews/?q=auto-52) |

**Resposta esperada**

page.route() intercept — fulfill, abort, continue. Mock API in E2E.

**Pontos-chave**

- HAR recording replay
- HMock partial APIs
- Validate request in route handler

**Dica para entrevista**

Similar cy.intercept — conheça ambos.

---

<a id="auto-53"></a>
### 53. Explique Fixtures em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-53` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-53`](/interviews/?q=auto-53) |

**Resposta esperada**

pytest fixtures via @pytest.fixture — setup/teardown com yield. conftest.py shared.

**Pontos-chave**

- Scope: function, class, module, session
- Fixture dependency injection
- Pratique /pytest/

**Dica para entrevista**

pytest fixtures são elegantes.

---

<a id="auto-54"></a>
### 54. Explique Parametrize em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-54` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-54`](/interviews/?q=auto-54) |

**Resposta esperada**

@pytest.mark.parametrize("input,expected", [(1,2),(2,4)]) — data-driven nativo.

**Pontos-chave**

- Readable IDs com ids=
- Combine com fixtures
- CSV/external data source

**Dica para entrevista**

Parametrize reduz duplication massivamente.

---

<a id="auto-55"></a>
### 55. Explique Markers em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-55` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-55`](/interviews/?q=auto-55) |

**Resposta esperada**

@pytest.mark.smoke — filtrar pytest -m smoke. Register markers in pytest.ini.

**Pontos-chave**

- skip, xfail, slow markers
- CI runs different markers per stage
- Custom markers documented

**Dica para entrevista**

Same concept as Cypress grep.

---

<a id="auto-56"></a>
### 56. Explique conftest.py em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-56` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-56`](/interviews/?q=auto-56) |

**Resposta esperada**

Shared fixtures e hooks across test package — hierarchy por diretório.

**Pontos-chave**

- autouse fixtures cautiously
- pytest_plugins for modular conftest
- Root conftest for global setup

**Dica para entrevista**

Organização pytest idiomática.

---

<a id="auto-57"></a>
### 57. Explique Mocking em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-57` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-57`](/interviews/?q=auto-57) |

**Resposta esperada**

unittest.mock, pytest-mock mocker fixture — patch dependencies in unit tests.

**Pontos-chave**

- patch at correct import path
- Mock vs MagicMock
- Verify call count

**Dica para entrevista**

QA técnico em Python precisa mock.

---

<a id="auto-58"></a>
### 58. Explique Allure reports em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-58` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-58`](/interviews/?q=auto-58) |

**Resposta esperada**

allure-pytest gera reports HTML ricos — steps, attachments, history.

**Pontos-chave**

- Integrate CI artifact
- Screenshot attach on failure
- Trend analysis

**Dica para entrevista**

Reporting impresses stakeholders.

---

<a id="auto-59"></a>
### 59. Explique pytest-xdist em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-59` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-59`](/interviews/?q=auto-59) |

**Resposta esperada**

pytest -n auto paralleliza across cores. Requires test isolation.

**Pontos-chave**

- Load scope balancing
- Combine with markers
- CI cost vs speed tradeoff

**Dica para entrevista**

Parallel pytest para API suites.

---

<a id="auto-60"></a>
### 60. Explique API testing requests em pytest.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-60` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-60`](/interviews/?q=auto-60) |

**Resposta esperada**

requests library + pytest — assert status, json, schema. Fast API regression.

**Pontos-chave**

- Session for auth reuse
- pytest-httpserver for local mock
- Pratique /api/

**Dica para entrevista**

Python API stack comum em backend teams.

---

<a id="auto-61"></a>
### 61. O que é Selenium Grid?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-61` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-61`](/interviews/?q=auto-61) |

**Resposta esperada**

Distribui testes across nodes/browsers — Hub recebe, Node executa. Legacy mas ainda enterprise.

**Pontos-chave**

- Docker Selenium Grid
- Playwright Grid alternative
- Maintenance overhead

**Dica para entrevista**

Mencione se usou ou migrou away.

---

<a id="auto-62"></a>
### 62. O que é REST Assured?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-62` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-62`](/interviews/?q=auto-62) |

**Resposta esperada**

Java DSL para API testing — given().when().get().then().statusCode(200). Fluent BDD-style.

**Pontos-chave**

- Pratique /restassured/
- Schema validation built-in
- Integrates TestNG/JUnit

**Dica para entrevista**

Comum em stacks Java enterprise.

---

<a id="auto-63"></a>
### 63. O que é Supertest?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-63` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-63`](/interviews/?q=auto-63) |

**Resposta esperada**

Node.js HTTP assertion library — request(app).get("/").expect(200). Combinado com Jest/Mocha.

**Pontos-chave**

- Test Express apps directly
- No server start needed
- Fast API tests

**Dica para entrevista**

Stack Node API testing padrão.

---

<a id="auto-64"></a>
### 64. O que é contract testing com Pact?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-64` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-64`](/interviews/?q=auto-64) |

**Resposta esperada**

Consumer-driven contracts — consumer defines expected interaction, provider verifies. Pact Broker stores versions.

**Pontos-chave**

- Pratique /contracts/
- Can I deploy? check
- Breaking change detection

**Dica para entrevista**

Microservices essential.

---

<a id="auto-65"></a>
### 65. Como testar micro-frontends?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-65` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-65`](/interviews/?q=auto-65) |

**Resposta esperada**

Module federation, independent deploys — contract tests between shells, integration E2E critical paths, shared design system tests.

**Pontos-chave**

- Cross-team ownership
- Version compatibility matrix
- Isolated component tests per MFE

**Dica para entrevista**

Architecture trend — awareness valued.

---

<a id="auto-66"></a>
### 66. O que é testcontainers?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-66` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-66`](/interviews/?q=auto-66) |

**Resposta esperada**

Spin real DB/broker in Docker during tests — ephemeral, isolated. Java, Node, Python support.

**Pontos-chave**

- PostgreSQL, Kafka, Redis containers
- CI needs Docker
- Slower than mocks, more realistic

**Dica para entrevista**

Integration tests with real deps.

---

<a id="auto-67"></a>
### 67. O que é Mailhog/Mailtrap?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-67` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-67`](/interviews/?q=auto-67) |

**Resposta esperada**

Fake SMTP para capturar emails em test — validate reset password, notifications sem enviar real.

**Pontos-chave**

- API to fetch messages
- HTML content validation
- Parallel test isolation

**Dica para entrevista**

Email testing essential pattern.

---

<a id="auto-68"></a>
### 68. Como implementar reporting customizado?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-68` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-68`](/interviews/?q=auto-68) |

**Resposta esperada**

Allure, ReportPortal, Mochawesome — aggregate results, trends, flaky detection, integrations Slack/Jira.

**Pontos-chave**

- Historical trends
- Flaky auto-detection
- Stakeholder-friendly dashboard

**Dica para entrevista**

Reporting sells quality to management.

---

<a id="auto-69"></a>
### 69. O que é clock mocking?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-69` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-69`](/interviews/?q=auto-69) |

**Resposta esperada**

Fake timers em tests — jest.useFakeTimers(), cy.clock() — testar debounce, setTimeout, expiração sem wait real.

**Pontos-chave**

- Advance time programmatically
- Restore real timers after
- Flaky without clock control

**Dica para entrevista**

Timing tests need clock control.

---

<a id="auto-70"></a>
### 70. Como testar file download em automação?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-70` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-70`](/interviews/?q=auto-70) |

**Resposta esperada**

Playwright download event, Cypress cy.readFile from downloads folder. Validate content, filename, MIME.

**Pontos-chave**

- Temp directory cleanup
- Headless download support
- Large file timeout

**Dica para entrevista**

Pratique /files/ portal.

---

<a id="auto-71"></a>
### 71. O que é property-based testing?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-71` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-71`](/interviews/?q=auto-71) |

**Resposta esperada**

Framework gera inputs randomizados — Hypothesis (Python), fast-check (JS). Encontra edge cases não imaginados.

**Pontos-chave**

- Shrinking to minimal failing case
- Complement example-based tests
- Higher setup cost

**Dica para entrevista**

Advanced technique — impresses senior interviewers.

---

<a id="auto-72"></a>
### 72. Como lidar com CAPTCHA em automação?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-72` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-72`](/interviews/?q=auto-72) |

**Resposta esperada**

Disable in test env, test bypass key, mock CAPTCHA service, or use approved test endpoint. Never automate prod CAPTCHA.

**Pontos-chave**

- Coordinate with dev team
- Never use CAPTCHA farms
- Test CAPTCHA flow manually once

**Dica para entrevista**

Ethical and practical answer expected.

---

<a id="auto-73"></a>
### 73. O que é accessibility testing automation?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-73` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-73`](/interviews/?q=auto-73) |

**Resposta esperada**

axe-core integrado — cy.checkA11y(), @axe-core/playwright. Detecta ~30-50% violations automatically.

**Pontos-chave**

- WCAG rules configurable
- Manual still required
- Pratique /a11y/

**Dica para entrevista**

a11y automation is baseline not complete.

---

<a id="auto-74"></a>
### 74. Como estruturar monorepo test suites?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-74` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-74`](/interviews/?q=auto-74) |

**Resposta esperada**

Nx affected, Turborepo pipeline — run only changed packages tests. Shared config, per-package overrides.

**Pontos-chave**

- Root jest.config vs project
- Shared fixtures package
- CI optimization critical

**Dica para entrevista**

Monorepo testing is architecture topic.

---

<a id="auto-75"></a>
### 75. O que é snapshot testing (non-visual)?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-75` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-75`](/interviews/?q=auto-75) |

**Resposta esperada**

Jest snapshots para JSON/output structure — detect unintended changes. Review snapshot updates carefully.

**Pontos-chave**

- Avoid snapshot everything
- Meaningful snapshots only
- Combine with semantic asserts

**Dica para entrevista**

Different from visual screenshot testing.

---

<a id="auto-76"></a>
### 76. Como testar OAuth social login (Google/Facebook)?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-76` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-76`](/interviews/?q=auto-76) |

**Resposta esperada**

Mock OAuth provider in test, use test accounts, validate token exchange, account linking, unlink flow.

**Pontos-chave**

- Never automate personal accounts
- State parameter CSRF
- Pratique /oauth/

---

<a id="auto-77"></a>
### 77. Como testar MFA/2FA em automação?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-77` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-77`](/interviews/?q=auto-77) |

**Resposta esperada**

TOTP seed in test env, bypass endpoint test-only, or mock SMS provider. Never disable MFA in prod for tests.

**Pontos-chave**

- Pratique /mfa/
- Backup codes flow
- Remember device option

---

<a id="auto-78"></a>
### 78. Como testar distributed cache invalidation?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-78` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-78`](/interviews/?q=auto-78) |

**Resposta esperada**

Update source, verify cache invalidated across nodes, TTL expiry, stampede protection.

**Pontos-chave**

- Pratique /redis/
- Eventual consistency window
- Concurrent read during write

---

<a id="auto-79"></a>
### 79. Como testar GraphQL subscriptions?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-79` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-79`](/interviews/?q=auto-79) |

**Resposta esperada**

WebSocket connection, subscribe, receive real-time updates, reconnect after drop, auth on connection.

**Pontos-chave**

- Pratique /graphql/
- Subscription vs query auth
- Load many subscribers

---

<a id="auto-80"></a>
### 80. Como testar SSE (Server-Sent Events)?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-80` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-80`](/interviews/?q=auto-80) |

**Resposta esperada**

EventSource connection, receive stream events, reconnect, Last-Event-ID header on resume.

**Pontos-chave**

- Unidirectional server push
- Compare WebSocket bidirectional
- Timeout handling

---

<a id="auto-81"></a>
### 81. Como implementar soft assertions?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-81` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-81`](/interviews/?q=auto-81) |

**Resposta esperada**

Collect multiple failures before failing test — pytest-soft-assertions, expect.soft in Playwright. Useful for long forms.

**Pontos-chave**

- Don't overuse — hides root cause
- Good for validation lists
- Report all failures at end

---

<a id="auto-82"></a>
### 82. O que é test hook lifecycle?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-82` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-82`](/interviews/?q=auto-82) |

**Resposta esperada**

beforeAll/afterAll, beforeEach/afterEach — setup/teardown at suite vs test level. Expensive setup once vs isolation per test.

**Pontos-chave**

- Balance speed vs isolation
- Leak state between tests = flaky
- Document lifecycle in README

---

<a id="auto-83"></a>
### 83. Como testar clipboard em Playwright?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-83` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-83`](/interviews/?q=auto-83) |

**Resposta esperada**

grantPermissions clipboard-read/write, evaluate navigator.clipboard, validate pasted content.

**Pontos-chave**

- Secure context required
- Fallback for unsupported browsers
- User gesture sometimes required

---

<a id="auto-84"></a>
### 84. Como testar blue-green deployment?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-84` |
| **Categoria** | Automação |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=auto-84`](/interviews/?q=auto-84) |

**Resposta esperada**

Deploy green, run smoke on green, switch traffic, monitor, rollback to blue if issues. QA defines smoke criteria.

**Pontos-chave**

- Both envs briefly active
- Database migration compatibility
- Instant rollback validation

---

<a id="auto-85"></a>
### 85. Como testar lazy loading images?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-85` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-85`](/interviews/?q=auto-85) |

**Resposta esperada**

Scroll triggers load, placeholder shown, error state broken URL, network slow 3G simulation.

**Pontos-chave**

- Native loading=lazy attribute
- Performance: fewer initial requests
- SEO alt text present

---

<a id="auto-86"></a>
### 86. Como QA usa BrowserStack no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-86` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-86`](/interviews/?q=auto-86) |

**Resposta esperada**

Cloud device/browser farm — real devices, automate via Selenium/Playwright remote. Parallel sessions.

**Pontos-chave**

- Local testing tunnel
- Cost management
- Compare with emulators

**Dica para entrevista**

Cite experiência real com BrowserStack se possível.

---

<a id="auto-87"></a>
### 87. Como QA usa Allure no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `auto-87` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-87`](/interviews/?q=auto-87) |

**Resposta esperada**

Test report framework — steps, attachments, history, categories. Integrates pytest, JUnit, Cypress.

**Pontos-chave**

- Trend graphs
- Owner/category tags
- CI artifact publish

**Dica para entrevista**

Cite experiência real com Allure se possível.

---

<a id="auto-88"></a>
### 88. Explique waitForSelector em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-88` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-88`](/interviews/?q=auto-88) |

**Resposta esperada**

Espera elemento no DOM — timeout configurável, state visible/attached.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-89"></a>
### 89. Explique networkidle em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-89` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-89`](/interviews/?q=auto-89) |

**Resposta esperada**

Espera rede idle — cuidado em apps polling; prefer wait for specific response.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-90"></a>
### 90. Explique test.describe parallel em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-90` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-90`](/interviews/?q=auto-90) |

**Resposta esperada**

Agrupa testes — parallel: false quando shared state.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-91"></a>
### 91. Explique globalSetup em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-91` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-91`](/interviews/?q=auto-91) |

**Resposta esperada**

Roda uma vez antes de suite — auth token global, DB seed.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-92"></a>
### 92. Explique storageState em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-92` |
| **Categoria** | Automação |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=auto-92`](/interviews/?q=auto-92) |

**Resposta esperada**

Salva cookies/localStorage — reuse login entre tests Playwright.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-93"></a>
### 93. Explique cy.wrap() em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-93` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-93`](/interviews/?q=auto-93) |

**Resposta esperada**

Wrap async values para chain Cypress — promises, jQuery objects.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-94"></a>
### 94. Explique cy.should callback em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-94` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-94`](/interviews/?q=auto-94) |

**Resposta esperada**

Assertion com retry — should(() => expect(...)).

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-95"></a>
### 95. Explique environment variables em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-95` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-95`](/interviews/?q=auto-95) |

**Resposta esperada**

CYPRESS_BASE_URL, config por env — nunca secrets committed.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-96"></a>
### 96. Explique debug mode em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-96` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-96`](/interviews/?q=auto-96) |

**Resposta esperada**

cy.debug(), page.pause() — investigar falha interativamente.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-97"></a>
### 97. Explique test isolation DB em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-97` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-97`](/interviews/?q=auto-97) |

**Resposta esperada**

Transaction rollback ou truncate table between tests.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-98"></a>
### 98. Explique API seeding em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-98` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-98`](/interviews/?q=auto-98) |

**Resposta esperada**

Create test data via API faster than UI — setup/teardown.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-99"></a>
### 99. Explique custom reporter em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-99` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-99`](/interviews/?q=auto-99) |

**Resposta esperada**

JUnit XML for CI parsing — standard format.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-100"></a>
### 100. Explique grep invert em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-100` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-100`](/interviews/?q=auto-100) |

**Resposta esperada**

Exclude @slow tests on PR — speed optimization.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-101"></a>
### 101. Explique component providers em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-101` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-101`](/interviews/?q=auto-101) |

**Resposta esperada**

Wrap with Router, Theme, Redux in component tests.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

<a id="auto-102"></a>
### 102. Explique visual ignore region em automação de testes.

| Campo | Valor |
| --- | --- |
| **ID** | `auto-102` |
| **Categoria** | Automação |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=auto-102`](/interviews/?q=auto-102) |

**Resposta esperada**

Mask dynamic content in visual tests — clock, ads.

**Pontos-chave**

- When to use vs alternatives
- Common pitfalls
- Document in team wiki

**Dica para entrevista**

Detalhe técnico específico diferencia candidato pleno/sênior.

---

## API & Backend

<a id="api-1"></a>
### 1. Como você testa uma API REST?

| Campo | Valor |
| --- | --- |
| **ID** | `api-1` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-1`](/interviews/?q=api-1) |

**Resposta esperada**

Valido status code, headers, schema/body, regras de negócio, autenticação, erros e edge cases. Uso Postman/Insomnia para exploração e automação com REST Assured, Supertest, requests ou Playwright API.

**Pontos-chave**

- Happy path + 4xx/5xx esperados
- Contrato: JSON schema, campos obrigatórios
- Idempotência em PUT/DELETE quando aplicável
- Rate limit, paginação, filtros

**Dica para entrevista**

Pratique em /api/ e /contracts/ do sandbox.

---

<a id="api-2"></a>
### 2. Diferença entre testes de contrato e testes de integração?

| Campo | Valor |
| --- | --- |
| **ID** | `api-2` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-2`](/interviews/?q=api-2) |

**Resposta esperada**

Contrato verifica que consumer e provider concordam na interface (request/response, schema) — pode ser isolado com mocks/Pact. Integração testa sistemas reais conectados (API + DB + fila) validando fluxo end-to-end técnico.

**Pontos-chave**

- Contrato: detecta breaking changes cedo, rápido
- Integração: valida wiring real, mais lento, mais frágil
- Ambos se complementam na pirâmide

**Dica para entrevista**

Cite /contracts/ para consumer-driven contracts.

---

<a id="api-3"></a>
### 3. O que você verifica além do status 200?

| Campo | Valor |
| --- | --- |
| **ID** | `api-3` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-3`](/interviews/?q=api-3) |

**Resposta esperada**

Corpo da resposta (estrutura e valores), headers (Content-Type, Cache-Control, auth), tempo de resposta, idempotência, segurança (não vazar dados sensíveis), e comportamento em payloads inválidos.

**Pontos-chave**

- Negative testing: campos ausentes, tipos errados, SQL injection
- Boundary values: limites de paginação, strings longas
- Correlação com estado do banco quando necessário

**Dica para entrevista**

Mostre maturidade citando OWASP API Top 10 em cenários de segurança.

---

<a id="api-4"></a>
### 4. Como testar GraphQL vs REST?

| Campo | Valor |
| --- | --- |
| **ID** | `api-4` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-4`](/interviews/?q=api-4) |

**Resposta esperada**

GraphQL: validar queries/mutations, erros parciais, depth/complexity limits, introspection em non-prod, variáveis tipadas. REST: recursos, verbos HTTP, status codes padronizados. GraphQL exige atenção a over-fetching e N+1 no backend.

**Pontos-chave**

- GraphQL: testar schema, resolver errors, auth por field
- REST: HATEOAS quando aplicável, versionamento
- Ferramentas: Postman, GraphQL Playground, automação dedicada

**Dica para entrevista**

Sandbox tem /graphql/ para prática.

---

<a id="api-5"></a>
### 5. O que são métodos HTTP e quando usar cada um?

| Campo | Valor |
| --- | --- |
| **ID** | `api-5` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-5`](/interviews/?q=api-5) |

**Resposta esperada**

GET (ler), POST (criar), PUT (substituir), PATCH (atualizar parcial), DELETE (remover). HEAD/OPTIONS para metadados e CORS. Status codes indicam resultado.

**Pontos-chave**

- GET idempotente e safe
- POST não idempotente — cuidado com retry
- PUT vs PATCH: semântica de substituição vs parcial

**Dica para entrevista**

Teste método errado — POST em endpoint GET-only deve falhar.

---

<a id="api-6"></a>
### 6. O que é JSON Schema validation?

| Campo | Valor |
| --- | --- |
| **ID** | `api-6` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-6`](/interviews/?q=api-6) |

**Resposta esperada**

Schema define estrutura esperada do JSON — tipos, campos obrigatórios, enums. Validar response contra schema detecta breaking changes silenciosos.

**Pontos-chave**

- Ferramentas: ajv, Postman test scripts
- Integrar no CI para contract stability
- Pratique em /contracts/

**Dica para entrevista**

Schema versionado junto com API.

---

<a id="api-7"></a>
### 7. Como testar autenticação OAuth 2.0 / JWT?

| Campo | Valor |
| --- | --- |
| **ID** | `api-7` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-7`](/interviews/?q=api-7) |

**Resposta esperada**

Fluxos: client credentials, authorization code, refresh token. Validar token expirado, scope insuficiente, tampered signature, alg none attack. Nunca logar tokens completos.

**Pontos-chave**

- Sandbox /oauth/ para prática
- Testar 401 vs 403 corretamente
- Clock skew em exp claim

**Dica para entrevista**

Diferencie auth (quem é) de authz (o que pode fazer).

---

<a id="api-8"></a>
### 8. O que é idempotência em APIs e como testar?

| Campo | Valor |
| --- | --- |
| **ID** | `api-8` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-8`](/interviews/?q=api-8) |

**Resposta esperada**

Mesma request repetida produz mesmo efeito — PUT/DELETE devem ser idempotentes. POST geralmente não. Teste double-submit, retry de rede, duplicate keys.

**Pontos-chave**

- Payment APIs: idempotency-key header
- Segundo POST igual não deve criar duplicata
- Logs devem mostrar deduplication

**Dica para entrevista**

Bug clássico: double charge por retry sem idempotency.

---

<a id="api-9"></a>
### 9. Como testar paginação, filtros e ordenação?

| Campo | Valor |
| --- | --- |
| **ID** | `api-9` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-9`](/interviews/?q=api-9) |

**Resposta esperada**

Validar page/size defaults, limites max, total count, links next/prev, filtros combinados, sort asc/desc, empty results, invalid params (400).

**Pontos-chave**

- Boundary: page=0, size=0, size=99999
- Sort injection se sort field vem do client
- Consistência entre pages — item não duplica

**Dica para entrevista**

Performance: paginação grande não deve timeout.

---

<a id="api-10"></a>
### 10. O que é consumer-driven contract testing (Pact)?

| Campo | Valor |
| --- | --- |
| **ID** | `api-10` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-10`](/interviews/?q=api-10) |

**Resposta esperada**

Consumer define expectativas; provider verifica que atende — detecta breaking changes antes da integração. Roda isolado, rápido, versionado.

**Pontos-chave**

- Pact Broker centraliza contratos
- Provider verification no CI do backend
- Sandbox /contracts/ demonstra fluxo

**Dica para entrevista**

Complementa E2E — não substitui teste de integração real periódico.

---

<a id="api-11"></a>
### 11. Como testar mensageria/eventos (Kafka, RabbitMQ)?

| Campo | Valor |
| --- | --- |
| **ID** | `api-11` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-11`](/interviews/?q=api-11) |

**Resposta esperada**

Publicar evento, consumir e validar payload, ordering, retry, DLQ, idempotência do consumer. Testcontainers para broker real em CI.

**Pontos-chave**

- Sandbox /kafka/ para cenários
- Schema registry para Avro/Protobuf
- Chaos: consumer down, replay

**Dica para entrevista**

Teste async exige waits/polling — não sleep fixo.

---

<a id="api-12"></a>
### 12. Estratégia de teste para microserviços?

| Campo | Valor |
| --- | --- |
| **ID** | `api-12` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-12`](/interviews/?q=api-12) |

**Resposta esperada**

Unit por serviço, contract entre pares, integração seletiva, poucos E2E de jornada. Service virtualization para dependências instáveis. Observabilidade correlaciona trace IDs.

**Pontos-chave**

- Test pyramid por serviço + contract layer
- Ambiente efêmero com docker-compose
- Evitar E2E frágil cobrindo 15 serviços

**Dica para entrevista**

Mencione trace ID nos logs para debug de falha E2E.

---

<a id="api-13"></a>
### 13. O que é Postman Collection e Newman?

| Campo | Valor |
| --- | --- |
| **ID** | `api-13` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-13`](/interviews/?q=api-13) |

**Resposta esperada**

Collection agrupa requests, tests e variáveis. Newman executa collection via CLI — integra CI. Scripts de test em JavaScript por request.

**Pontos-chave**

- Environment variables: dev, staging
- Pre-request scripts para auth dinâmica
- Relatório HTML no pipeline

**Dica para entrevista**

Postman para exploração; código (Supertest) para manutenção longa.

---

<a id="api-14"></a>
### 14. Como testar rate limiting e throttling?

| Campo | Valor |
| --- | --- |
| **ID** | `api-14` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-14`](/interviews/?q=api-14) |

**Resposta esperada**

Enviar requests acima do limite, validar 429, headers Retry-After, reset window, comportamento por API key vs IP.

**Pontos-chave**

- Load tool ou script loop
- Verificar que legit user não bloqueia others
- Graceful degradation

**Dica para entrevista**

Segurança + performance — OWASP API4 Unrestricted Resource Consumption.

---

<a id="api-15"></a>
### 15. REST vs gRPC — diferenças para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `api-15` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-15`](/interviews/?q=api-15) |

**Resposta esperada**

REST: JSON/HTTP, legível, Postman-friendly. gRPC: protobuf binário, streaming, performance — exige ferramentas específicas (grpcurl, BloomRPC). Testar ambos: schema, status, deadlines.

**Pontos-chave**

- gRPC: strong typing via .proto
- Error codes diferentes de HTTP
- Contract testing também aplica

**Dica para entrevista**

Mostre curiosidade se não usou gRPC — como aprenderia.

---

<a id="api-16"></a>
### 16. Como validar integridade de dados em API + DB?

| Campo | Valor |
| --- | --- |
| **ID** | `api-16` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-16`](/interviews/?q=api-16) |

**Resposta esperada**

Após POST, query DB confirma registro. Validar transações, rollback em erro, constraints, soft delete vs hard delete, timestamps.

**Pontos-chave**

- Testcontainers PostgreSQL em CI
- Sandbox /mongodb/ para NoSQL
- Nunca testar contra prod DB

**Dica para entrevista**

API retorna 201 mas DB inconsistente = bug crítico de confiança.

---

<a id="api-17"></a>
### 17. Como QA valida dados no banco sem ser DBA?

| Campo | Valor |
| --- | --- |
| **ID** | `api-17` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-17`](/interviews/?q=api-17) |

**Resposta esperada**

Queries read-only acordadas, fixtures conhecidas, APIs de admin em test env, Testcontainers. Validar side effects de API — registro criado, status correto.

**Pontos-chave**

- Sandbox /mongodb/ para NoSQL
- SQL simples: SELECT após POST
- Nunca DELETE em shared env sem coordenação

**Dica para entrevista**

Validação DB pega bugs que API 200 esconde.

---

<a id="api-18"></a>
### 18. Como testar migrations de banco?

| Campo | Valor |
| --- | --- |
| **ID** | `api-18` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-18`](/interviews/?q=api-18) |

**Resposta esperada**

Rodar migration up/down em staging clone, validar schema, data integrity, rollback plan, performance em tabela grande. Smoke após migration deploy.

**Pontos-chave**

- Backward compatible migrations quando possível
- Backup antes de prod migration
- QA sign-off em staging post-migration

**Dica para entrevista**

Migration failure em prod = incident severo.

---

<a id="api-19"></a>
### 19. O que é cache (Redis) do ponto de vista de QA?

| Campo | Valor |
| --- | --- |
| **ID** | `api-19` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-19`](/interviews/?q=api-19) |

**Resposta esperada**

Cache acelera leitura — invalidação incorreta causa stale data. Testar consistência após update/delete, TTL expiry, cache miss, concurrent updates.

**Pontos-chave**

- Sandbox /redis/ com auth
- Bug: UI mostra dado antigo após edit
- Load test com cache warm vs cold

**Dica para entrevista**

CVE awareness: Redis deve exigir autenticação.

---

<a id="api-20"></a>
### 20. Como testar consistência eventual (event-driven)?

| Campo | Valor |
| --- | --- |
| **ID** | `api-20` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-20`](/interviews/?q=api-20) |

**Resposta esperada**

Após ação, polling até estado convergir ou timeout. Validar ordem parcial, duplicatas idempotentes, DLQ para falhas.

**Pontos-chave**

- Async ≠ broken — document expected delay
- Sandbox /kafka/ patterns
- Evitar sleep(5000) — use retry with backoff

**Dica para entrevista**

Product question: "quanto delay é aceitável?"

---

<a id="api-21"></a>
### 21. Como testar resposta HTTP 400?

| Campo | Valor |
| --- | --- |
| **ID** | `api-21` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-21`](/interviews/?q=api-21) |

**Resposta esperada**

Bad Request — payload malformado. Teste campos inválidos, JSON syntax error, tipo errado.

**Pontos-chave**

- Payload triggering 400
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 400 deve ser explícito.

---

<a id="api-22"></a>
### 22. Como testar resposta HTTP 401?

| Campo | Valor |
| --- | --- |
| **ID** | `api-22` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-22`](/interviews/?q=api-22) |

**Resposta esperada**

Unauthorized — auth ausente ou inválida. Teste sem token, token expirado, token malformado.

**Pontos-chave**

- Payload triggering 401
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 401 deve ser explícito.

---

<a id="api-23"></a>
### 23. Como testar resposta HTTP 403?

| Campo | Valor |
| --- | --- |
| **ID** | `api-23` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-23`](/interviews/?q=api-23) |

**Resposta esperada**

Forbidden — autenticado mas sem permissão. Teste role insuficiente, resource ownership.

**Pontos-chave**

- Payload triggering 403
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 403 deve ser explícito.

---

<a id="api-24"></a>
### 24. Como testar resposta HTTP 404?

| Campo | Valor |
| --- | --- |
| **ID** | `api-24` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-24`](/interviews/?q=api-24) |

**Resposta esperada**

Not Found — recurso inexistente. Teste ID inválido, endpoint wrong, soft-deleted resource.

**Pontos-chave**

- Payload triggering 404
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 404 deve ser explícito.

---

<a id="api-25"></a>
### 25. Como testar resposta HTTP 409?

| Campo | Valor |
| --- | --- |
| **ID** | `api-25` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-25`](/interviews/?q=api-25) |

**Resposta esperada**

Conflict — estado conflitante. Teste duplicate create, version mismatch, concurrent edit.

**Pontos-chave**

- Payload triggering 409
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 409 deve ser explícito.

---

<a id="api-26"></a>
### 26. Como testar resposta HTTP 422?

| Campo | Valor |
| --- | --- |
| **ID** | `api-26` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-26`](/interviews/?q=api-26) |

**Resposta esperada**

Unprocessable Entity — validação semântica falhou. Teste business rule violations.

**Pontos-chave**

- Payload triggering 422
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 422 deve ser explícito.

---

<a id="api-27"></a>
### 27. Como testar resposta HTTP 429?

| Campo | Valor |
| --- | --- |
| **ID** | `api-27` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-27`](/interviews/?q=api-27) |

**Resposta esperada**

Too Many Requests — rate limit. Teste burst requests, Retry-After header.

**Pontos-chave**

- Payload triggering 429
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 429 deve ser explícito.

---

<a id="api-28"></a>
### 28. Como testar resposta HTTP 500?

| Campo | Valor |
| --- | --- |
| **ID** | `api-28` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-28`](/interviews/?q=api-28) |

**Resposta esperada**

Internal Server Error — bug server. Teste error handling graceful, no stack trace leak.

**Pontos-chave**

- Payload triggering 500
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 500 deve ser explícito.

---

<a id="api-29"></a>
### 29. Como testar resposta HTTP 502?

| Campo | Valor |
| --- | --- |
| **ID** | `api-29` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-29`](/interviews/?q=api-29) |

**Resposta esperada**

Bad Gateway — upstream down. Teste fallback, circuit breaker, user message.

**Pontos-chave**

- Payload triggering 502
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 502 deve ser explícito.

---

<a id="api-30"></a>
### 30. Como testar resposta HTTP 503?

| Campo | Valor |
| --- | --- |
| **ID** | `api-30` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-30`](/interviews/?q=api-30) |

**Resposta esperada**

Service Unavailable — maintenance/overload. Teste retry, health check, queue.

**Pontos-chave**

- Payload triggering 503
- Response body structure
- Headers and error format

**Dica para entrevista**

Negative testing essencial — status 503 deve ser explícito.

---

<a id="api-31"></a>
### 31. Como testar versionamento de API?

| Campo | Valor |
| --- | --- |
| **ID** | `api-31` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-31`](/interviews/?q=api-31) |

**Resposta esperada**

URL path (/v1/), header (Accept-Version), query param — validate backward compatibility, deprecation headers, sunset dates.

**Pontos-chave**

- v1 clients still work when v2 ships
- Breaking change = major version
- Contract tests per version

---

<a id="api-32"></a>
### 32. O que é HATEOAS?

| Campo | Valor |
| --- | --- |
| **ID** | `api-32` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-32`](/interviews/?q=api-32) |

**Resposta esperada**

Hypermedia links in response guide client — test links present, correct rel types, navigable API without hardcoded URLs.

**Pontos-chave**

- Self-discoverable API
- Link relation validation
- Less common in modern REST

---

<a id="api-33"></a>
### 33. Como testar webhooks?

| Campo | Valor |
| --- | --- |
| **ID** | `api-33` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-33`](/interviews/?q=api-33) |

**Resposta esperada**

Receive endpoint in test, trigger event, validate payload signature, retry on failure, idempotency, ordering.

**Pontos-chave**

- ngrok/localtunnel for local dev
- Webhook secret validation
- Timeout and retry behavior

---

<a id="api-34"></a>
### 34. Como testar API composition/BFF?

| Campo | Valor |
| --- | --- |
| **ID** | `api-34` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-34`](/interviews/?q=api-34) |

**Resposta esperada**

Backend-for-Frontend aggregates multiple services — test partial failure, timeout cascade, response aggregation correctness.

**Pontos-chave**

- Circuit breaker per downstream
- Fallback values
- Latency budget

---

<a id="api-35"></a>
### 35. O que é OpenAPI/Swagger em QA?

| Campo | Valor |
| --- | --- |
| **ID** | `api-35` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-35`](/interviews/?q=api-35) |

**Resposta esperada**

Spec defines API contract — generate tests, mock servers, validate responses against spec automatically.

**Pontos-chave**

- Practise /api/ docs
- Spec drift detection in CI
- Mock from OpenAPI

---

<a id="api-36"></a>
### 36. Como testar batch/bulk endpoints?

| Campo | Valor |
| --- | --- |
| **ID** | `api-36` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-36`](/interviews/?q=api-36) |

**Resposta esperada**

Partial success responses, transaction rollback, size limits, duplicate handling, progress tracking.

**Pontos-chave**

- 202 Accepted async batch
- Individual item errors in array
- Timeout on large batch

---

<a id="api-37"></a>
### 37. Como testar API backward compatibility?

| Campo | Valor |
| --- | --- |
| **ID** | `api-37` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-37`](/interviews/?q=api-37) |

**Resposta esperada**

Consumer contract tests, schema evolution rules, additive changes only in minor version, regression suite per version.

**Pontos-chave**

- Breaking: remove field, change type
- Non-breaking: add optional field
- Deprecation period enforced

---

<a id="api-38"></a>
### 38. Como testar CORS?

| Campo | Valor |
| --- | --- |
| **ID** | `api-38` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-38`](/interviews/?q=api-38) |

**Resposta esperada**

Preflight OPTIONS, allowed origins, credentials, blocked cross-origin requests from untrusted domains.

**Pontos-chave**

- Access-Control-Allow-Origin
- Wildcard vs specific origin
- Browser enforces — Postman bypasses

---

<a id="api-39"></a>
### 39. Como testar content negotiation?

| Campo | Valor |
| --- | --- |
| **ID** | `api-39` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-39`](/interviews/?q=api-39) |

**Resposta esperada**

Accept header application/json vs xml, Accept-Language, 406 Not Acceptable for unsupported types.

**Pontos-chave**

- Default content type
- Charset UTF-8
- Error format matches Accept

---

<a id="api-40"></a>
### 40. O que é Postman pre-request script?

| Campo | Valor |
| --- | --- |
| **ID** | `api-40` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-40`](/interviews/?q=api-40) |

**Resposta esperada**

JavaScript runs before request — set dynamic token, timestamp, signature. Enables automated auth flows.

**Pontos-chave**

- pm.environment.set()
- Chain requests in collection
-  Newman runs scripts in CI

---

<a id="api-41"></a>
### 41. Como testar saga/distributed transactions?

| Campo | Valor |
| --- | --- |
| **ID** | `api-41` |
| **Categoria** | API & Backend |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=api-41`](/interviews/?q=api-41) |

**Resposta esperada**

Multi-step distributed flow — compensate on failure, eventual consistency, outbox pattern validation.

**Pontos-chave**

- Sandbox /kafka/ events
- Choreography vs orchestration
- Failure injection per step

---

<a id="api-42"></a>
### 42. Como testar API pagination cursor-based?

| Campo | Valor |
| --- | --- |
| **ID** | `api-42` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-42`](/interviews/?q=api-42) |

**Resposta esperada**

Cursor token in response, next page with cursor, expired cursor, empty next cursor at end.

**Pontos-chave**

- Stable sort required
- Cursor tampering rejected
- Performance vs offset pagination

---

<a id="api-43"></a>
### 43. Como validar API response time SLA?

| Campo | Valor |
| --- | --- |
| **ID** | `api-43` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-43`](/interviews/?q=api-43) |

**Resposta esperada**

Assert response.time < threshold in Postman/K6 — p95 budget per endpoint, fail CI on regression.

**Pontos-chave**

- Warm up before measure
- Isolate network variance
- Pratique /perf/

---

<a id="api-44"></a>
### 44. O que é fuzz testing em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-44` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-44`](/interviews/?q=api-44) |

**Resposta esperada**

Random/malformed inputs busca crashes — AFL, RESTler, Schemathesis. Security + robustness.

**Pontos-chave**

- Only in authorized env
- Seed corpus from valid requests
- Finds parser edge cases

---

<a id="api-45"></a>
### 45. Como testar health check endpoints?

| Campo | Valor |
| --- | --- |
| **ID** | `api-45` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-45`](/interviews/?q=api-45) |

**Resposta esperada**

/health, /ready, /live — 200 when healthy, 503 when degraded. K8s probes depend on these.

**Pontos-chave**

- Liveness vs readiness difference
- Dependency check included or separate
- No auth on health typically

---

<a id="api-46"></a>
### 46. Como QA usa Postman no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `api-46` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-46`](/interviews/?q=api-46) |

**Resposta esperada**

API development/testing — collections, environments, mocks, monitors. Newman for CI.

**Pontos-chave**

- Pratique /api/
- Collection runner
- Team workspaces

**Dica para entrevista**

Cite experiência real com Postman se possível.

---

<a id="api-47"></a>
### 47. Como testar validação de schema JSON em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-47` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-47`](/interviews/?q=api-47) |

**Resposta esperada**

Request/response contra JSON Schema — campos obrigatórios, tipos, enums, nested objects.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-48"></a>
### 48. Como testar headers customizados em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-48` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-48`](/interviews/?q=api-48) |

**Resposta esperada**

X-Request-ID tracing, X-API-Key, custom headers documentados e validados.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-49"></a>
### 49. Como testar content-type em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-49` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-49`](/interviews/?q=api-49) |

**Resposta esperada**

application/json, multipart/form-data, application/xml — reject unsupported with 415.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-50"></a>
### 50. Como testar encoding UTF-8 em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-50` |
| **Categoria** | API & Backend |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=api-50`](/interviews/?q=api-50) |

**Resposta esperada**

Caracteres especiais, emoji, RTL text em JSON strings — no mojibake.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-51"></a>
### 51. Como testar null vs ausente em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-51` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-51`](/interviews/?q=api-51) |

**Resposta esperada**

Campo omitido vs explicit null — semântica diferente, documentar comportamento.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-52"></a>
### 52. Como testar arrays vazios em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-52` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-52`](/interviews/?q=api-52) |

**Resposta esperada**

[] vs null vs missing — consistência API-wide.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-53"></a>
### 53. Como testar UUIDs inválidos em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-53` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-53`](/interviews/?q=api-53) |

**Resposta esperada**

Malformed UUID rejected 400, not 500.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-54"></a>
### 54. Como testar timestamps ISO8601 em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-54` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-54`](/interviews/?q=api-54) |

**Resposta esperada**

Timezone Z or offset, invalid date rejected, leap seconds awareness.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-55"></a>
### 55. Como testar soft delete em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-55` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-55`](/interviews/?q=api-55) |

**Resposta esperada**

Deleted resource returns 404 or 410, not in list, restore if supported.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

<a id="api-56"></a>
### 56. Como testar audit fields em APIs?

| Campo | Valor |
| --- | --- |
| **ID** | `api-56` |
| **Categoria** | API & Backend |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=api-56`](/interviews/?q=api-56) |

**Resposta esperada**

createdAt, updatedAt, createdBy auto-populated correctly.

**Pontos-chave**

- Positive and negative cases
- Document expected behavior
- Automate schema validation in CI

**Dica para entrevista**

Detalhes de API impressionam em vaga backend-heavy.

---

## CI/CD

<a id="cicd-1"></a>
### 1. Qual o papel do QA em CI/CD?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-1` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-1`](/interviews/?q=cicd-1) |

**Resposta esperada**

QA define quais testes rodam em cada estágio (PR, merge, nightly, pre-prod), quality gates, artefatos em falha, e monitora saúde da suite. Colabora com DevOps para feedback rápido sem bloquear delivery desnecessariamente.

**Pontos-chave**

- PR: lint + unit + smoke API/E2E rápido
- Main: regressão completa ou paralelizada
- Deploy: smoke pós-deploy + canary checks

**Dica para entrevista**

Templates em /cicd/ — mencione cache, paralelismo e fail fast.

---

<a id="cicd-2"></a>
### 2. O que é um quality gate?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-2` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-2`](/interviews/?q=cicd-2) |

**Resposta esperada**

Critérios objetivos que um build/release deve cumprir antes de avançar — ex.: 0 testes críticos falhando, cobertura mínima, 0 vulnerabilidades high, performance budget. Automatizado no pipeline quando possível.

**Pontos-chave**

- Evitar gates subjetivos ("QA aprovou manualmente") como único bloqueio
- Diferenciar gate de PR vs. gate de produção
- Exceções documentadas com risk acceptance

**Dica para entrevista**

Relacione com Definition of Done da squad.

---

<a id="cicd-3"></a>
### 3. Como reduzir tempo de feedback no pipeline sem perder cobertura?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-3` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-3`](/interviews/?q=cicd-3) |

**Resposta esperada**

Paralelizar por shard, rodar smoke no PR e suite completa async, test impact analysis (só testes relacionados ao diff), cache de dependências, ambientes efêmeros, e separar suites por tag.

**Pontos-chave**

- Fail fast: unit antes de E2E
- Quarentena de testes flaky — não bloquear 40 min por 1 teste
- Métricas: tempo médio de pipeline, taxa de falha por estágio

**Dica para entrevista**

Mostre pensamento de engenharia, não só "rodar tudo sempre".

---

<a id="cicd-4"></a>
### 4. O que é pipeline de CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-4` |
| **Categoria** | CI/CD |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=cicd-4`](/interviews/?q=cicd-4) |

**Resposta esperada**

Sequência automatizada ao push/PR: checkout, install, lint, build, test, artifact. Feedback em minutos. Falha bloqueia merge se configurado.

**Pontos-chave**

- Stages: build → test → deploy
- YAML versionado no repo
- Badges no README mostram saúde

**Dica para entrevista**

Explique pipeline que você já usou (GitHub Actions, etc.).

---

<a id="cicd-5"></a>
### 5. O que é artefato de teste em CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-5` |
| **Categoria** | CI/CD |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=cicd-5`](/interviews/?q=cicd-5) |

**Resposta esperada**

Outputs salvos quando testes rodam: JUnit XML, HTML report, screenshots, videos, traces, coverage. Essenciais para debug de falhas intermitentes no CI.

**Pontos-chave**

- Upload on failure sempre
- Retenção 7–30 dias
- JUnit parser integra com GitHub Checks

**Dica para entrevista**

Sem artefato, debug de CI flake é adivinhação.

---

<a id="cicd-6"></a>
### 6. Como configurar smoke tests no deploy?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-6` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-6`](/interviews/?q=cicd-6) |

**Resposta esperada**

Suite mínima pós-deploy em staging/prod: health check, login, transação crítica. Falha dispara rollback ou alerta. Roda contra URL real com credenciais de teste.

**Pontos-chave**

- Separar smoke de regressão completa
- Synthetic monitoring contínuo
- Feature flag off se smoke falha

**Dica para entrevista**

Smoke em prod com dados de teste isolados — nunca afetar clientes.

---

<a id="cicd-7"></a>
### 7. O que é CD (Continuous Deployment) vs Continuous Delivery?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-7` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-7`](/interviews/?q=cicd-7) |

**Resposta esperada**

Continuous Delivery: software sempre deployável, deploy manual ou aprovado. Continuous Deployment: todo commit que passa pipeline vai automaticamente para prod. QA define confiança nos gates.

**Pontos-chave**

- Delivery: botão de release humano
- Deployment: fully automated
- Feature flags reduzem risco em CD

**Dica para entrevista**

Mencione qual modelo a empresa usa e como QA se adapta.

---

<a id="cicd-8"></a>
### 8. Como lidar com secrets no CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-8` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-8`](/interviews/?q=cicd-8) |

**Resposta esperada**

Secrets em vault/GitHub Secrets — nunca no código ou logs. Rotate regularmente. Testes usam credenciais de sandbox. Masking nos logs do CI.

**Pontos-chave**

- OIDC para cloud sem static keys
- Separate secrets por ambiente
- Scan repo com gitleaks/trufflehog

**Dica para entrevista**

QA deve reportar secret exposto — responsabilidade compartilhada.

---

<a id="cicd-9"></a>
### 9. O que é matrix build em GitHub Actions?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-9` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-9`](/interviews/?q=cicd-9) |

**Resposta esperada**

Executa job com múltiplas combinações — ex.: Node 18/20 × OS ubuntu/windows. Garante compatibilidade cross-platform.

**Pontos-chave**

- fail-fast: false para ver todas combinações
- Cache por matrix leg
- Shard tests dentro de cada leg

**Dica para entrevista**

Matrix grande aumenta custo CI — seja intencional.

---

<a id="cicd-10"></a>
### 10. Como implementar deployment gates com testes?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-10` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-10`](/interviews/?q=cicd-10) |

**Resposta esperada**

Stages sequenciais: unit → integration → E2E staging → manual approval (opcional) → prod smoke. Quality metrics (coverage delta, vuln scan) como gates.

**Pontos-chave**

- Canary: 5% traffic + monitor error rate
- Blue-green: switch instant rollback
- DORA metrics: deployment frequency, MTTR

**Dica para entrevista**

Relacionar gates com risk appetite do negócio.

---

<a id="cicd-11"></a>
### 11. Estratégia de testes em monorepo?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-11` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-11`](/interviews/?q=cicd-11) |

**Resposta esperada**

Affected detection (só testa pacotes alterados), cache agressivo, shared fixtures, contract entre packages. Ferramentas: Nx, Turborepo, Bazel.

**Pontos-chave**

- Path filters no CI trigger
- Shared lint/test config
- Evitar run all on every PR

**Dica para entrevista**

Monorepo sem otimização = pipeline de 2 horas.

---

<a id="cicd-12"></a>
### 12. O que é flaky test quarantine no pipeline?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-12` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-12`](/interviews/?q=cicd-12) |

**Resposta esperada**

Testes instáveis movidos para job separado que não bloqueia merge — enquanto investiga fix. Ticket obrigatório com owner e SLA.

**Pontos-chave**

- Quarantine ≠ delete
- Métrica: % quarantined trending down
- Re-enable após fix verificado

**Dica para entrevista**

Política clara evita quarantine virar lixeira.

---

<a id="cicd-13"></a>
### 13. O que faz um linter no pipeline?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-13` |
| **Categoria** | CI/CD |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=cicd-13`](/interviews/?q=cicd-13) |

**Resposta esperada**

Analisa código estaticamente — ESLint, Prettier, style violations. Falha rápida antes de testes caros. Shift-left de qualidade.

**Pontos-chave**

- Lint roda em segundos
- Pre-commit hook + CI
- Test code também deve ter lint

**Dica para entrevista**

Lint failing no PR é feedback mais rápido que E2E.

---

<a id="cicd-14"></a>
### 14. O que é GitHub Actions?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-14` |
| **Categoria** | CI/CD |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=cicd-14`](/interviews/?q=cicd-14) |

**Resposta esperada**

CI/CD nativo GitHub — workflows YAML triggered on push/PR. Jobs, steps, actions marketplace.

**Pontos-chave**

- workflow in .github/workflows/
- Secrets in repo settings
- Templates em /cicd/

---

<a id="cicd-15"></a>
### 15. O que é Jenkins?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-15` |
| **Categoria** | CI/CD |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=cicd-15`](/interviews/?q=cicd-15) |

**Resposta esperada**

CI server self-hosted — pipelines Groovy/Jenkinsfile. Legacy enterprise, highly customizable, maintenance heavy.

**Pontos-chave**

- Plugins ecosystem
- Agent nodes for parallel
- Migration to cloud CI trend

---

<a id="cicd-16"></a>
### 16. O que é GitLab CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-16` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-16`](/interviews/?q=cicd-16) |

**Resposta esperada**

Integrated CI/CD in GitLab — .gitlab-ci.yml, stages, runners, container registry built-in.

**Pontos-chave**

- Include templates
- Merge request pipelines
- Review apps for preview env

---

<a id="cicd-17"></a>
### 17. O que é Docker em CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-17` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-17`](/interviews/?q=cicd-17) |

**Resposta esperada**

Containerized build/test — reproducible env, services (DB, Redis) as sidecar containers.

**Pontos-chave**

- Pratique /docker/
- Layer cache for speed
- Testcontainers alternative

---

<a id="cicd-18"></a>
### 18. O que é pipeline as code?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-18` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-18`](/interviews/?q=cicd-18) |

**Resposta esperada**

CI config versioned in repo — reviewable, auditable, reproducible. YAML/Groovy alongside application code.

**Pontos-chave**

- PR changes to pipeline reviewed
- Same branching strategy
- Rollback pipeline versions

---

<a id="cicd-19"></a>
### 19. Como cache dependencies no CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-19` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-19`](/interviews/?q=cicd-19) |

**Resposta esperada**

actions/cache, npm ci with cache key on lockfile — reduces install from minutes to seconds.

**Pontos-chave**

- Cache invalidation on lock change
- Don't cache node_modules blindly
- Measure cache hit rate

---

<a id="cicd-20"></a>
### 20. O que é deployment pipeline vs build pipeline?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-20` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-20`](/interviews/?q=cicd-20) |

**Resposta esperada**

Build: compile, test, artifact. Deploy: promote artifact through envs staging→prod with gates.

**Pontos-chave**

- Same artifact all envs
- Config per environment
- Immutable infrastructure

---

<a id="cicd-21"></a>
### 21. Como implementar preview environments?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-21` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-21`](/interviews/?q=cicd-21) |

**Resposta esperada**

PR triggers ephemeral env — test feature branch in isolation. Heroku review apps, Vercel previews, K8s namespaces.

**Pontos-chave**

- Auto-delete after merge
- Seed data for preview
- E2E against preview URL

---

<a id="cicd-22"></a>
### 22. O que é semantic release?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-22` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-22`](/interviews/?q=cicd-22) |

**Resposta esperada**

Automated versioning from commit messages — feat: minor, fix: patch, BREAKING: major. Changelog auto-generated.

**Pontos-chave**

- Conventional commits required
- QA validates release notes
- Tags trigger deploy

---

<a id="cicd-23"></a>
### 23. Como rodar tests em container CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-23` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-23`](/interviews/?q=cicd-23) |

**Resposta esperada**

Official Cypress/Playwright Docker images — include browsers pre-installed. Consistent with local Docker.

**Pontos-chave**

- Shared memory for Chrome
- Video artifacts from container
- Non-root user security

---

<a id="cicd-24"></a>
### 24. O que é trunk-based development para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-24` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-24`](/interviews/?q=cicd-24) |

**Resposta esperada**

Short-lived branches, feature flags, continuous integration on main — QA tests on main frequently, not long branches.

**Pontos-chave**

- Feature flags decouple deploy/release
- Daily merges reduce merge hell
- Toggles tested on/off

---

<a id="cicd-25"></a>
### 25. Como notificar falhas de CI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-25` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-25`](/interviews/?q=cicd-25) |

**Resposta esperada**

Slack/Teams webhook on failure — include test report link, branch, author. Fix or quarantine quickly.

**Pontos-chave**

- Notify on main failures only option
- Flaky alert separate channel
- On-call rotation for CI infra

---

<a id="cicd-26"></a>
### 26. O que é build artifact immutability?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-26` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-26`](/interviews/?q=cicd-26) |

**Resposta esperada**

Once built, artifact never rebuilt for prod — same binary through staging and prod. Config externalized.

**Pontos-chave**

- Hash/tag traceability
- Reproducible builds
- QA signs same artifact tested

---

<a id="cicd-27"></a>
### 27. Como medir DORA metrics?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-27` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-27`](/interviews/?q=cicd-27) |

**Resposta esperada**

Deployment frequency, lead time, change failure rate, MTTR — QA impacts change failure rate and MTTR via test quality.

**Pontos-chave**

- Four keys book reference
- Improve tests → lower CFR
- Dashboard for leadership

---

<a id="cicd-28"></a>
### 28. O que é scheduled pipeline (nightly)?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-28` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-28`](/interviews/?q=cicd-28) |

**Resposta esperada**

Cron trigger full regression, perf tests, security scans — catches issues missed in PR smoke.

**Pontos-chave**

- Off-hours for long suites
- Alert on failure morning
- Trend flaky over time

---

<a id="cicd-29"></a>
### 29. Como QA usa Docker Compose no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-29` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-29`](/interviews/?q=cicd-29) |

**Resposta esperada**

Multi-container local env — app + DB + redis. QA reproduces prod-like stack locally.

**Pontos-chave**

- Pratique /docker/
- Health checks in compose
- Seed scripts on startup

**Dica para entrevista**

Cite experiência real com Docker Compose se possível.

---

<a id="cicd-30"></a>
### 30. Como QA usa SonarQube no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-30` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-30`](/interviews/?q=cicd-30) |

**Resposta esperada**

Code quality gate — bugs, vulnerabilities, code smells, coverage. QA reviews quality gate failures.

**Pontos-chave**

- Quality gate on PR
- Security hotspots
- Not substitute for functional tests

**Dica para entrevista**

Cite experiência real com SonarQube se possível.

---

<a id="cicd-31"></a>
### 31. O que é DevOps e qual relevância para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-31` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-31`](/interviews/?q=cicd-31) |

**Resposta esperada**

Culture + practices unifying dev and ops — CI/CD, IaC, monitoring. QA is part of DevOps, not separate silo.

**Pontos-chave**

- Shared responsibility prod quality
- You build it you run it
- QA enables fast feedback

**Dica para entrevista**

Relacione DevOps com seu workflow.

---

<a id="cicd-32"></a>
### 32. O que é SRE e qual relevância para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-32` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-32`](/interviews/?q=cicd-32) |

**Resposta esperada**

Site Reliability Engineering — SLI/SLO, error budgets, toil reduction. QA aligns tests with SLO validation.

**Pontos-chave**

- Error budget policy
- Blameless postmortems
- Toil vs engineering work

**Dica para entrevista**

Relacione SRE com seu workflow.

---

<a id="cicd-33"></a>
### 33. O que é Platform engineering e qual relevância para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-33` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-33`](/interviews/?q=cicd-33) |

**Resposta esperada**

Internal developer platform — self-service envs, golden paths. QA consumes platform for test envs.

**Pontos-chave**

- Ephemeral environments
- Test data as a service
- Developer experience focus

**Dica para entrevista**

Relacione Platform engineering com seu workflow.

---

<a id="cicd-34"></a>
### 34. O que é CircleCI?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-34` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-34`](/interviews/?q=cicd-34) |

**Resposta esperada**

Cloud CI — config.yml, orbs reusable, Docker executors. Popular em startups.

**Pontos-chave**

- Parallelism by resource class
- SSH debug failed job
- Compare GitHub Actions

---

<a id="cicd-35"></a>
### 35. O que é Azure DevOps Pipelines?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-35` |
| **Categoria** | CI/CD |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=cicd-35`](/interviews/?q=cicd-35) |

**Resposta esperada**

Microsoft CI/CD — YAML pipelines, boards integration, test plans. Enterprise .NET common.

**Pontos-chave**

- Multi-stage pipelines
- Artifact feeds
- Test plan integration

---

<a id="cicd-36"></a>
### 36. Como implementar progressive delivery?

| Campo | Valor |
| --- | --- |
| **ID** | `cicd-36` |
| **Categoria** | CI/CD |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=cicd-36`](/interviews/?q=cicd-36) |

**Resposta esperada**

Canary, blue-green, feature flags combined — gradual rollout with automated rollback on metrics.

**Pontos-chave**

- Flag + canary together
- Metrics-driven rollback
- QA defines success criteria

---

## Performance

<a id="perf-1"></a>
### 1. Quais métricas de performance você monitora?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-1` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-1`](/interviews/?q=perf-1) |

**Resposta esperada**

Latência (p50, p95, p99), throughput (RPS), taxa de erro, utilização de recursos (CPU, memória), e métricas de UX como LCP, FID, CLS para web. Defino SLAs/SLOs com o negócio.

**Pontos-chave**

- Load test: carga esperada sustentada
- Stress test: ponto de ruptura
- Spike/soak: picos súbitos e vazamentos de memória

**Dica para entrevista**

Ferramentas: k6, JMeter, Lighthouse — prática em /perf/.

---

<a id="perf-2"></a>
### 2. Como você planeja um teste de carga?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-2` |
| **Categoria** | Performance |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=perf-2`](/interviews/?q=perf-2) |

**Resposta esperada**

Defino objetivos (ex.: 1000 RPS com p95 < 300ms), perfil de usuário realista, dados de teste, ambiente representativo, cenários críticos, ramp-up, critérios de sucesso/falha, e monitoramento de APM durante o teste.

**Pontos-chave**

- Nunca testar só homepage — modelar jornadas reais
- Warm-up antes de medir
- Correlacionar gargalos: DB, cache, rede, código

**Dica para entrevista**

Mencione que teste de perf em ambiente minúsculo não prediz produção — comunicar limitações.

---

<a id="perf-3"></a>
### 3. O que é load testing?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-3` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-3`](/interviews/?q=perf-3) |

**Resposta esperada**

Simula carga esperada de usuários/requests para validar comportamento sob uso normal. Mede latência, throughput, erros — baseline antes de releases grandes.

**Pontos-chave**

- k6, JMeter, Gatling
- Pratique em /perf/
- Ambiente representativo

**Dica para entrevista**

Diferencie load (esperado) de stress (além do limite).

---

<a id="perf-4"></a>
### 4. O que é stress testing?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-4` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-4`](/interviews/?q=perf-4) |

**Resposta esperada**

Empurra sistema além da carga normal até falhar — encontra ponto de ruptura, degradação graceful, recovery. Responde "quantos usuários até cair?".

**Pontos-chave**

- Ramp-up agressivo
- Monitor CPU, memória, connections
- Documentar comportamento na falha

**Dica para entrevista**

Negócio quer saber capacidade máxima para Black Friday.

---

<a id="perf-5"></a>
### 5. O que são SLI, SLO e SLA?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-5` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-5`](/interviews/?q=perf-5) |

**Resposta esperada**

SLI: métrica medida (latência p99). SLO: target interno (p99 < 300ms). SLA: compromisso contratual com penalidade. QA alinha testes de perf com SLOs.

**Pontos-chave**

- Error budget: margem antes de violar SLO
- Perf tests validam SLO em staging
- Synthetic checks monitoram SLO em prod

**Dica para entrevista**

Mostre que pensa em negócio, não só RPS.

---

<a id="perf-6"></a>
### 6. Como identificar gargalo em teste de performance?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-6` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-6`](/interviews/?q=perf-6) |

**Resposta esperada**

Correlacionar métricas: se CPU baixa mas latência alta → DB ou rede. APM traces, slow query log, connection pool exhaustion. Teste uma variável por vez.

**Pontos-chave**

- Gargalos comuns: N+1 queries, cache miss, lock
- Flame graphs para CPU
- Network waterfall para frontend

**Dica para entrevista**

Não otimize antes de medir — profiling first.

---

<a id="perf-7"></a>
### 7. O que é soak/endurance testing?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-7` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-7`](/interviews/?q=perf-7) |

**Resposta esperada**

Carga sustentada por horas/dias — detecta memory leaks, connection leaks, disk fill, cache degradation. Complementa load de curta duração.

**Pontos-chave**

- Rodar overnight em staging
- Monitor heap growth
- Especialmente importante para microserviços long-running

**Dica para entrevista**

Leak sutil só aparece após 8+ horas.

---

<a id="perf-8"></a>
### 8. Core Web Vitals — o que QA deve validar?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-8` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-8`](/interviews/?q=perf-8) |

**Resposta esperada**

LCP (loading), INP (interactivity), CLS (visual stability). Lighthouse CI no pipeline, RUM em prod. Budgets por página crítica.

**Pontos-chave**

- LCP < 2.5s good threshold
- Testar mobile throttling
- Regressão perf frontend como teste funcional

**Dica para entrevista**

Performance é requisito não funcional testável.

---

<a id="perf-9"></a>
### 9. Como evitar que teste de carga cause incident?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-9` |
| **Categoria** | Performance |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=perf-9`](/interviews/?q=perf-9) |

**Resposta esperada**

Rodar só em ambiente dedicado, rate limit conhecido, avisar ops, dados sintéticos, horário acordado, kill switch. Nunca apontar load tool para prod sem autorização.

**Pontos-chave**

- Staging com paridade de infra
- Gradual ramp-up
- Monitoramento em tempo real durante teste

**Dica para entrevista**

História real de load em prod acidental impressiona mal — evite.

---

<a id="perf-10"></a>
### 10. Capacity planning com dados de performance?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-10` |
| **Categoria** | Performance |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=perf-10`](/interviews/?q=perf-10) |

**Resposta esperada**

Extrapolar: se 100 VUs = 200 RPS com p95 100ms, quantos servers para 2000 RPS? Incluir headroom 30%, custo, auto-scaling triggers.

**Pontos-chave**

- Resultados de load test alimentam infra
- Re-test após major architecture change
- Documentar assumptions

**Dica para entrevista**

QA entrega dados; infra decide scaling — colaboração.

---

<a id="perf-11"></a>
### 11. O que é spike testing?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-11` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-11`](/interviews/?q=perf-11) |

**Resposta esperada**

Aumento súbito de carga — simula viral traffic, flash sale, DDoS-like pattern. Valida auto-scale e recovery.

**Pontos-chave**

- 0 → max VUs em segundos
- Observar cold start, queue backlog
- Comparar com gradual ramp

**Dica para entrevista**

Black Friday é spike, não load gradual.

---

<a id="perf-12"></a>
### 12. Frontend vs backend performance — diferença para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-12` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-12`](/interviews/?q=perf-12) |

**Resposta esperada**

Frontend: bundle size, render, assets, CDN, CWV. Backend: query time, cache, API latency, throughput. Ambos afetam UX — teste na camada certa.

**Pontos-chave**

- DevTools Network tab para frontend
- APM para backend
- N+1 é backend; CLS é frontend

**Dica para entrevista**

Bug "lento" precisa diagnóstico de camada antes de fix.

---

<a id="perf-13"></a>
### 13. O que é k6?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-13` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-13`](/interviews/?q=perf-13) |

**Resposta esperada**

Load testing tool moderno — JavaScript scripts, CLI, Grafana integration. Open source core.

**Pontos-chave**

- Thresholds in script
- Pratique /perf/
- Cloud k6 for distributed load

---

<a id="perf-14"></a>
### 14. O que é JMeter?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-14` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-14`](/interviews/?q=perf-14) |

**Resposta esperada**

Apache JMeter — GUI e CLI load testing. Mature, XML plans, plugins. Enterprise legacy comum.

**Pontos-chave**

- Thread groups
- Listeners for reports
- Distributed JMeter for scale

---

<a id="perf-15"></a>
### 15. O que é Gatling?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-15` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-15`](/interviews/?q=perf-15) |

**Resposta esperada**

Scala DSL load testing — high performance, HTML reports elegantes. Popular em JVM shops.

**Pontos-chave**

- Simulation scenarios
- Injection profile ramp
- Open source + enterprise

---

<a id="perf-16"></a>
### 16. Como definir workload model?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-16` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-16`](/interviews/?q=perf-16) |

**Resposta esperada**

Baseado em analytics prod — % users per scenario, think time, ramp pattern. Realistic > arbitrary.

**Pontos-chave**

- Google Analytics → scenario mix
- Seasonal adjustment
- Document assumptions

---

<a id="perf-17"></a>
### 17. O que é think time?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-17` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-17`](/interviews/?q=perf-17) |

**Resposta esperada**

Pausa simulada entre ações do usuário — realista vs stress (zero think time). Configurável em k6/JMeter.

**Pontos-chave**

- 1-5s typical web think time
- Zero think = stress not load
- Variable random think time

---

<a id="perf-18"></a>
### 18. Como correlacionar APM com load test?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-18` |
| **Categoria** | Performance |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=perf-18`](/interviews/?q=perf-18) |

**Resposta esperada**

Datadog/New Relic traces during test — identify slow spans, DB queries, external calls under load.

**Pontos-chave**

- Compare baseline vs under load
- Saturated resource identification
- Share report with devs

---

<a id="perf-19"></a>
### 19. O que é performance budget?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-19` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-19`](/interviews/?q=perf-19) |

**Resposta esperada**

Limits on metrics — LCP < 2.5s, bundle < 200KB, API p95 < 200ms. CI fails on budget breach.

**Pontos-chave**

- Lighthouse CI enforcement
- Webpack bundle analyzer
- Negotiate budget with product

---

<a id="perf-20"></a>
### 20. Frontend vs backend bottleneck?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-20` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-20`](/interviews/?q=perf-20) |

**Resposta esperada**

Frontend: bundle, render, CWV. Backend: DB, cache, CPU. Profile right layer before optimizing.

**Pontos-chave**

- Network tab vs APM
- Don't scale servers for frontend issue
- Full stack ownership QA

---

<a id="perf-21"></a>
### 21. Como testar auto-scaling?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-21` |
| **Categoria** | Performance |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=perf-21`](/interviews/?q=perf-21) |

**Resposta esperada**

Load increase triggers scale out — validate new instances join, latency stable, scale down after load drops.

**Pontos-chave**

- K8s HPA metrics
- Cooldown period
- Cost implications

---

<a id="perf-22"></a>
### 22. O que é percentile latency (p95, p99)?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-22` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-22`](/interviews/?q=perf-22) |

**Resposta esperada**

p95 = 95% requests faster than value. Average hides outliers — p99 critical for SLAs.

**Pontos-chave**

- SLO often on p99 not mean
- Tail latency matters UX
- Compare percentiles not just avg

---

<a id="perf-23"></a>
### 23. Como evitar load test afetar outros ambientes?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-23` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-23`](/interviews/?q=perf-23) |

**Resposta esperada**

Dedicated perf environment, network isolation, notify team, schedule off-hours, rate limit if shared infra.

**Pontos-chave**

- Never default prod without approval
- Cleanup test data after
- Monitoring during test

---

<a id="perf-24"></a>
### 24. O que é chaos load testing?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-24` |
| **Categoria** | Performance |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=perf-24`](/interviews/?q=perf-24) |

**Resposta esperada**

Combine load with failure injection — kill pod under load, network partition. Validates resilience under stress.

**Pontos-chave**

- Netflix chaos engineering
- Game days
- Controlled blast radius

---

<a id="perf-25"></a>
### 25. Cenário de performance 1: como modelar usuário browse?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-25` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-25`](/interviews/?q=perf-25) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-26"></a>
### 26. Cenário de performance 2: como modelar usuário search?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-26` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-26`](/interviews/?q=perf-26) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-27"></a>
### 27. Cenário de performance 3: como modelar usuário purchase?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-27` |
| **Categoria** | Performance |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=perf-27`](/interviews/?q=perf-27) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-28"></a>
### 28. Cenário de performance 4: como modelar usuário admin report?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-28` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-28`](/interviews/?q=perf-28) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-29"></a>
### 29. Cenário de performance 5: como modelar usuário API bulk import?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-29` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-29`](/interviews/?q=perf-29) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-30"></a>
### 30. Cenário de performance 6: como modelar usuário file upload?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-30` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-30`](/interviews/?q=perf-30) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-31"></a>
### 31. Cenário de performance 7: como modelar usuário dashboard refresh?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-31` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-31`](/interviews/?q=perf-31) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

<a id="perf-32"></a>
### 32. Cenário de performance 8: como modelar usuário mobile sync?

| Campo | Valor |
| --- | --- |
| **ID** | `perf-32` |
| **Categoria** | Performance |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=perf-32`](/interviews/?q=perf-32) |

**Resposta esperada**

Defina think time, payload size, concurrency e SLA para o cenário. Valide p95/p99 e error rate sob carga esperada e pico.

**Pontos-chave**

- Baseline before optimization
- Realistic data volume
- Monitor server-side during test

**Dica para entrevista**

Cenários nomeados mostram experiência prática.

---

## Segurança

<a id="sec-1"></a>
### 1. Como QA contribui para segurança (sem ser pentester)?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-1` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-1`](/interviews/?q=sec-1) |

**Resposta esperada**

QA valida auth/authz, input validation, headers de segurança, exposure de dados sensíveis, e integra SAST/DAST no CI. Conhece OWASP Top 10 e testa cenários negativos — IDOR, injection, broken access control.

**Pontos-chave**

- Testar como usuário mal-intencionado, não só happy path
- Verificar tokens, sessão, logout, MFA
- Reportar sem explorar além do necessário em prod

**Dica para entrevista**

Pratique em /security/playground.html — 8 cenários OWASP.

---

<a id="sec-2"></a>
### 2. O que é IDOR e como testar?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-2` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-2`](/interviews/?q=sec-2) |

**Resposta esperada**

Insecure Direct Object Reference — usuário acessa recurso de outro alterando ID na URL/body. Teste trocando IDs, tokens e contas; espere 403/404, nunca dados alheios.

**Pontos-chave**

- Criar user A e user B; A tenta recurso de B
- GraphQL: IDs em variáveis, não confiar em obscuridade
- Logs não devem expor PII desnecessária

**Dica para entrevista**

Cenário idor no portal Security do sandbox.

---

<a id="sec-3"></a>
### 3. O que é OWASP Top 10?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-3` |
| **Categoria** | Segurança |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=sec-3`](/interviews/?q=sec-3) |

**Resposta esperada**

Lista das vulnerabilidades web mais críticas — injection, broken auth, XSS, etc. QA deve conhecer para testes negativos básicos, mesmo sem ser security engineer.

**Pontos-chave**

- Atualizada periodicamente (2021/2025)
- Sandbox /security/playground.html
- Integrar checks no CI com SAST/DAST

**Dica para entrevista**

Cite 2–3 itens relevantes ao contexto da vaga.

---

<a id="sec-4"></a>
### 4. O que é XSS e como testar superficialmente?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-4` |
| **Categoria** | Segurança |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=sec-4`](/interviews/?q=sec-4) |

**Resposta esperada**

Cross-Site Scripting — script malicioso injetado e executado no browser da vítima. Teste inputs com <script>alert(1)</script>, validar encoding/escape.

**Pontos-chave**

- Stored vs reflected vs DOM XSS
- Content-Security-Policy mitiga
- Não testar XSS em prod real

**Dica para entrevista**

Playground XSS no portal Security.

---

<a id="sec-5"></a>
### 5. O que é SQL injection e como QA testa?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-5` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-5`](/interviews/?q=sec-5) |

**Resposta esperada**

Input malicioso manipula query SQL. Teste payloads clássicos em forms/params — expectativa: sanitização, parameterized queries, erro genérico (não stack trace).

**Pontos-chave**

- ' OR '1'='1
- UNION SELECT
- Error message não expõe schema

**Dica para entrevista**

Somente em ambiente autorizado — unauthorized testing é ilegal.

---

<a id="sec-6"></a>
### 6. Diferença entre autenticação e autorização?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-6` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-6`](/interviews/?q=sec-6) |

**Resposta esperada**

Autenticação: provar identidade (login). Autorização: o que identidade pode acessar (roles, permissions). Testar ambos — user comum não acessa admin API.

**Pontos-chave**

- 401 Unauthorized vs 403 Forbidden
- Test matrix: role × resource × action
- Privilege escalation é bug crítico

**Dica para entrevista**

Confundir 401/403 em teste indica spec mal entendida.

---

<a id="sec-7"></a>
### 7. O que é SAST e DAST?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-7` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-7`](/interviews/?q=sec-7) |

**Resposta esperada**

SAST: análise estática do código-fonte — roda no CI cedo. DAST: teste dinâmico contra app running — simula atacante. QA integra ambos no pipeline e triage findings.

**Pontos-chave**

- SAST: SonarQube, Semgrep
- DAST: OWASP ZAP, Burp (com autorização)
- False positives exigem triage humano

**Dica para entrevista**

QA não precisa ser expert — precisa saber escalar e retestar.

---

<a id="sec-8"></a>
### 8. Como testar logout e gestão de sessão?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-8` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-8`](/interviews/?q=sec-8) |

**Resposta esperada**

Logout invalida token/sessão — request subsequente falha. Timeout por inatividade, concurrent sessions, secure/httpOnly cookies, CSRF token rotation.

**Pontos-chave**

- Back button após logout
- Session fixation attack scenario
- JWT blacklist ou short expiry

**Dica para entrevista**

MFA flow em /mfa/ do sandbox.

---

<a id="sec-9"></a>
### 9. Security testing em pipeline — o que automatizar?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-9` |
| **Categoria** | Segurança |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=sec-9`](/interviews/?q=sec-9) |

**Resposta esperada**

Dependency scan (Snyk, Dependabot), SAST, secret scan, DAST smoke em staging, container scan. Block merge on critical CVE com SLA de fix.

**Pontos-chave**

- Shift-left: pre-commit secret scan
- False positive policy documentada
- QA valida fix de vuln reportado

**Dica para entrevista**

CVE-2025 e afins — mostrar awareness de supply chain.

---

<a id="sec-10"></a>
### 10. O que é threat modeling para QA?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-10` |
| **Categoria** | Segurança |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=sec-10`](/interviews/?q=sec-10) |

**Resposta esperada**

Identificar ameaças por componente (STRIDE) e derivar casos de teste. QA participa da sessão e garante que controles foram testados.

**Pontos-chave**

- STRIDE: Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation
- Data flow diagram → trust boundaries
- Testes derivados de threats

**Dica para entrevista**

Mostra maturidade em empresas com compliance (finance, health).

---

<a id="sec-11"></a>
### 11. Como validar headers de segurança HTTP?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-11` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-11`](/interviews/?q=sec-11) |

**Resposta esperada**

Content-Security-Policy, X-Frame-Options, HSTS, X-Content-Type-Options. Verificar com securityheaders.com ou script no CI.

**Pontos-chave**

- Missing HSTS em login = red flag
- CSP too permissive = XSS risk
- Sandbox security portal demonstra

**Dica para entrevista**

Quick win automatizável no CI.

---

<a id="sec-12"></a>
### 12. O que é dados sensíveis (PII) em testes?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-12` |
| **Categoria** | Segurança |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=sec-12`](/interviews/?q=sec-12) |

**Resposta esperada**

Informação pessoal identificável — CPF, email real, cartão. Testes devem usar dados fictícios/mascarados. LGPD/GDPR aplicam mesmo em QA mal configurado.

**Pontos-chave**

- Faker libraries para gerar dados
- Nunca screenshot com PII real
- Ambiente QA isolado de prod data

**Dica para entrevista**

Compliance awareness diferencia candidatos.

---

<a id="sec-13"></a>
### 13. O que é CSRF e como testar?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-13` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-13`](/interviews/?q=sec-13) |

**Resposta esperada**

Cross-Site Request Forgery — site malicioso força ação autenticada. Verificar token CSRF em forms, SameSite cookies, validação Origin/Referer.

**Pontos-chave**

- POST state-changing sem token deve falhar
- Double-submit cookie pattern
- Sandbox security scenarios

**Dica para entrevista**

Relacionar com OWASP A01 broken access control.

---

<a id="sec-14"></a>
### 14. Como QA testa A01 Broken Access Control?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-14` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-14`](/interviews/?q=sec-14) |

**Resposta esperada**

Testar horizontal/vertical privilege escalation, IDOR, forced browsing, metadata manipulation.

**Pontos-chave**

- User A access User B data
- Admin endpoints sem admin role
- Sandbox /security/

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-15"></a>
### 15. Como QA testa A02 Cryptographic Failures?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-15` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-15`](/interviews/?q=sec-15) |

**Resposta esperada**

Dados sensíveis sem encryption, weak algorithms, secrets in code, HTTP instead HTTPS.

**Pontos-chave**

- Password não hashed
- TLS version check
- Secrets in git history

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-16"></a>
### 16. Como QA testa A03 Injection?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-16` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-16`](/interviews/?q=sec-16) |

**Resposta esperada**

SQL, NoSQL, OS, LDAP injection em todos inputs — expect sanitize or parameterized queries.

**Pontos-chave**

- SQL injection payloads
- Command injection upload filename
- ORM não elimina all injection

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-17"></a>
### 17. Como QA testa A04 Insecure Design?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-17` |
| **Categoria** | Segurança |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=sec-17`](/interviews/?q=sec-17) |

**Resposta esperada**

Flaws arquiteturais — threat modeling ausente, missing rate limit, business logic flaws.

**Pontos-chave**

- Threat modeling participation
- Abuse case testing
- Design review QA input

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-18"></a>
### 18. Como QA testa A05 Security Misconfiguration?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-18` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-18`](/interviews/?q=sec-18) |

**Resposta esperada**

Default credentials, verbose errors, unnecessary features enabled, missing security headers.

**Pontos-chave**

- securityheaders.com check
- Default admin/password
- Debug mode in staging

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-19"></a>
### 19. Como QA testa A06 Vulnerable Components?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-19` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-19`](/interviews/?q=sec-19) |

**Resposta esperada**

Dependencies desatualizadas — Dependabot, Snyk no CI. Validate upgrade não quebra.

**Pontos-chave**

- SBOM awareness
- CVE monitoring
- License compliance

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-20"></a>
### 20. Como QA testa A07 Auth Failures?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-20` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-20`](/interviews/?q=sec-20) |

**Resposta esperada**

Weak passwords, no MFA, session fixation, credential stuffing protection.

**Pontos-chave**

- Brute force lockout
- MFA bypass attempts
- Pratique /mfa/

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-21"></a>
### 21. Como QA testa A08 Data Integrity Failures?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-21` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-21`](/interviews/?q=sec-21) |

**Resposta esperada**

Unsigned updates, CI/CD pipeline insecure, deserialization attacks.

**Pontos-chave**

- Verify package signatures
- Supply chain attacks awareness
- Lock file integrity

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-22"></a>
### 22. Como QA testa A09 Logging Failures?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-22` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-22`](/interviews/?q=sec-22) |

**Resposta esperada**

Insufficient logging of auth events, no alerting on anomalies, logs com PII excess.

**Pontos-chave**

- Audit trail for admin actions
- Log injection test
- SIEM integration basics

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-23"></a>
### 23. Como QA testa A10 SSRF?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-23` |
| **Categoria** | Segurança |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=sec-23`](/interviews/?q=sec-23) |

**Resposta esperada**

Server-Side Request Forgery — URL input triggers internal requests. Test internal IP, metadata endpoints.

**Pontos-chave**

- Block internal ranges
- Allowlist outbound URLs
- Cloud metadata 169.254.169.254

**Dica para entrevista**

OWASP awareness — pratique /security/playground.html.

---

<a id="sec-24"></a>
### 24. O que é OWASP API Security Top 10?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-24` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-24`](/interviews/?q=sec-24) |

**Resposta esperada**

Riscos específicos APIs — BOLA, broken auth, excessive data exposure, rate limiting, etc.

**Pontos-chave**

- API1: BOLA/IDOR
- API2: Broken authentication
- Diferente de web Top 10

---

<a id="sec-25"></a>
### 25. Como testar JWT tokens?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-25` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-25`](/interviews/?q=sec-25) |

**Resposta esperada**

Expired, tampered signature, alg:none, weak secret, missing claims, refresh token rotation.

**Pontos-chave**

- Decode but verify signature
- Clock skew tolerance
- Pratique /oauth/

---

<a id="sec-26"></a>
### 26. O que é penetration testing vs QA security testing?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-26` |
| **Categoria** | Segurança |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=sec-26`](/interviews/?q=sec-26) |

**Resposta esperada**

Pentest: especialista simula atacante, report formal. QA: negative tests, SAST/DAST integration, known vulnerability checks.

**Pontos-chave**

- QA não substitui pentest
- Complement layers
- Report findings responsibly

---

<a id="sec-27"></a>
### 27. Como testar password policies?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-27` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-27`](/interviews/?q=sec-27) |

**Resposta esperada**

Min length, complexity, common password block, breach database check, hash never returned in API.

**Pontos-chave**

- Account lockout policy
- Password reset flow secure
- No password in logs

---

<a id="sec-28"></a>
### 28. O que é security regression?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-28` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-28`](/interviews/?q=sec-28) |

**Resposta esperada**

Re-test vulns after fix — CVE patched, auth bypass closed, new code didn't reintroduce old flaw.

**Pontos-chave**

- Automated DAST in CI
- Manual spot check critical flows
- Regression on every release

---

<a id="sec-29"></a>
### 29. Como participar de bug bounty como QA interno?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-29` |
| **Categoria** | Segurança |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=sec-29`](/interviews/?q=sec-29) |

**Resposta esperada**

Some companies run internal programs — responsible disclosure, reproduce reports, verify fixes, add regression tests.

**Pontos-chave**

- Never test prod without authorization
- Triage external reports
- Convert findings to tests

---

<a id="sec-30"></a>
### 30. Como testar file upload security?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-30` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-30`](/interviews/?q=sec-30) |

**Resposta esperada**

Executable upload blocked, path traversal filename, MIME sniffing, size limit, virus scan integration.

**Pontos-chave**

- ../../../etc/passwd filename
- Double extension file.pdf.exe
- Sandbox /files/

---

<a id="sec-31"></a>
### 31. O que é security headers testing?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-31` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-31`](/interviews/?q=sec-31) |

**Resposta esperada**

CSP, HSTS, X-Frame-Options, X-Content-Type-Options — automated scan in CI, manual verify critical pages.

**Pontos-chave**

- Missing headers report
- Overly permissive CSP
- Quick CI win

---

<a id="sec-32"></a>
### 32. Como reportar vulnerability responsavelmente?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-32` |
| **Categoria** | Segurança |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=sec-32`](/interviews/?q=sec-32) |

**Resposta esperada**

Private disclosure to security team, no public exploit, provide repro steps, allow fix timeline before disclosure.

**Pontos-chave**

- Security@company email
- Bug bounty platform if exists
- Never access others data

---

<a id="sec-33"></a>
### 33. Como testar API key security?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-33` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-33`](/interviews/?q=sec-33) |

**Resposta esperada**

Key in header not URL, rotation supported, scope limitation, revoke on compromise, no key in client-side code.

**Pontos-chave**

- Rate limit per key
- Audit key usage logs
- Separate keys per environment

---

<a id="sec-34"></a>
### 34. Como testar LGPD compliance básico?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-34` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-34`](/interviews/?q=sec-34) |

**Resposta esperada**

Consent, data access request, deletion, portability, privacy policy accuracy, data minimization.

**Pontos-chave**

- Right to erasure flow
- Audit who accessed PII
- DPO contact available

---

<a id="sec-35"></a>
### 35. Como testar PCI-DSS scope (checkout)?

| Campo | Valor |
| --- | --- |
| **ID** | `sec-35` |
| **Categoria** | Segurança |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=sec-35`](/interviews/?q=sec-35) |

**Resposta esperada**

Card data never touches merchant server if SAQ A, HTTPS everywhere, no card in logs, secure payment iframe.

**Pontos-chave**

- Tokenization flow
- No PAN storage
- Quarterly scan if applicable

---

## Agile & Processo

<a id="agile-1"></a>
### 1. Qual o papel do QA em uma sprint Agile?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-1` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-1`](/interviews/?q=agile-1) |

**Resposta esperada**

Participar de refinement (critérios de aceite testáveis), estimar esforço de teste, testar stories durante a sprint, automatizar regressão, pair com devs, e garantir DoD. QA não é "fase final" — é contínuo.

**Pontos-chave**

- Three Amigos: PO, Dev, QA alinham cenários
- Shift-left: testes pensados antes do código pronto
- Demo: mostrar evidência de qualidade, não só "testei"

**Dica para entrevista**

Evite dizer "sou o gatekeeper" — prefira "habilito qualidade no time".

---

<a id="agile-2"></a>
### 2. Como escrever critérios de aceite testáveis?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-2` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-2`](/interviews/?q=agile-2) |

**Resposta esperada**

Use formato Given/When/Then ou checklist objetivo. Cada critério deve ser verificável, sem ambiguidade, e cobrir happy path + erros principais. Inclua requisitos não funcionais quando relevante.

**Pontos-chave**

- Ruim: "Sistema deve ser rápido"
- Bom: "Lista carrega em ≤ 2s com 1000 registros em staging"
- Incluir edge cases acordados com PO

**Dica para entrevista**

Link com /bdd/ para exemplos Gherkin no sandbox.

---

<a id="agile-3"></a>
### 3. Como você lida com pressão para pular testes antes do release?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-3` |
| **Categoria** | Agile & Processo |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=agile-3`](/interviews/?q=agile-3) |

**Resposta esperada**

Comunico riscos de forma factual: o que não foi testado, impacto potencial, mitigação (feature flag, rollback, monitoramento). Proponho testes mínimos baseados em risco, nunca "OK sem testar" silenciosamente. Documento decisão.

**Pontos-chave**

- Risk-based: o que é inaceitável falhar?
- Alternativas: canary, beta, kill switch
- Post-release: testes exploratórios direcionados + observabilidade

**Dica para entrevista**

Entrevistadores querem maturidade e comunicação, não heroísmo.

---

<a id="agile-4"></a>
### 4. O que é Definition of Done (DoD)?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-4` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-4`](/interviews/?q=agile-4) |

**Resposta esperada**

Checklist acordado que story deve cumprir para ser "done" — code review, testes, docs, deploy staging. QA garante critérios de qualidade estão no DoD.

**Pontos-chave**

- DoD de team vs DoD de release
- Incluir: testes automatizados, a11y, perf se aplicável
- DoD evolui com maturidade

**Dica para entrevista**

Exemplo concreto do DoD do seu time atual.

---

<a id="agile-5"></a>
### 5. O que é refinement/grooming?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-5` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-5`](/interviews/?q=agile-5) |

**Resposta esperada**

Sessão para detalhar backlog — estimar, esclarecer critérios de aceite, identificar dependências. QA contribui com cenários de teste e riscos cedo.

**Pontos-chave**

- INVEST criteria para stories
- Split stories grandes
- QA pergunta "como testamos isso?"

**Dica para entrevista**

Participação ativa no refinement é shift-left na prática.

---

<a id="agile-6"></a>
### 6. Como estimar esforço de teste em story points?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-6` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-6`](/interviews/?q=agile-6) |

**Resposta esperada**

Considerar complexidade funcional, automação necessária, dependências, dados de teste, riscos. QA vota no planning — não subestimar setup e edge cases.

**Pontos-chave**

- Spike para investigação técnica
- Separar story de automação se grande
- Velocity inclui todo trabalho de QA

**Dica para entrevista**

Estimativa honesta > prometer "testo em 1 hora".

---

<a id="agile-7"></a>
### 7. O que são Three Amigos?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-7` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-7`](/interviews/?q=agile-7) |

**Resposta esperada**

Reunião PO + Dev + QA (ou triade) para alinhar story antes do dev — cenários, critérios, riscos. Reduz rework e ambiguidade.

**Pontos-chave**

- 15–30 min por story complexa
- Output: exemplos concretos e casos edge
- BDD nasce aqui frequentemente

**Dica para entrevista**

Mostre que você facilita, não só consome requisitos.

---

<a id="agile-8"></a>
### 8. Como QA participa de retrospectiva?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-8` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-8`](/interviews/?q=agile-8) |

**Resposta esperada**

Traz dados: bugs encontrados, escapes, flakiness, bottlenecks de teste. Propõe ações: melhor DoD, mais automação, ambiente instável. Ambiente seguro para falar.

**Pontos-chave**

- Start/Stop/Continue ou 4Ls
- Ações com owner e prazo
- Follow-up na retro seguinte

**Dica para entrevista**

Retro action "melhorar ambiente QA" mostra impacto sistêmico.

---

<a id="agile-9"></a>
### 9. Scrum vs Kanban para QA — diferenças práticas?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-9` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-9`](/interviews/?q=agile-9) |

**Resposta esperada**

Scrum: sprints fixos, planning, commitment. Kanban: fluxo contínuo, WIP limits, pull. QA em ambos testa continuamente — Kanban enfatiza cycle time.

**Pontos-chave**

- Scrum: regression end of sprint
- Kanban: test as card moves columns
- Híbridos existem (Scrumban)

**Dica para entrevista**

Adapte resposta ao processo da empresa entrevistadora.

---

<a id="agile-10"></a>
### 10. Como implementar quality culture em squad ágil?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-10` |
| **Categoria** | Agile & Processo |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=agile-10`](/interviews/?q=agile-10) |

**Resposta esperada**

Quality is everyone's job — dev escreve unit, QA foca estratégia e automação E2E, PO define critérios. Pairing, shared metrics, blameless postmortems, celebrate quality wins.

**Pontos-chave**

- Eliminar "joga pro QA testar"
- Quality guild cross-squad
- Leading indicators: escaped defects, cycle time

**Dica para entrevista**

Liderança sem autoridade formal — influência.

---

<a id="agile-11"></a>
### 11. Como priorizar tech debt de testes vs features?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-11` |
| **Categoria** | Agile & Processo |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=agile-11`](/interviews/?q=agile-11) |

**Resposta esperada**

Quantificar custo: horas perdidas com flaky, manual regression, escapes. Propor % capacity fixo para test debt. Alinhar com eng manager e PO com dados.

**Pontos-chave**

- 20% rule em alguns times
- ROI: flaky fix libera 30 min/dia de CI
- Feature flag para ship com debt documentado

**Dica para entrevista**

Negociação com dados, não "preciso de tempo".

---

<a id="agile-12"></a>
### 12. O que é bug triage?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-12` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-12`](/interviews/?q=agile-12) |

**Resposta esperada**

Reunião para classificar bugs novos — severidade, prioridade, owner, sprint target. QA apresenta impacto e repro steps; PO decide prioridade de negócio.

**Pontos-chave**

- Daily ou 2x/semana dependendo volume
- Duplicate detection
- SLA por severidade

**Dica para entrevista**

Bug bem reportado acelera triage — link seu processo.

---

<a id="agile-13"></a>
### 13. Como lidar com scope creep na sprint?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-13` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-13`](/interviews/?q=agile-13) |

**Resposta esperada**

Escalar ao PO — trade-off explícito. Se entra feature, sai algo ou estende sprint (raro). QA comunica impacto em teste. Não absorver silenciosamente.

**Pontos-chave**

- Scope creep mata qualidade
- Documentar o que não será testado
- Retro: por que entrou mid-sprint?

**Dica para entrevista**

Proteger qualidade é profissionalismo, não inflexibilidade.

---

<a id="agile-14"></a>
### 14. O que é spike em Agile?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-14` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-14`](/interviews/?q=agile-14) |

**Resposta esperada**

Story time-boxed de investigação — sem entregável de prod, só aprendizado. QA usa para avaliar ferramenta, POC automação, reproduzir bug complexo.

**Pontos-chave**

- Output: documento de decisão ou prototype
- Não vira eterno — timebox 1–2 dias
- Findings viram stories implementáveis

**Dica para entrevista**

Pedir spike para flaky root cause analysis.

---

<a id="agile-15"></a>
### 15. Qual o papel do QA em Sprint planning QA role?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-15` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-15`](/interviews/?q=agile-15) |

**Resposta esperada**

Estimar test effort, identificar dependencies, clarificar acceptance criteria, flag risks before commit.

**Pontos-chave**

- Capacity for testing realistic
- Include automation debt
- Ask about test data needs

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-16"></a>
### 16. Qual o papel do QA em Daily standup QA update?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-16` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-16`](/interviews/?q=agile-16) |

**Resposta esperada**

Yesterday/today/blockers — foco em progresso e impedimentos, não lista de test cases.

**Pontos-chave**

- Blockers: env down, spec unclear
- Offer help to devs
- Keep concise

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-17"></a>
### 17. Qual o papel do QA em Refinement red flags?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-17` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-17`](/interviews/?q=agile-17) |

**Resposta esperada**

Stories too big, missing AC, no mockups, unclear dependencies, no NFRs — QA raises constructively.

**Pontos-chave**

- Suggest splitting story
- Propose example scenarios
- INVEST checklist

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-18"></a>
### 18. Qual o papel do QA em Spike outcome?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-18` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-18`](/interviews/?q=agile-18) |

**Resposta esperada**

Time-boxed investigation produces decision doc — tool choice, approach, estimate for implementation story.

**Pontos-chave**

- Clear recommendation
- Alternatives considered
- PO accepts/rejects explicitly

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-19"></a>
### 19. Qual o papel do QA em Technical debt in sprint?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-19` |
| **Categoria** | Agile & Processo |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=agile-19`](/interviews/?q=agile-19) |

**Resposta esperada**

Negotiate capacity % for test debt — flaky fixes, framework upgrade, doc. Show ROI data.

**Pontos-chave**

- Debt register visible
- Balance features vs health
- Incremental not big bang

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-20"></a>
### 20. Qual o papel do QA em PI planning (SAFe)?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-20` |
| **Categoria** | Agile & Processo |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=agile-20`](/interviews/?q=agile-20) |

**Resposta esperada**

Quarterly planning — QA input on dependencies, test env needs, regression scope across teams.

**Pontos-chave**

- Cross-team integration tests
- Innovation iteration
- Architectural runway

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-21"></a>
### 21. Qual o papel do QA em WIP limits?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-21` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-21`](/interviews/?q=agile-21) |

**Resposta esperada**

Limitar work in progress melhora flow — QA não acumula untested stories. Pull model.

**Pontos-chave**

- Stop starting, start finishing
- Pair when WIP high
- Kanban metrics: cycle time

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-22"></a>
### 22. Qual o papel do QA em Story slicing for testability?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-22` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-22`](/interviews/?q=agile-22) |

**Resposta esperada**

Vertical slices testáveis end-to-end vs horizontal layers — prefer vertical for faster feedback.

**Pontos-chave**

- Each slice demonstrable
- Testable increment
- Avoid "backend only" slices

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-23"></a>
### 23. Qual o papel do QA em Done vs Done-Done?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-23` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-23`](/interviews/?q=agile-23) |

**Resposta esperada**

Done = dev complete. Done-Done = deployed, tested in staging, PO accepted. QA defines clear criteria.

**Pontos-chave**

- No "almost done" accumulation
- Explicit staging validation
- Production deploy separate gate

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-24"></a>
### 24. Qual o papel do QA em Velocity and QA?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-24` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-24`](/interviews/?q=agile-24) |

**Resposta esperada**

Velocity mede story points done — QA não infla velocity. Quality drops if testing skipped for velocity.

**Pontos-chave**

- Sustainable pace
- Quality over speed long-term
- Escaped defects metric counterbalance

**Dica para entrevista**

Process awareness — adapte ao framework do time.

---

<a id="agile-25"></a>
### 25. O que é Scrumban?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-25` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-25`](/interviews/?q=agile-25) |

**Resposta esperada**

Híbrido Scrum + Kanban — sprints opcionais, WIP limits, continuous flow. QA adapts testing to flow.

**Pontos-chave**

- Pull-based work
- Less ceremony than pure Scrum
- Good for support-heavy teams

---

<a id="agile-26"></a>
### 26. Como escalar QA em SAFe?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-26` |
| **Categoria** | Agile & Processo |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=agile-26`](/interviews/?q=agile-26) |

**Resposta esperada**

System team QA, ART sync, integration test coordination, shared automation platform, compliance alignment across trains.

**Pontos-chave**

- System demo participation
- Non-functional requirements across teams
- Shared test env governance

---

<a id="agile-27"></a>
### 27. O que é acceptance test-driven development (ATDD)?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-27` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-27`](/interviews/?q=agile-27) |

**Resposta esperada**

Acceptance tests written before implementation — PO/QA/Dev collaborate on examples, automate as specification.

**Pontos-chave**

- Similar to BDD
- Tests drive development
- Living acceptance criteria

---

<a id="agile-28"></a>
### 28. Como QA lida com mid-sprint scope change?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-28` |
| **Categoria** | Agile & Processo |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=agile-28`](/interviews/?q=agile-28) |

**Resposta esperada**

Assess impact, renegotiate scope or extend, communicate test coverage gap, PO decides trade-off explicitly.

**Pontos-chave**

- Don't absorb silently
- Update test plan/charter
- Retro: why mid-sprint change?

---

<a id="agile-29"></a>
### 29. O que é increment no Scrum?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-29` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-29`](/interviews/?q=agile-29) |

**Resposta esperada**

Potentially shippable product increment each sprint — QA ensures increment meets DoD, not partial untested work.

**Pontos-chave**

- Every sprint produces value
- Integration continuous
- No "testing sprint"

---

<a id="agile-30"></a>
### 30. Como QA usa Jira no dia a dia?

| Campo | Valor |
| --- | --- |
| **ID** | `agile-30` |
| **Categoria** | Agile & Processo |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=agile-30`](/interviews/?q=agile-30) |

**Resposta esperada**

Issue tracking — bugs, stories, epics. QA cria bugs com repro steps, links test cases, tracks sprint board.

**Pontos-chave**

- Workflow states
- Zephyr/Xray test management
- JQL queries for dashboards

**Dica para entrevista**

Cite experiência real com Jira se possível.

---

## Comportamental

<a id="beh-1"></a>
### 1. Conte sobre um bug difícil que você encontrou.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-1` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-1`](/interviews/?q=beh-1) |

**Resposta esperada**

Use STAR: Situação (contexto do sistema), Tarefa (seu papel), Ação (como investigou — logs, bisect, repro steps), Resultado (impacto evitado, lição aprendida). Seja específico, quantifique quando possível.

**Pontos-chave**

- Mostre método: hipótese → experimento → evidência
- Colaboração com dev/ops se aplicável
- O que mudou no processo depois

**Dica para entrevista**

Prepare 2–3 histórias reais antes da entrevista; evite culpar pessoas.

---

<a id="beh-2"></a>
### 2. Como você lida com discordância com um desenvolvedor sobre se algo é bug?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-2` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-2`](/interviews/?q=beh-2) |

**Resposta esperada**

Volto aos requisitos, critérios de aceite e impacto ao usuário. Busco dados (spec, design, comportamento em prod concorrente). Discuto com respeito, escalo ao PO se necessário, documento decisão. Foco no produto, não em "ganhar".

**Pontos-chave**

- Separar bug de enhancement — ambos podem ser válidos
- Reproduzir ao vivo ou gravar evidência
- Retrospectiva: specs mais claros na próxima vez

**Dica para entrevista**

Demonstrar emotional intelligence é tão importante quanto técnica.

---

<a id="beh-3"></a>
### 3. Por que você quer trabalhar como QA?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-3` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-3`](/interviews/?q=beh-3) |

**Resposta esperada**

Conecte paixão por qualidade, impacto no usuário final, curiosidade técnica e melhoria contínua. Mencione que QA combina pensamento analítico, automação e colaboração — não é "clicar botões".

**Pontos-chave**

- Exemplo genuíno: frustração com produtos mal testados que virou motivação
- Evolução para quality engineering / SDET se for seu caminho
- Alinhamento com valores da empresa pesquisada

**Dica para entrevista**

Personalize — respostas genéricas são detectadas.

---

<a id="beh-4"></a>
### 4. Como você mentoria QAs júnior ou melhora qualidade no time?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-4` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-4`](/interviews/?q=beh-4) |

**Resposta esperada**

Pair testing, code review de testes, documentação de padrões, workshops de exploração, métricas visíveis (escape rate, flakiness), e criar ambiente seguro para perguntas. Delego com suporte, não microgerenciamento.

**Pontos-chave**

- Guild/chapter de QA para compartilhar práticas
- Celebrar catches importantes, não só bugs em prod
- Roadmap de carreira alinhado a /roadmap/

**Dica para entrevista**

Para vaga sênior/lead, mostre impacto em escala de time, não só individual.

---

<a id="beh-5"></a>
### 5. Fale sobre um projeto do qual você se orgulha.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-5` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-5`](/interviews/?q=beh-5) |

**Resposta esperada**

STAR com foco em qualidade: o que testou, automação criada, bugs críticos evitados, colaboração. Quantifique: "reduzi regressão manual de 4h para 20min".

**Pontos-chave**

- Escolha projeto relevante à vaga
- Seu papel específico, não só "participei"
- Resultado mensurável

**Dica para entrevista**

2 minutos max — entrevistador pode interromper com follow-ups.

---

<a id="beh-6"></a>
### 6. Como você lida com prazos apertados?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-6` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-6`](/interviews/?q=beh-6) |

**Resposta esperada**

Priorizo por risco, comunico trade-offs cedo, proponho MVP de teste (smoke + exploratório focado), documento o que ficou de fora. Nunca "passar" sem informar riscos.

**Pontos-chave**

- Transparência com stakeholders
- Automatizar depois se necessário com ticket
- Evitar heroísmo silencioso

**Dica para entrevista**

Empresas querem gestão de risco, não mártir.

---

<a id="beh-7"></a>
### 7. Conte quando você encontrou um problema de processo, não só bug.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-7` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-7`](/interviews/?q=beh-7) |

**Resposta esperada**

Exemplo: specs ambíguas causavam rework — propôs three amigos, template de critérios, métrica de escapes. Resultado: menos bugs de misunderstanding.

**Pontos-chave**

- Process fix > bug fix individual
- Dados antes/depois
- Resistência inicial e como convenceu

**Dica para entrevista**

Mostra seniority mesmo em cargo pleno.

---

<a id="beh-8"></a>
### 8. Como você aprende uma tecnologia nova?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-8` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-8`](/interviews/?q=beh-8) |

**Resposta esperada**

Curso/docs oficial, projeto sandbox, POC pequeno, pair com expert, contribuir em PR. Exemplo concreto: "aprendi Playwright em 2 semanas com /playwright/ lab".

**Pontos-chave**

- Learning plan estruturado
- Documentar aprendizado pro time
- Humildade: perguntar cedo

**Dica para entrevista**

Honestidade sobre nível atual + plano de ramp-up.

---

<a id="beh-9"></a>
### 9. Descreva um conflito com stakeholder e como resolveu.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-9` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-9`](/interviews/?q=beh-9) |

**Resposta esperada**

STAR: PO queria ship sem teste — apresentou risk matrix, propôs canary + monitoramento, acordou scope reduzido. Foco em objetivo comum (usuário), não confronto.

**Pontos-chave**

- Escuta ativa primeiro
- Dados e alternativas, não ultimato
- Relacionamento preservado

**Dica para entrevista**

Nunca fale mal de ex-colegas.

---

<a id="beh-10"></a>
### 10. Como você prioriza quando tudo é urgente?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-10` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-10`](/interviews/?q=beh-10) |

**Resposta esperada**

Matriz impacto × urgência, alinhar com PO/lead, transparente sobre WIP limit. Uma coisa "urgente" empurra outra — explicitar trade-off.

**Pontos-chave**

- Perguntar: "urgente para quem?"
- Quick wins vs deep work scheduling
- Dizer não com alternativa

**Dica para entrevista**

Kanban WIP limits são argumento sólido.

---

<a id="beh-11"></a>
### 11. Como você influenciou arquitetura para testabilidade?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-11` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-11`](/interviews/?q=beh-11) |

**Resposta esperada**

Exemplo: propôs data-testid padrão, API contracts, feature flags, separação de concerns. Participou de ADRs. Resultado: automação 40% mais estável.

**Pontos-chave**

- Engenharia de qualidade, não só execução
- Relacionamento com arquitetos
- Long-term thinking

**Dica para entrevista**

Vaga sênior espera impacto além de executar casos.

---

<a id="beh-12"></a>
### 12. Como você conduz post-mortem blameless?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-12` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-12`](/interviews/?q=beh-12) |

**Resposta esperada**

Timeline factual, contributing factors (não root cause única), action items com owners. QA traz gaps de teste sem culpar indivíduos. Follow-up público.

**Pontos-chave**

- Five whys com cuidado — evitar culpa
- Systemic fixes > "foi human error"
- Share learnings cross-team

**Dica para entrevista**

Cultura de aprendizado atrai bons times.

---

<a id="beh-13"></a>
### 13. Qual sua maior fraqueza como QA?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-13` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-13`](/interviews/?q=beh-13) |

**Resposta esperada**

Escolha fraqueza real mas com plano de melhoria — ex.: "fui tímido em falar em refinement, pratiquei preparar 3 perguntas antes". Evite clichê "sou perfeccionista demais" sem substância.

**Pontos-chave**

- Autoconhecimento
- Ações concretas de melhoria
- Progresso demonstrável

**Dica para entrevista**

Fraqueza + growth > fake strength.

---

<a id="beh-14"></a>
### 14. Como você documenta e compartilha conhecimento?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-14` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-14`](/interviews/?q=beh-14) |

**Resposta esperada**

Confluence/wiki, README de testes, lunch & learn, pair sessions, PR descriptions detalhadas. Exemplo: "documentei padrão de API tests — onboarding caiu de 2 semanas para 3 dias".

**Pontos-chave**

- Documentação viva > estática
- Bus factor reduction
- Templates reutilizáveis

**Dica para entrevista**

Knowledge sharing é critério em promoções.

---

<a id="beh-15"></a>
### 15. Como você contrataria um QA júnior?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-15` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-15`](/interviews/?q=beh-15) |

**Resposta esperada**

Competências: curiosidade, comunicação, pensamento crítico, basics técnicos. Processo: exercício prático (testar app simples), behavioral STAR, pair session. Red flags: "QA é fácil", zero perguntas.

**Pontos-chave**

- Practical > trivia memorizada
- Diversidade de background valorizada
- Onboarding plan claro

**Dica para entrevista**

Para lead roles — mostre visão de people development.

---

<a id="beh-16"></a>
### 16. Onde você se vê em 3–5 anos?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-16` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-16`](/interviews/?q=beh-16) |

**Resposta esperada**

Alinhe com trilha realista: senior QA, SDET, quality lead, especialista em perf/sec. Mencione crescimento em automação, mentoria, estratégia — coerente com vaga.

**Pontos-chave**

- Pesquise leveling da empresa
- Ambição sem parecer job hopper
- Contribuição além do cargo atual

**Dica para entrevista**

Conecte com /roadmap/ de carreira QA.

---

<a id="beh-17"></a>
### 17. Conte sobre uma situação: missed bug in production.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-17` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-17`](/interviews/?q=beh-17) |

**Resposta esperada**

Use STAR. STAR: bug escapou — analise gap, proponha teste/monitoramento, implemente, share learnings. Sem culpar.

**Pontos-chave**

- Root cause sistêmico
- Action items concretos
- Follow-up metrics

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-18"></a>
### 18. Conte sobre uma situação: tight deadline.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-18` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-18`](/interviews/?q=beh-18) |

**Resposta esperada**

Use STAR. STAR: release impossível testar tudo — risk matrix, smoke mínimo, document risks, post-release plan.

**Pontos-chave**

- Comunicação proativa
- Stakeholder alignment
- Never silent skip

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-19"></a>
### 19. Conte sobre uma situação: learned new tool quickly.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-19` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-19`](/interviews/?q=beh-19) |

**Resposta esperada**

Use STAR. STAR: prazo para Playwright/Cypress — curso, sandbox POC, pair, deliver em 2 semanas.

**Pontos-chave**

- Structured learning
- Show output not just course
- Helped team after

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-20"></a>
### 20. Conte sobre uma situação: improved process.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-20` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-20`](/interviews/?q=beh-20) |

**Resposta esperada**

Use STAR. STAR: flakiness 15% → 2% — quarantine policy, root cause sprints, metrics dashboard.

**Pontos-chave**

- Before/after numbers
- Team adoption
- Sustainable not hero fix

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-21"></a>
### 21. Conte sobre uma situação: difficult stakeholder.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-21` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-21`](/interviews/?q=beh-21) |

**Resposta esperada**

Use STAR. STAR: PO não priorizava bugs — dados de user impact, customer quotes, proposed triage process.

**Pontos-chave**

- Empathy + data
- Win-win framing
- Long-term relationship

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-22"></a>
### 22. Conte sobre uma situação: automated manual work.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-22` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-22`](/interviews/?q=beh-22) |

**Resposta esperada**

Use STAR. STAR: 4h manual regression → 15min automated — ROI calculation, maintenance plan, team training.

**Pontos-chave**

- Quantify time saved
- Not just "I automated"
- Handled maintenance

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-23"></a>
### 23. Conte sobre uma situação: onboarding junior.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-23` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-23`](/interviews/?q=beh-23) |

**Resposta esperada**

Use STAR. STAR: mentee ramp em 3 weeks — pairing plan, safe tasks, feedback loops, celebration wins.

**Pontos-chave**

- Structured onboarding doc
- Psychological safety
- Measurable progress

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-24"></a>
### 24. Conte sobre uma situação: production incident.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-24` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-24`](/interviews/?q=beh-24) |

**Resposta esperada**

Use STAR. STAR: outage during your watch — triage, comms, repro in staging, verify fix, post-mortem.

**Pontos-chave**

- Calm under pressure
- Blameless post-mortem
- Added regression test

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-25"></a>
### 25. Conte sobre uma situação: said no to release.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-25` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-25`](/interviews/?q=beh-25) |

**Resposta esperada**

Use STAR. STAR: recommended no-go — evidence, risks, alternatives offered, respected final decision.

**Pontos-chave**

- Courage + data
- Not blocker mentality
- Documented recommendation

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-26"></a>
### 26. Conte sobre uma situação: cross-team collaboration.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-26` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-26`](/interviews/?q=beh-26) |

**Resposta esperada**

Use STAR. STAR: QA + DevOps + Dev reduced pipeline 60min — joint workshop, shared ownership, incremental wins.

**Pontos-chave**

- Breaking silos
- Specific contributions
- Sustainable improvement

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-27"></a>
### 27. Conte sobre uma situação: received critical feedback.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-27` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-27`](/interviews/?q=beh-27) |

**Resposta esperada**

Use STAR. STAR: code review harsh on tests — listened, improved, asked for examples, became better writer.

**Pontos-chave**

- Growth mindset
- No defensiveness
- Concrete improvement

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-28"></a>
### 28. Conte sobre uma situação: handled ambiguity.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-28` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-28`](/interviews/?q=beh-28) |

**Resposta esperada**

Use STAR. STAR: vague requirements — asked questions, created assumptions doc, validated with PO, delivered.

**Pontos-chave**

- Proactive clarification
- Document assumptions
- Minimize rework

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-29"></a>
### 29. Conte sobre uma situação: biggest failure.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-29` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-29`](/interviews/?q=beh-29) |

**Resposta esperada**

Use STAR. STAR: real failure + learning — missed regression area, shipped bug, fixed process after.

**Pontos-chave**

- Honesty valued
- Learning emphasis
- No fake "perfectionist" answer

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-30"></a>
### 30. Conte sobre uma situação: why this company.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-30` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-30`](/interviews/?q=beh-30) |

**Resposta esperada**

Use STAR. Pesquise produto, cultura, tech stack — conecte sua experiência e crescimento desejado. Específico, não genérico.

**Pontos-chave**

- Mention product you used
- Engineering blog read
- Referral if applicable

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-31"></a>
### 31. Conte sobre uma situação: salary expectations.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-31` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-31`](/interviews/?q=beh-31) |

**Resposta esperada**

Use STAR. Pesquise mercado (Glassdoor, community). Faixa baseada em pesquisa. Flexibilidade se fit cultural forte.

**Pontos-chave**

- Range not single number
- Total comp: bonus, equity
- Deflect early if needed

**Dica para entrevista**

Prepare 2-3 histórias reais antes da entrevista.

---

<a id="beh-32"></a>
### 32. Como você dá feedback construtivo a um dev?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-32` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-32`](/interviews/?q=beh-32) |

**Resposta esperada**

Específico, factual, privado, focado em impacto no produto — não pessoa. Sugira alternativa. Exemplo concreto.

**Pontos-chave**

- SBI model: Situation-Behavior-Impact
- Timely not weeks later
- Offer to pair on test

---

<a id="beh-33"></a>
### 33. Como você construiu buy-in para automação?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-33` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-33`](/interviews/?q=beh-33) |

**Resposta esperada**

Start small POC, show ROI metrics, involve devs in framework, celebrate wins, incremental adoption not mandate.

**Pontos-chave**

- Pilot project success
- Training sessions
- Executive sponsor if needed

---

<a id="beh-34"></a>
### 34. Descreva quando você errou e o que aprendeu.

| Campo | Valor |
| --- | --- |
| **ID** | `beh-34` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-34`](/interviews/?q=beh-34) |

**Resposta esperada**

Honest mistake + accountability + systemic fix. Not blame external. Show growth.

**Pontos-chave**

- Specific not vague
- Lesson applied since
- Humility valued

---

<a id="beh-35"></a>
### 35. Como você organiza seu dia como QA?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-35` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-35`](/interviews/?q=beh-35) |

**Resposta esperada**

Prioritize by risk/release, timebox exploration, automate in gaps, sync with dev on blockers, document findings promptly.

**Pontos-chave**

- Balance manual/auto/meetings
- Deep work for complex testing
- Flexible not rigid

---

<a id="beh-36"></a>
### 36. Como você alinha QA strategy com business goals?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-36` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-36`](/interviews/?q=beh-36) |

**Resposta esperada**

Understand KPIs, map tests to revenue-critical flows, report quality in business terms, quarterly strategy review with leadership.

**Pontos-chave**

- Quality supports revenue/retention
- Translate bugs to user impact
- Proactive not reactive

---

<a id="beh-37"></a>
### 37. Como responder "fale sobre você" em entrevista QA?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-37` |
| **Categoria** | Comportamental |
| **Nível** | Júnior |
| **Portal** | [`/interviews/?q=beh-37`](/interviews/?q=beh-37) |

**Resposta esperada**

Estrutura 2 min: background → experiência QA relevante → conquista concreta → por que esta vaga. Não biografia completa.

**Pontos-chave**

- Tailor para job description
- Mention automation + manual balance
- End connecting to role

---

<a id="beh-38"></a>
### 38. Como lidar com pergunta técnica que não sabe?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-38` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-38`](/interviews/?q=beh-38) |

**Resposta esperada**

Honest: "Não usei em produção, mas entendo conceito X e aprenderia via Y. Fiz similar com Z." Mostre raciocínio.

**Pontos-chave**

- Never bluff deep technical
- Related experience bridge
- Ask clarifying question

---

<a id="beh-39"></a>
### 39. Como fazer perguntas ao entrevistador?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-39` |
| **Categoria** | Comportamental |
| **Nível** | Pleno |
| **Portal** | [`/interviews/?q=beh-39`](/interviews/?q=beh-39) |

**Resposta esperada**

Prepare 3-5: stack, processo QA, desafios qualidade, crescimento, on-call. Mostra interesse genuíno.

**Pontos-chave**

- Avoid salary first round
- Team culture questions
- Quality maturity questions

---

<a id="beh-40"></a>
### 40. Como demonstrar liderança sem título lead?

| Campo | Valor |
| --- | --- |
| **ID** | `beh-40` |
| **Categoria** | Comportamental |
| **Nível** | Sênior |
| **Portal** | [`/interviews/?q=beh-40`](/interviews/?q=beh-40) |

**Resposta esperada**

Influence through metrics, mentoring, process improvements, cross-team initiatives. Exemplos concretos com impacto.

**Pontos-chave**

- Initiative not permission
- Documented outcomes
- Others vouch for impact

---

## Licença e compartilhamento

Material de estudo do **TestFlow** ([QA School](https://github.com/qaschoolbr/testflow)). Você pode compartilhar este arquivo com atribuição ao projeto.

