(function () {
  const $ = (s, root = document) => root.querySelector(s)
  const $$ = (s, root = document) => root.querySelectorAll(s)

  let scenarios = []
  let activeId = null

  function setActiveScenario(id) {
    activeId = id
    const scenario = scenarios.find((s) => s.id === id)
    $$('.stability-nav-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.scenario === id)
    })
    $$('.flaky-section').forEach((section) => {
      section.classList.toggle('is-active', section.id === id)
    })
    const nameEl = $('[data-testid="stat-active-name"]')
    const strategyEl = $('[data-testid="active-strategy"]')
    const testidEl = $('[data-testid="active-testid"]')
    if (scenario) {
      if (nameEl) nameEl.textContent = scenario.title
      if (strategyEl) strategyEl.textContent = scenario.strategies.join(' · ')
      if (testidEl) testidEl.textContent = `data-testid="${scenario.testId}"`
    }
  }

  async function initNav() {
    const meta = await fetch('/api/stability/meta').then((r) => r.json())
    scenarios = meta.scenarios || []
    const nav = $('[data-testid="scenario-nav"]')
    const countEl = $('[data-testid="stat-scenarios-value"]')
    if (countEl) countEl.textContent = String(meta.scenarioCount ?? scenarios.length)

    if (!nav || !scenarios.length) return

    nav.innerHTML = scenarios.map((s, i) =>
      `<a href="#${s.id}" class="stability-nav-btn" data-scenario="${s.id}" data-testid="nav-${s.id}">
        <strong>${String(i + 1).padStart(2, '0')}. ${s.title}</strong>
        <span>${s.testId}</span>
      </a>`
    ).join('')

    nav.querySelectorAll('.stability-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => setActiveScenario(btn.dataset.scenario))
    })

    const hash = location.hash.replace('#', '')
    if (hash && scenarios.some((s) => s.id === hash)) {
      setActiveScenario(hash)
    } else if (scenarios[0]) {
      setActiveScenario(scenarios[0].id)
    }

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
          if (visible?.target?.id) setActiveScenario(visible.target.id)
        },
        { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
      )
      $$('.flaky-section').forEach((section) => observer.observe(section))
    }
  }

  $('[data-testid="reset-lab-btn"]')?.addEventListener('click', () => {
    location.reload()
  })

  // 1. Delayed button
  const delayMs = 2000 + Math.floor(Math.random() * 2000)
  setTimeout(() => {
    const btn = $('[data-testid="delayed-action-btn"]')
    if (btn) {
      btn.classList.remove('hidden')
      $('[data-testid="delayed-stage"]').textContent = 'Button ready'
    }
  }, delayMs)
  $('[data-testid="delayed-action-btn"]')?.addEventListener('click', () => {
    $('[data-testid="delayed-result"]').textContent = 'Action confirmed'
  })

  // 2. Dynamic ID — changes each load
  const dynTarget = $('[data-testid="dynamic-target"]')
  if (dynTarget) {
    dynTarget.id = `dyn-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`
  }

  // 3. Overlay dismiss after 3s
  setTimeout(() => {
    const overlay = $('[data-testid="overlay-blocker"]')
    if (overlay) overlay.classList.add('hidden')
  }, 3000)
  $('[data-testid="overlay-action-btn"]')?.addEventListener('click', () => {
    $('[data-testid="overlay-result"]').textContent = 'Form submitted'
  })

  // 4. Skeleton → content
  setTimeout(() => {
    $('[data-testid="skeleton-placeholder"]')?.classList.add('hidden')
    $('[data-testid="skeleton-content"]')?.classList.remove('hidden')
  }, 1800)

  // 5. Stale replace
  $('[data-testid="stale-btn"]')?.addEventListener('click', function onClick() {
    const container = $('[data-testid="stale-container"]')
    container.innerHTML = '<button type="button" class="btn btn-secondary" data-testid="stale-btn">Click me (v2)</button>'
    $('[data-testid="stale-result"]').textContent = 'Node replaced — re-query locator'
    $('[data-testid="stale-btn"]')?.addEventListener('click', () => {
      $('[data-testid="stale-result"]').textContent = 'Second click OK'
    })
  })

  // 6. Duplicate flash
  const dupContainer = $('[data-testid="duplicate-container"]')
  if (dupContainer) {
    const ghost = document.createElement('button')
    ghost.type = 'button'
    ghost.className = 'btn btn-primary'
    ghost.dataset.testid = 'duplicate-submit'
    ghost.textContent = 'Save'
    dupContainer.appendChild(ghost)
    setTimeout(() => ghost.remove(), 1200)
    dupContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-testid="duplicate-submit"]')
      if (btn) $('[data-testid="duplicate-result"]').textContent = 'Saved'
    })
  }

  // 7. Animated target
  $('[data-testid="animated-btn"]')?.addEventListener('click', () => {
    $('[data-testid="animated-result"]').textContent = 'Caught the moving button'
  })

  // 8. Race condition
  let raceSeq = 0
  $('[data-testid="race-trigger-btn"]')?.addEventListener('click', () => {
    raceSeq += 1
    const mySeq = raceSeq
    $('[data-testid="race-counter"]').textContent = 'Counter: …'
    setTimeout(() => {
      if (mySeq === raceSeq) $('[data-testid="race-counter"]').textContent = 'Counter: 7'
    }, 300)
    setTimeout(() => {
      $('[data-testid="race-counter"]').textContent = 'Counter: 42'
    }, 800)
  })

  initNav()
})()
