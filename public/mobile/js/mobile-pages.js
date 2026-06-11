import {
  $, $$, getAuth, setAuth, requireAuth, initShell, showToast, showResult, clearResult,
  DEMO_CREDENTIALS, enhanceAccessibility,
  bindFieldErrorClear, validateLoginFields,
} from './mobile-core.js'

const page = document.body.dataset.page

document.addEventListener('DOMContentLoaded', () => {
  enhanceAccessibility()

  switch (page) {
    case 'login': initLogin(); break
    case 'home': initHome(); break
    case 'feed': initFeed(); break
    case 'gestures': initGestures(); break
    case 'profile': initProfile(); break
  }
})

function initLogin() {
  if (getAuth()) {
    window.location.href = '/mobile/home.html'
    return
  }

  const emailInput = $('#login-email')
  const passwordInput = $('#login-password')
  const emailError = $('#login-email-error')
  const passwordError = $('#login-password-error')

  bindFieldErrorClear(emailInput, emailError)
  bindFieldErrorClear(passwordInput, passwordError)

  const params = new URLSearchParams(window.location.search)
  const redirect = params.get('redirect') || '/mobile/home.html'

  $('#login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    clearResult('#login-result')

    if (!validateLoginFields(emailInput, passwordInput, emailError, passwordError)) {
      (emailInput?.value.trim() ? passwordInput : emailInput)?.focus()
      return
    }

    const email = emailInput.value.trim()
    const password = passwordInput.value
    const useApi = $('#login-use-api')?.checked

    if (useApi) {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
        })
        const data = await res.json()
        if (!res.ok) {
          showResult('#login-result', data.error?.message || 'Login failed.', 'error')
          return
        }
        setAuth({ email: data.user.email, name: data.user.name })
        sessionStorage.setItem('sandbox-mobile-token', data.token)
        showResult('#login-result', `Welcome, ${data.user.name}!`, 'success')
        setTimeout(() => { window.location.href = redirect }, 600)
        return
      } catch {
        showResult('#login-result', 'Network error.', 'error')
        return
      }
    }

    if (email === DEMO_CREDENTIALS.email && password === DEMO_CREDENTIALS.password) {
      setAuth({ email, name: 'Demo User' })
      showResult('#login-result', 'Welcome, Demo User!', 'success')
      setTimeout(() => { window.location.href = redirect }, 600)
    } else {
      showResult('#login-result', 'Invalid credentials.', 'error')
    }
  })
}

function initHome() {
  requireAuth()
  initShell('home')
}

function initFeed() {
  requireAuth()
  initShell('feed')
  initPullRefresh()
  initInfiniteScroll()
}

function initPullRefresh() {
  const zone = $('[data-testid="feed-list"]')
  const indicator = $('[data-testid="pull-refresh-indicator"]')
  if (!zone || !indicator) return

  let startY = 0
  let pulling = false

  zone.addEventListener('touchstart', (e) => {
    if (zone.scrollTop === 0) {
      startY = e.touches[0].clientY
      pulling = true
    }
  }, { passive: true })

  zone.addEventListener('touchmove', (e) => {
    if (!pulling) return
    const diff = e.touches[0].clientY - startY
    if (diff > 0 && diff < 120) {
      indicator.classList.toggle('visible', diff > 40)
      indicator.textContent = diff > 80 ? 'Release to refresh' : 'Pull to refresh'
    }
  }, { passive: true })

  zone.addEventListener('touchend', () => {
    if (indicator.classList.contains('visible')) {
      indicator.textContent = 'Refreshing…'
      setTimeout(() => {
        prependFeedItem()
        indicator.classList.remove('visible')
        showToast('Feed refreshed')
      }, 800)
    }
    pulling = false
  })
}

function prependFeedItem() {
  const list = $('[data-testid="feed-list"]')
  if (!list) return
  const li = document.createElement('li')
  li.className = 'mobile-list-item'
  li.setAttribute('data-testid', `feed-item-new-${Date.now()}`)
  li.setAttribute('aria-label', 'New feed item')
  li.innerHTML = `
    <div class="mobile-avatar" aria-hidden="true">N</div>
    <div class="mobile-list-item-body">
      <strong>New update</strong>
      <span>Just now · Pull-to-refresh worked</span>
    </div>`
  list.prepend(li)
}

function initInfiniteScroll() {
  const sentinel = $('[data-testid="feed-sentinel"]')
  const list = $('[data-testid="feed-list"]')
  if (!sentinel || !list) return

  let loading = false
  let pageNum = 1

  const observer = new IntersectionObserver(async (entries) => {
    if (entries[0].isIntersecting && !loading) {
      loading = true
      sentinel.textContent = 'Loading more…'
      await new Promise((r) => setTimeout(r, 600))
      pageNum += 1
      for (let i = 0; i < 3; i++) {
        const li = document.createElement('li')
        li.className = 'mobile-list-item'
        li.setAttribute('data-testid', `feed-item-page${pageNum}-${i}`)
        li.setAttribute('aria-label', `Feed item page ${pageNum} item ${i}`)
        li.innerHTML = `
          <div class="mobile-avatar" aria-hidden="true">${pageNum}</div>
          <div class="mobile-list-item-body">
            <strong>Scroll item ${pageNum}.${i + 1}</strong>
            <span>Loaded via infinite scroll</span>
          </div>`
        list.appendChild(li)
      }
      sentinel.textContent = ''
      loading = false
    }
  }, { root: $('[data-testid="feed-list"]'), threshold: 0.1 })

  observer.observe(sentinel)
}

function initGestures() {
  requireAuth()
  initShell('gestures')
  initCarousel()
  initLongPress()
  initDoubleTap()
}

function initCarousel() {
  const carousel = $('[data-testid="swipe-carousel"]')
  const dots = $$('[data-testid="swipe-dot"]')
  if (!carousel) return

  carousel.addEventListener('scroll', () => {
    const slideWidth = carousel.querySelector('.swipe-slide')?.offsetWidth ?? 1
    const index = Math.round(carousel.scrollLeft / (slideWidth + 12))
    dots.forEach((dot, i) => dot.classList.toggle('active', i === index))
    $('[data-testid="carousel-index"]').textContent = String(index + 1)
  }, { passive: true })

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const slide = carousel.querySelectorAll('.swipe-slide')[i]
      slide?.scrollIntoView({ behavior: 'smooth', inline: 'center' })
    })
  })
}

function initLongPress() {
  const btn = $('[data-testid="long-press-btn"]')
  const result = $('[data-testid="long-press-result"]')
  if (!btn) return

  let timer = null

  const start = () => {
    timer = setTimeout(() => {
      result.textContent = 'Long press detected!'
      result.className = 'mobile-result visible success'
      showToast('Long press!')
    }, 800)
  }
  const cancel = () => clearTimeout(timer)

  btn.addEventListener('touchstart', start, { passive: true })
  btn.addEventListener('mousedown', start)
  btn.addEventListener('touchend', cancel)
  btn.addEventListener('touchmove', cancel)
  btn.addEventListener('mouseup', cancel)
  btn.addEventListener('mouseleave', cancel)
}

function initDoubleTap() {
  const btn = $('[data-testid="double-tap-btn"]')
  const counter = $('[data-testid="double-tap-count"]')
  if (!btn || !counter) return

  let lastTap = 0
  let count = 0

  btn.addEventListener('click', () => {
    const now = Date.now()
    if (now - lastTap < 300) {
      count += 1
      counter.textContent = String(count)
      showToast(`Double tap! Count: ${count}`)
    }
    lastTap = now
  })
}

function initProfile() {
  requireAuth()
  initShell('profile')

  $('#profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault()
    showToast('Profile saved')
    showResult('#profile-result', 'Changes saved successfully.', 'success')
  })

  $('#notif-toggle')?.addEventListener('change', (e) => {
    showToast(e.target.checked ? 'Notifications on' : 'Notifications off')
  })
}
