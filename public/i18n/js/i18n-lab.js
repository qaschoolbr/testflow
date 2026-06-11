import {
  LOCALES, getStoredLocale, setStoredLocale, applyTranslations,
  pluralize, formatDate, formatCurrency, formatNumber, isRtl, t,
} from './i18n-core.js'

let itemCount = 2

document.addEventListener('DOMContentLoaded', () => {
  initLocaleSelector()
  refreshAll(getStoredLocale())
})

function initLocaleSelector() {
  const select = document.querySelector('[data-testid="locale-select"]')
  if (!select) return

  Object.entries(LOCALES).forEach(([code, meta]) => {
    const opt = document.createElement('option')
    opt.value = code
    opt.textContent = `${meta.flag} ${meta.label}`
    opt.dataset.testid = `locale-option-${code}`
    select.appendChild(opt)
  })

  select.value = getStoredLocale()
  select.addEventListener('change', () => {
    setStoredLocale(select.value)
    refreshAll(select.value)
  })

  document.querySelector('[data-testid="plural-minus"]')?.addEventListener('click', () => {
    itemCount = Math.max(0, itemCount - 1)
    updatePlural(getStoredLocale())
  })

  document.querySelector('[data-testid="plural-plus"]')?.addEventListener('click', () => {
    itemCount += 1
    updatePlural(getStoredLocale())
  })

  document.querySelector('[data-testid="fetch-api-btn"]')?.addEventListener('click', fetchApiMessages)

  document.querySelector('[data-testid="i18n-form"]')?.addEventListener('submit', (e) => {
    e.preventDefault()
    const locale = getStoredLocale()
    const status = document.querySelector('[data-testid="form-status"]')
    if (status) {
      status.textContent = t(locale, 'lab.status.success')
      status.hidden = false
    }
  })
}

function refreshAll(locale) {
  applyTranslations(locale)
  updateLocaleBadge(locale)
  updateFormattedValues(locale)
  updatePlural(locale)
  document.querySelector('[data-testid="form-status"]')?.setAttribute('hidden', '')
}

function updateLocaleBadge(locale) {
  const badge = document.querySelector('[data-testid="locale-badge"]')
  const dirBadge = document.querySelector('[data-testid="dir-badge"]')
  if (badge) badge.textContent = locale
  if (dirBadge) {
    dirBadge.textContent = isRtl(locale) ? 'RTL' : 'LTR'
    dirBadge.classList.toggle('rtl', isRtl(locale))
  }
}

function updateFormattedValues(locale) {
  const dateEl = document.querySelector('[data-testid="formatted-date"]')
  const currencyEl = document.querySelector('[data-testid="formatted-currency"]')
  const numberEl = document.querySelector('[data-testid="formatted-number"]')
  if (dateEl) dateEl.textContent = formatDate(locale)
  if (currencyEl) currencyEl.textContent = formatCurrency(locale)
  if (numberEl) numberEl.textContent = formatNumber(locale)
}

function updatePlural(locale) {
  const countEl = document.querySelector('[data-testid="plural-count"]')
  const textEl = document.querySelector('[data-testid="plural-text"]')
  if (countEl) countEl.textContent = String(itemCount)
  if (textEl) textEl.textContent = pluralize(locale, itemCount)
}

async function fetchApiMessages() {
  const locale = getStoredLocale()
  const resultEl = document.querySelector('[data-testid="api-i18n-result"]')
  if (!resultEl) return

  resultEl.textContent = 'Loading…'
  try {
    const res = await fetch(`/api/i18n/messages?locale=${encodeURIComponent(locale)}`)
    const data = await res.json()
    resultEl.textContent = JSON.stringify(data, null, 2)
  } catch (err) {
    resultEl.textContent = `Error: ${err.message}`
  }
}
