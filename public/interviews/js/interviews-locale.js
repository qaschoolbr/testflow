;(function (global) {
  const STORAGE_KEY = 'testflow-interviews-lang'

  const UI = {
    pt: {
      htmlLang: 'pt-BR',
      pageTitle: 'TestFlow · QA Interview Prep',
      skipLink: 'Ir para o conteúdo',
      navQuestions: 'Perguntas',
      navTips: 'Dicas',
      navRoadmap: 'Roadmap',
      heroEyebrow: 'Preparação para entrevistas · /interviews/',
      heroTitle: 'As perguntas mais comuns<br /><span class="hero-gradient-text">em entrevistas de QA</span>',
      heroLead: 'Guia interativo com perguntas reais de entrevistas para QA Manual, Automação, API, CI/CD, performance e comportamental — cada uma com <strong>resposta esperada</strong>, pontos-chave e dicas para impressionar o entrevistador. Filtre por categoria, nível ou busque por palavra-chave.',
      heroQuestionsBtn: 'Ver perguntas',
      heroSampleBtn: 'Exemplo: QA vs QC',
      heroBadgeCount: '500 perguntas',
      heroBadgeLevels: '3 níveis',
      statQuestions: 'Perguntas',
      statCategories: 'Categorias',
      statLevels: 'Níveis',
      statPractice: 'Links sandbox',
      topicsEyebrow: 'Tópicos cobertos',
      topicsNote: 'Filtros via URL: <code>?category=api</code>, <code>?level=mid</code>, <code>?search=flaky</code> — combine com <code>?q=auto-4</code> para abrir uma pergunta específica. Use <code>?lang=pt</code> para português.',
      questionsEyebrow: 'Banco de perguntas',
      questionsHeading: 'Perguntas e respostas esperadas',
      questionsSubtitle: 'Clique em cada pergunta para revelar a resposta. Use os filtros para focar no seu nível ou área.',
      searchLabel: 'Buscar perguntas',
      searchPlaceholder: 'Buscar por palavra-chave (ex.: flaky, API, STAR…)',
      clearFilters: 'Limpar filtros',
      expandAll: 'Expandir todas',
      collapseAll: 'Recolher',
      expectedAnswer: 'Resposta esperada',
      keyPoints: 'Pontos-chave',
      interviewTip: 'Dica para entrevista',
      emptyState: 'Nenhuma pergunta encontrada. Tente outro filtro ou termo de busca.',
      countFiltered: (n, total) => `<strong>${n}</strong> de <strong>${total}</strong> perguntas exibidas`,
      countTotal: (total) => `<strong>${total}</strong> perguntas no acervo`,
      filtersPrefix: 'Filtros:',
      searchFilter: (q) => `busca: "${q}"`,
      paginationShowing: (from, to, total) => `Exibindo <strong>${from}–${to}</strong> de <strong>${total}</strong>`,
      paginationPage: (page, totalPages) => `Página ${page} de ${totalPages}`,
      paginationPrev: 'Anterior',
      paginationNext: 'Próxima',
      paginationAria: 'Paginação de perguntas',
      tipsEyebrow: 'Antes da entrevista',
      tipsHeading: 'Dicas para se sair bem',
      tipsSubtitle: 'Além de decorar respostas, entrevistadores avaliam raciocínio, comunicação e experiência real.',
      ctaHeading: 'Continue estudando',
      ctaText: 'Combine este guia com o <a href="/roadmap/">QA Career Roadmap</a> para trilha completa e o <a href="/pyramid/">Test Pyramid Guide</a> para estratégia de automação em entrevistas técnicas.',
      ctaBtn: 'Ver roadmap de carreira',
      footer: 'TestFlow · QA Interview Prep · <a href="/interviews/QA-INTERVIEW-PREP.md" download>Download PT (.md)</a> · <a href="/interviews/QA-INTERVIEW-PREP-EN.md" download>Download EN (.md)</a> · <a href="/">Hub TestFlow</a>',
      langToggle: 'English',
      langToggleFlag: '🇺🇸',
      langToggleAria: 'Mudar para inglês',
      topicFundamentals: 'Fundamentos',
      topicAutomation: 'Automação',
      topicApi: 'API REST',
      topicCicd: 'CI/CD',
      topicPerformance: 'Performance',
      topicSecurity: 'OWASP',
      topicAgile: 'Agile',
      topicBehavioral: 'STAR',
      tipStarTitle: 'Use o método STAR',
      tipStarBody: 'Situação, Tarefa, Ação, Resultado — estruture histórias comportamentais com dados concretos e impacto no negócio.',
      tipExamplesTitle: 'Traga exemplos reais',
      tipExamplesBody: 'Substitua teoria por projetos seus: bugs encontrados, automação que mantém, conflitos resolvidos com dev/PO.',
      tipSandboxTitle: 'Pratique no sandbox',
      tipSandboxBody: 'Referencie portais que você usou: <a href="/cypress/lab.html">Cypress</a>, <a href="/api/">API</a>, <a href="/security/">Security</a>, <a href="/pyramid/">Pirâmide</a>.',
      tipHonestyTitle: 'Seja honesto sobre lacunas',
      tipHonestyBody: 'Não sabe Appium? Diga o que sabe, como aprenderia, e o que já fez de similar (ex.: Playwright mobile).',
      backLinkAria: 'Voltar ao hub TestFlow',
      navAria: 'Navegação do portal de entrevistas',
      filterCategoryAria: 'Filtrar por categoria',
      filterLevelAria: 'Filtrar por nível',
      filterCategoryLabel: 'Categoria',
      filterLevelLabel: 'Nível',
      statsAria: 'Destaques do portal de entrevistas',
      heroImgAlt: 'Ilustração de preparação para entrevista QA com pergunta e resposta esperada',
      categories: {
        all: 'Todas',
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
      difficulty: {
        all: 'Todos níveis',
        junior: 'Júnior',
        mid: 'Pleno',
        senior: 'Sênior',
      },
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'TestFlow · QA Interview Prep',
      skipLink: 'Skip to content',
      navQuestions: 'Questions',
      navTips: 'Tips',
      navRoadmap: 'Roadmap',
      heroEyebrow: 'Interview preparation · /interviews/',
      heroTitle: 'The most common questions<br /><span class="hero-gradient-text">in QA interviews</span>',
      heroLead: 'Interactive guide with real interview questions for Manual QA, Automation, API, CI/CD, performance, and behavioral topics — each with an <strong>expected answer</strong>, key points, and tips to impress interviewers. Filter by category, level, or keyword.',
      heroQuestionsBtn: 'Browse questions',
      heroSampleBtn: 'Example: QA vs QC',
      heroBadgeCount: '500 questions',
      heroBadgeLevels: '3 levels',
      statQuestions: 'Questions',
      statCategories: 'Categories',
      statLevels: 'Levels',
      statPractice: 'Sandbox links',
      topicsEyebrow: 'Topics covered',
      topicsNote: 'URL filters: <code>?category=api</code>, <code>?level=mid</code>, <code>?search=flaky</code> — combine with <code>?q=auto-4</code> to open a specific question. Use <code>?lang=pt</code> for Portuguese.',
      questionsEyebrow: 'Question bank',
      questionsHeading: 'Questions and expected answers',
      questionsSubtitle: 'Click each question to reveal the answer. Use filters to focus on your level or area.',
      searchLabel: 'Search questions',
      searchPlaceholder: 'Search by keyword (e.g. flaky, API, STAR…)',
      clearFilters: 'Clear filters',
      expandAll: 'Expand all',
      collapseAll: 'Collapse',
      expectedAnswer: 'Expected answer',
      keyPoints: 'Key points',
      interviewTip: 'Interview tip',
      emptyState: 'No questions found. Try another filter or search term.',
      countFiltered: (n, total) => `<strong>${n}</strong> of <strong>${total}</strong> questions shown`,
      countTotal: (total) => `<strong>${total}</strong> questions in the bank`,
      filtersPrefix: 'Filters:',
      searchFilter: (q) => `search: "${q}"`,
      paginationShowing: (from, to, total) => `Showing <strong>${from}–${to}</strong> of <strong>${total}</strong>`,
      paginationPage: (page, totalPages) => `Page ${page} of ${totalPages}`,
      paginationPrev: 'Previous',
      paginationNext: 'Next',
      paginationAria: 'Question pagination',
      tipsEyebrow: 'Before the interview',
      tipsHeading: 'Tips to perform well',
      tipsSubtitle: 'Beyond memorizing answers, interviewers assess reasoning, communication, and real experience.',
      ctaHeading: 'Keep studying',
      ctaText: 'Combine this guide with the <a href="/roadmap/">QA Career Roadmap</a> for a full learning path and the <a href="/pyramid/">Test Pyramid Guide</a> for automation strategy in technical interviews.',
      ctaBtn: 'View career roadmap',
      footer: 'TestFlow · QA Interview Prep · <a href="/interviews/QA-INTERVIEW-PREP.md" download>Download PT (.md)</a> · <a href="/interviews/QA-INTERVIEW-PREP-EN.md" download>Download EN (.md)</a> · <a href="/">TestFlow hub</a>',
      langToggle: 'Português',
      langToggleFlag: '🇧🇷',
      langToggleAria: 'Switch to Portuguese',
      topicFundamentals: 'Fundamentals',
      topicAutomation: 'Automation',
      topicApi: 'API REST',
      topicCicd: 'CI/CD',
      topicPerformance: 'Performance',
      topicSecurity: 'OWASP',
      topicAgile: 'Agile',
      topicBehavioral: 'STAR',
      tipStarTitle: 'Use the STAR method',
      tipStarBody: 'Situation, Task, Action, Result — structure behavioral stories with concrete data and business impact.',
      tipExamplesTitle: 'Bring real examples',
      tipExamplesBody: 'Replace theory with your projects: bugs found, automation you maintain, conflicts resolved with dev/PO.',
      tipSandboxTitle: 'Practice in the sandbox',
      tipSandboxBody: 'Reference portals you used: <a href="/cypress/lab.html">Cypress</a>, <a href="/api/">API</a>, <a href="/security/">Security</a>, <a href="/pyramid/">Pyramid</a>.',
      tipHonestyTitle: 'Be honest about gaps',
      tipHonestyBody: "Don't know Appium? Say what you do know, how you'd learn, and what similar work you've done (e.g. Playwright mobile).",
      backLinkAria: 'Back to TestFlow hub',
      navAria: 'Interview portal navigation',
      filterCategoryAria: 'Filter by category',
      filterLevelAria: 'Filter by level',
      filterCategoryLabel: 'Category',
      filterLevelLabel: 'Level',
      statsAria: 'Interview portal highlights',
      heroImgAlt: 'QA interview prep illustration with question and expected answer',
      categories: {
        all: 'All',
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
      difficulty: {
        all: 'All levels',
        junior: 'Junior',
        mid: 'Mid-level',
        senior: 'Senior',
      },
    },
  }

  let locale = 'en'
  let enMap = new Map()

  function readInitialLocale() {
    const params = new URLSearchParams(window.location.search)
    const fromUrl = params.get('lang')
    if (fromUrl === 'en' || fromUrl === 'pt') return fromUrl
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'pt') return stored
    return 'en'
  }

  function strings() {
    return UI[locale] || UI.pt
  }

  function setEnQuestions(list) {
    enMap = new Map((list || []).map((item) => [item.id, item]))
  }

  function resolveQuestion(item) {
    if (locale !== 'en') return item
    const en = enMap.get(item.id)
    if (!en) return item
    return {
      ...item,
      question: en.question,
      answer: en.answer,
      bullets: en.bullets || item.bullets,
      tip: en.tip ?? item.tip,
    }
  }

  function getCategoriesMeta() {
    const s = strings()
    return {
      all: { label: s.categories.all, testId: 'filter-all' },
      fundamentals: { label: s.categories.fundamentals, testId: 'filter-fundamentals' },
      manual: { label: s.categories.manual, testId: 'filter-manual' },
      automation: { label: s.categories.automation, testId: 'filter-automation' },
      api: { label: s.categories.api, testId: 'filter-api' },
      cicd: { label: s.categories.cicd, testId: 'filter-cicd' },
      performance: { label: s.categories.performance, testId: 'filter-performance' },
      security: { label: s.categories.security, testId: 'filter-security' },
      agile: { label: s.categories.agile, testId: 'filter-agile' },
      behavioral: { label: s.categories.behavioral, testId: 'filter-behavioral' },
    }
  }

  function getDifficultyMeta() {
    const s = strings()
    return {
      all: { label: s.difficulty.all, testId: 'diff-all' },
      junior: { label: s.difficulty.junior, testId: 'diff-junior' },
      mid: { label: s.difficulty.mid, testId: 'diff-mid' },
      senior: { label: s.difficulty.senior, testId: 'diff-senior' },
    }
  }

  function applyStaticText() {
    const s = strings()
    document.documentElement.lang = s.htmlLang
    document.title = s.pageTitle

    const map = {
      'skip-link': s.skipLink,
      'nav-questions': s.navQuestions,
      'nav-tips': s.navTips,
      'nav-roadmap': s.navRoadmap,
      'hero-eyebrow': s.heroEyebrow,
      'hero-lead': s.heroLead,
      'hero-questions-btn': s.heroQuestionsBtn,
      'hero-sample-btn': s.heroSampleBtn,
      'stat-label-questions': s.statQuestions,
      'stat-label-categories': s.statCategories,
      'stat-label-levels': s.statLevels,
      'stat-label-practice': s.statPractice,
      'topics-eyebrow': s.topicsEyebrow,
      'topics-note': s.topicsNote,
      'questions-eyebrow': s.questionsEyebrow,
      'questions-heading': s.questionsHeading,
      'questions-subtitle': s.questionsSubtitle,
      'clear-filters': s.clearFilters,
      'filter-category-label': s.filterCategoryLabel,
      'filter-level-label': s.filterLevelLabel,
      'tips-eyebrow': s.tipsEyebrow,
      'tips-heading': s.tipsHeading,
      'tips-subtitle': s.tipsSubtitle,
      'cta-heading': s.ctaHeading,
      'cta-text': s.ctaText,
      'cta-btn': s.ctaBtn,
      'footer-text': s.footer,
      'topic-fundamentals': s.topicFundamentals,
      'topic-automation': s.topicAutomation,
      'topic-api': s.topicApi,
      'topic-cicd': s.topicCicd,
      'topic-performance': s.topicPerformance,
      'topic-security': s.topicSecurity,
      'topic-agile': s.topicAgile,
      'topic-behavioral': s.topicBehavioral,
      'tip-star-title': s.tipStarTitle,
      'tip-star-body': s.tipStarBody,
      'tip-examples-title': s.tipExamplesTitle,
      'tip-examples-body': s.tipExamplesBody,
      'tip-sandbox-title': s.tipSandboxTitle,
      'tip-sandbox-body': s.tipSandboxBody,
      'tip-honesty-title': s.tipHonestyTitle,
      'tip-honesty-body': s.tipHonestyBody,
    }

    Object.entries(map).forEach(([key, value]) => {
      document.querySelectorAll(`[data-i18n="${key}"]`).forEach((el) => {
        if (['hero-eyebrow', 'topics-note', 'hero-lead', 'cta-text', 'footer-text', 'tip-star-body', 'tip-examples-body', 'tip-sandbox-body', 'tip-honesty-body'].includes(key)) {
          el.innerHTML = value
        } else {
          el.textContent = value
        }
      })
    })

    const heroTitle = document.querySelector('[data-i18n="hero-title"]')
    if (heroTitle) heroTitle.innerHTML = s.heroTitle

    const searchInput = document.getElementById('interviews-search')
    if (searchInput) searchInput.placeholder = s.searchPlaceholder

    const langBtn = document.querySelector('[data-testid="interviews-lang-toggle"]')
    if (langBtn) {
      langBtn.setAttribute('aria-label', s.langToggleAria)
      const flag = langBtn.querySelector('.interviews-lang-toggle-flag')
      const label = langBtn.querySelector('.interviews-lang-toggle-label')
      if (flag) flag.textContent = s.langToggleFlag
      if (label) label.textContent = s.langToggle
    }

    if (typeof window.updateInterviewsToggleAllButton === 'function') {
      window.updateInterviewsToggleAllButton()
    }

    const badgeCount = document.querySelector('[data-testid="interviews-hero-badge-count"]')
    if (badgeCount) badgeCount.textContent = s.heroBadgeCount

    const badgeLevels = document.querySelector('[data-testid="interviews-hero-badge-levels"]')
    if (badgeLevels) badgeLevels.textContent = s.heroBadgeLevels

    const heroImg = document.querySelector('[data-testid="interviews-hero-preview"] img')
    if (heroImg) heroImg.alt = s.heroImgAlt

    const backLink = document.querySelector('[data-testid="nav-back-catalog"]')
    if (backLink) backLink.setAttribute('aria-label', s.backLinkAria)

    const nav = document.querySelector('[data-testid="interviews-header"] .landing-nav')
    if (nav) nav.setAttribute('aria-label', s.navAria)

    const catChips = document.getElementById('interviews-category-chips')
    if (catChips) catChips.setAttribute('aria-labelledby', 'interviews-category-label')

    const diffChips = document.getElementById('interviews-difficulty-chips')
    if (diffChips) diffChips.setAttribute('aria-labelledby', 'interviews-level-label')

    const statsStrip = document.querySelector('[data-testid="interviews-stats-strip"]')
    if (statsStrip) statsStrip.setAttribute('aria-label', s.statsAria)

    const paginationNav = document.getElementById('interviews-pagination')
    if (paginationNav) paginationNav.setAttribute('aria-label', s.paginationAria)

    const searchLabel = document.querySelector('.interviews-search-label .visually-hidden')
    if (searchLabel) searchLabel.textContent = s.searchLabel
  }

  function setLocale(next, { skipStorage = false } = {}) {
    locale = next === 'en' ? 'en' : 'pt'
    if (!skipStorage) localStorage.setItem(STORAGE_KEY, locale)
    applyStaticText()
    return locale
  }

  function getLocale() {
    return locale
  }

  function toggleLocale() {
    return setLocale(locale === 'pt' ? 'en' : 'pt')
  }

  locale = readInitialLocale()

  global.InterviewsLocale = {
    getLocale,
    setLocale,
    toggleLocale,
    strings,
    resolveQuestion,
    setEnQuestions,
    getCategoriesMeta,
    getDifficultyMeta,
    applyStaticText,
  }
})(window)
