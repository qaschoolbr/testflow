const BREAKPOINTS = [
  { id: 'sm', label: 'sm', min: 0, max: 639 },
  { id: 'md', label: 'md', min: 640, max: 1023 },
  { id: 'lg', label: 'lg', min: 1024, max: Infinity },
]

const VIEWPORT_PRESETS = {
  375: { label: 'Mobile', breakpoint: 'sm' },
  768: { label: 'Tablet', breakpoint: 'md' },
  1280: { label: 'Desktop', breakpoint: 'lg' },
  full: { label: 'Full width', breakpoint: null },
}

document.addEventListener('DOMContentLoaded', () => {
  initViewportBar()

  if (document.body.dataset.page === 'playground') {
    initPlayground()
  }
})

function initViewportBar() {
  const stage = document.querySelector('[data-testid="visual-viewport-stage"]')
  const meta = document.querySelector('[data-testid="viewport-meta"]')
  const buttons = document.querySelectorAll('[data-viewport]')
  if (!stage || !meta) return

  let activePreset = 'full'

  const applyPreset = (preset) => {
    activePreset = preset
    buttons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.viewport === preset)
    })

    if (preset === 'full') {
      stage.style.maxWidth = ''
      stage.classList.remove('is-framed')
      stage.dataset.viewportWidth = 'full'
    } else {
      const width = Number(preset)
      stage.style.maxWidth = `${width}px`
      stage.classList.add('is-framed')
      stage.dataset.viewportWidth = String(width)
    }

    updateViewportMeta(meta, stage, activePreset)
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => applyPreset(btn.dataset.viewport))
  })

  window.addEventListener('resize', () => {
    updateViewportMeta(meta, stage, activePreset)
  })

  applyPreset('full')
}

function updateViewportMeta(meta, stage, preset) {
  const width = getEffectiveWidth(stage, preset)
  const bp = resolveBreakpoint(width)
  const presetInfo = VIEWPORT_PRESETS[preset]
  const presetLabel = presetInfo ? presetInfo.label : 'Custom'

  meta.innerHTML = `${width}px · ${presetLabel}<span class="bp-tag" data-testid="viewport-breakpoint">${bp.label}</span>`
}

function getEffectiveWidth(stage, preset) {
  if (preset !== 'full') return Number(preset)
  return Math.round(stage.getBoundingClientRect().width)
}

function resolveBreakpoint(width) {
  return BREAKPOINTS.find((bp) => width >= bp.min && width <= bp.max) || BREAKPOINTS[0]
}

function initPlayground() {
  const toggles = document.querySelectorAll('[data-visual-break]')
  toggles.forEach((input) => {
    input.addEventListener('change', () => {
      document.body.classList.toggle(input.dataset.visualBreak, input.checked)
      updateActiveCount()
    })
  })

  document.querySelector('[data-testid="reset-breaks-btn"]')?.addEventListener('click', () => {
    toggles.forEach((input) => {
      input.checked = false
      document.body.classList.remove(input.dataset.visualBreak)
    })
    updateActiveCount()
  })

  document.querySelector('[data-testid="break-all-btn"]')?.addEventListener('click', () => {
    toggles.forEach((input) => {
      input.checked = true
      document.body.classList.add(input.dataset.visualBreak)
    })
    updateActiveCount()
  })

  updateActiveCount()
}

function updateActiveCount() {
  const count = document.querySelectorAll('[data-visual-break]:checked').length
  const el = document.querySelector('[data-testid="break-count"]')
  if (el) el.textContent = String(count)
}
