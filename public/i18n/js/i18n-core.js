export const LOCALES = {
  en: { label: 'English', flag: '🇺🇸', dir: 'ltr' },
  'pt-BR': { label: 'Português (BR)', flag: '🇧🇷', dir: 'ltr' },
  es: { label: 'Español', flag: '🇪🇸', dir: 'ltr' },
  ar: { label: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  ja: { label: '日本語', flag: '🇯🇵', dir: 'ltr' },
  de: { label: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
}

export const RTL_LOCALES = new Set(['ar', 'he', 'fa'])

export const MESSAGES = {
  en: {
    'lab.title': 'Welcome to TestFlow',
    'lab.subtitle': 'Internationalization training lab',
    'lab.greeting': 'Hello, Demo User!',
    'lab.cta': 'Get started',
    'lab.items.zero': 'No items in cart',
    'lab.items.one': '1 item in cart',
    'lab.items.other': '{count} items in cart',
    'lab.date.label': 'Today\'s date',
    'lab.currency.label': 'Product price',
    'lab.number.label': 'Downloads',
    'lab.form.name': 'Full name',
    'lab.form.submit': 'Save',
    'lab.nav.home': 'Home',
    'lab.nav.settings': 'Settings',
    'lab.status.success': 'Changes saved successfully',
    'lab.missing': '__MISSING_KEY__',
  },
  'pt-BR': {
    'lab.title': 'Bem-vindo ao TestFlow',
    'lab.subtitle': 'Laboratório de treinamento em internacionalização',
    'lab.greeting': 'Olá, Usuário Demo!',
    'lab.cta': 'Começar',
    'lab.items.zero': 'Nenhum item no carrinho',
    'lab.items.one': '1 item no carrinho',
    'lab.items.other': '{count} itens no carrinho',
    'lab.date.label': 'Data de hoje',
    'lab.currency.label': 'Preço do produto',
    'lab.number.label': 'Downloads',
    'lab.form.name': 'Nome completo',
    'lab.form.submit': 'Salvar',
    'lab.nav.home': 'Início',
    'lab.nav.settings': 'Configurações',
    'lab.status.success': 'Alterações salvas com sucesso',
    'lab.missing': '__MISSING_KEY__',
  },
  es: {
    'lab.title': 'Bienvenido a TestFlow',
    'lab.subtitle': 'Laboratorio de entrenamiento en internacionalización',
    'lab.greeting': '¡Hola, Usuario Demo!',
    'lab.cta': 'Empezar',
    'lab.items.zero': 'Ningún artículo en el carrito',
    'lab.items.one': '1 artículo en el carrito',
    'lab.items.other': '{count} artículos en el carrito',
    'lab.date.label': 'Fecha de hoy',
    'lab.currency.label': 'Precio del producto',
    'lab.number.label': 'Descargas',
    'lab.form.name': 'Nombre completo',
    'lab.form.submit': 'Guardar',
    'lab.nav.home': 'Inicio',
    'lab.nav.settings': 'Ajustes',
    'lab.status.success': 'Cambios guardados correctamente',
    'lab.missing': '__MISSING_KEY__',
  },
  ar: {
    'lab.title': 'مرحبًا بك في TestFlow',
    'lab.subtitle': 'مختبر تدريب التدويل',
    'lab.greeting': 'مرحبًا، مستخدم تجريبي!',
    'lab.cta': 'ابدأ',
    'lab.items.zero': 'لا توجد عناصر في السلة',
    'lab.items.one': 'عنصر واحد في السلة',
    'lab.items.other': '{count} عناصر في السلة',
    'lab.date.label': 'تاريخ اليوم',
    'lab.currency.label': 'سعر المنتج',
    'lab.number.label': 'التنزيلات',
    'lab.form.name': 'الاسم الكامل',
    'lab.form.submit': 'حفظ',
    'lab.nav.home': 'الرئيسية',
    'lab.nav.settings': 'الإعدادات',
    'lab.status.success': 'تم حفظ التغييرات بنجاح',
    'lab.missing': '__MISSING_KEY__',
  },
  ja: {
    'lab.title': 'TestFlowへようこそ',
    'lab.subtitle': '国際化トレーニングラボ',
    'lab.greeting': 'こんにちは、デモユーザー！',
    'lab.cta': '始める',
    'lab.items.zero': 'カートに商品がありません',
    'lab.items.one': 'カートに1点の商品',
    'lab.items.other': 'カートに{count}点の商品',
    'lab.date.label': '今日の日付',
    'lab.currency.label': '商品価格',
    'lab.number.label': 'ダウンロード数',
    'lab.form.name': '氏名',
    'lab.form.submit': '保存',
    'lab.nav.home': 'ホーム',
    'lab.nav.settings': '設定',
    'lab.status.success': '変更を保存しました',
    'lab.missing': '__MISSING_KEY__',
  },
  de: {
    'lab.title': 'Willkommen bei TestFlow',
    'lab.subtitle': 'Internationalisierungs-Trainingslabor',
    'lab.greeting': 'Hallo, Demo-Benutzer!',
    'lab.cta': 'Loslegen',
    'lab.items.zero': 'Keine Artikel im Warenkorb',
    'lab.items.one': '1 Artikel im Warenkorb',
    'lab.items.other': '{count} Artikel im Warenkorb',
    'lab.date.label': 'Heutiges Datum',
    'lab.currency.label': 'Produktpreis',
    'lab.number.label': 'Downloads',
    'lab.form.name': 'Vollständiger Name',
    'lab.form.submit': 'Speichern',
    'lab.nav.home': 'Startseite',
    'lab.nav.settings': 'Einstellungen',
    'lab.status.success': 'Änderungen erfolgreich gespeichert',
    'lab.missing': '__MISSING_KEY__',
  },
}

const LOCALE_KEY = 'sandbox-i18n-locale'
const DEFAULT_LOCALE = 'en'

export function getStoredLocale() {
  try {
    const stored = localStorage.getItem(LOCALE_KEY)
    return stored && MESSAGES[stored] ? stored : DEFAULT_LOCALE
  } catch {
    return DEFAULT_LOCALE
  }
}

export function setStoredLocale(locale) {
  localStorage.setItem(LOCALE_KEY, locale)
}

export function t(locale, key, params = {}) {
  const dict = MESSAGES[locale] || MESSAGES[DEFAULT_LOCALE]
  let text = dict[key] ?? MESSAGES[DEFAULT_LOCALE][key] ?? key
  Object.entries(params).forEach(([k, v]) => {
    text = text.replace(`{${k}}`, String(v))
  })
  return text
}

export function pluralize(locale, count) {
  if (count === 0) return t(locale, 'lab.items.zero')
  if (count === 1) return t(locale, 'lab.items.one')
  return t(locale, 'lab.items.other', { count })
}

export function formatDate(locale) {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date())
}

export function formatCurrency(locale) {
  const currencyMap = {
    en: 'USD',
    'pt-BR': 'BRL',
    es: 'EUR',
    ar: 'SAR',
    ja: 'JPY',
    de: 'EUR',
  }
  const currency = currencyMap[locale] || 'USD'
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(49.99)
}

export function formatNumber(locale, value = 1284567) {
  return new Intl.NumberFormat(locale).format(value)
}

export function isRtl(locale) {
  return RTL_LOCALES.has(locale)
}

export function applyTranslations(locale) {
  document.documentElement.lang = locale
  document.documentElement.dir = isRtl(locale) ? 'rtl' : 'ltr'
  document.body?.setAttribute('dir', isRtl(locale) ? 'rtl' : 'ltr')

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n
    el.textContent = t(locale, key)
  })

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(locale, el.dataset.i18nPlaceholder)
  })

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(locale, el.dataset.i18nAria))
  })
}

/** Server-side mirror for API endpoint */
export function getMessagesForLocale(locale) {
  const valid = MESSAGES[locale] ? locale : DEFAULT_LOCALE
  return {
    locale: valid,
    dir: isRtl(valid) ? 'rtl' : 'ltr',
    messages: MESSAGES[valid],
  }
}
