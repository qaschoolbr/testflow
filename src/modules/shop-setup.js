import crypto from 'crypto'

const TAX_RATE = 0.08
const SHIPPING_COST = 5.99
const FREE_SHIPPING_THRESHOLD = 50
const PROMO_CODES = {
  SAVE10: { type: 'percent', value: 10, label: '10% off order' },
  QA2026: { type: 'fixed', value: 15, label: '$15 off order' },
  FREESHIP: { type: 'freeShipping', value: 0, label: 'Free shipping' },
}

export const SHOP_PRODUCTS = [
  {
    id: 'sku-001',
    sku: 'QA-HANDBOOK',
    name: 'Test Automation Handbook',
    description: '400-page guide covering unit, API, and E2E strategies with real-world examples.',
    price: 29.99,
    category: 'books',
    stock: 48,
    rating: 4.8,
    badge: 'Best seller',
    imageColor: '#6366f1',
  },
  {
    id: 'sku-002',
    sku: 'CY-PRO-MOCK',
    name: 'Cypress Pro (Mock License)',
    description: 'Sandbox-only license card for checkout flows — no real billing.',
    price: 0,
    category: 'tools',
    stock: 999,
    rating: 4.9,
    badge: 'Free',
    imageColor: '#059669',
  },
  {
    id: 'sku-003',
    sku: 'CONF-TICKET',
    name: 'Global QA Summit Ticket',
    description: 'Virtual pass — workshops on Playwright, CI pipelines, and test architecture.',
    price: 199.0,
    category: 'events',
    stock: 120,
    rating: 4.7,
    imageColor: '#db2777',
  },
  {
    id: 'sku-004',
    sku: 'FLAKY-DEBUG',
    name: 'Flaky Test Debugger Kit',
    description: 'Retry recipes, stable locator checklist, and CI flake report templates.',
    price: 49.99,
    category: 'tools',
    stock: 35,
    rating: 4.6,
    imageColor: '#f59e0b',
  },
  {
    id: 'sku-005',
    sku: 'LOAD-STARTER',
    name: 'Load Testing Starter Pack',
    description: 'k6 scripts, Grafana dashboards, and spike-test scenarios for REST APIs.',
    price: 79.99,
    category: 'tools',
    stock: 22,
    rating: 4.5,
    imageColor: '#8b5cf6',
  },
  {
    id: 'sku-006',
    sku: 'A11Y-TEMPLATE',
    name: 'Accessibility Audit Template',
    description: 'WCAG 2.2 checklist, axe integration notes, and remediation worksheet.',
    price: 19.99,
    category: 'books',
    stock: 60,
    rating: 4.4,
    imageColor: '#14b8a6',
  },
  {
    id: 'sku-007',
    sku: 'API-MOCK-PRO',
    name: 'API Mock Server Pro',
    description: 'Contract stubs, WireMock mappings, and Postman collection for microservices.',
    price: 39.99,
    category: 'tools',
    stock: 18,
    rating: 4.3,
    imageColor: '#3b82f6',
  },
  {
    id: 'sku-008',
    sku: 'MOBILE-LAB',
    name: 'Mobile E2E Lab Access',
    description: '30-day sandbox extension for Appium gestures, PWA, and device farm drills.',
    price: 59.99,
    category: 'tools',
    stock: 40,
    rating: 4.2,
    imageColor: '#ec4899',
  },
]

const carts = new Map()
const shopOrders = []

function roundMoney(value) {
  return Math.round(value * 100) / 100
}

function findProduct(productId) {
  return SHOP_PRODUCTS.find((p) => p.id === productId) ?? null
}

function createEmptyCart(cartId) {
  return {
    id: cartId,
    items: [],
    promoCode: null,
    updatedAt: new Date().toISOString(),
  }
}

function getCart(cartId) {
  if (!cartId) return null
  return carts.get(cartId) ?? null
}

function saveCart(cart) {
  cart.updatedAt = new Date().toISOString()
  carts.set(cart.id, cart)
  return cart
}

function buildLineItems(cart) {
  return cart.items.map((item) => {
    const product = findProduct(item.productId)
    if (!product) return null
    const lineTotal = roundMoney(product.price * item.quantity)
    return {
      productId: product.id,
      sku: product.sku,
      name: product.name,
      unitPrice: product.price,
      quantity: item.quantity,
      lineTotal,
    }
  }).filter(Boolean)
}

export function calculateCartTotals(cart) {
  const items = buildLineItems(cart)
  const subtotal = roundMoney(items.reduce((sum, line) => sum + line.lineTotal, 0))
  let discount = 0
  let freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD

  if (cart.promoCode && PROMO_CODES[cart.promoCode]) {
    const promo = PROMO_CODES[cart.promoCode]
    if (promo.type === 'percent') {
      discount = roundMoney(subtotal * (promo.value / 100))
    } else if (promo.type === 'fixed') {
      discount = roundMoney(Math.min(promo.value, subtotal))
    } else if (promo.type === 'freeShipping') {
      freeShipping = true
    }
  }

  const discountedSubtotal = roundMoney(Math.max(0, subtotal - discount))
  const taxable = discountedSubtotal
  const tax = roundMoney(taxable * TAX_RATE)
  const shipping = freeShipping ? 0 : SHIPPING_COST
  const total = roundMoney(discountedSubtotal + tax + shipping)
  const itemCount = items.reduce((sum, line) => sum + line.quantity, 0)

  return {
    itemCount,
    subtotal,
    discount,
    promoCode: cart.promoCode,
    promoLabel: cart.promoCode ? PROMO_CODES[cart.promoCode]?.label ?? null : null,
    tax,
    taxRate: TAX_RATE,
    shipping,
    freeShipping,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    total,
    items,
  }
}

export function getShopMeta() {
  return {
    name: 'TestFlow Shop API',
    version: '1.0.0',
    basePath: '/api/shop',
    currency: 'USD',
    taxRate: TAX_RATE,
    shippingCost: SHIPPING_COST,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    promoCodes: Object.keys(PROMO_CODES),
    categories: [...new Set(SHOP_PRODUCTS.map((p) => p.category))],
    productCount: SHOP_PRODUCTS.length,
    endpoints: [
      'GET  /api/shop/meta',
      'GET  /api/shop/products',
      'GET  /api/shop/products/:id',
      'GET  /api/shop/cart',
      'POST /api/shop/cart/items',
      'PATCH /api/shop/cart/items/:productId',
      'DELETE /api/shop/cart/items/:productId',
      'DELETE /api/shop/cart',
      'POST /api/shop/cart/promo',
      'POST /api/shop/checkout',
      'GET  /api/shop/orders/:id',
      'POST /api/shop/reset',
    ],
  }
}

export function listShopProducts({ category } = {}) {
  let result = [...SHOP_PRODUCTS]
  if (category) {
    result = result.filter((p) => p.category === category)
  }
  return result
}

export function getShopProduct(id) {
  return findProduct(id)
}

export function resolveCartId(req) {
  return req.headers['x-cart-id'] || req.query.cartId || req.body?.cartId || null
}

export function getOrCreateCart(cartId) {
  if (cartId && carts.has(cartId)) {
    return carts.get(cartId)
  }
  const id = cartId || `cart-${crypto.randomUUID()}`
  const cart = createEmptyCart(id)
  saveCart(cart)
  return cart
}

export function getCartSummary(cartId) {
  const cart = getCart(cartId)
  if (!cart) return null
  return { cartId: cart.id, ...calculateCartTotals(cart) }
}

export function addCartItem(cartId, productId, quantity = 1) {
  const product = findProduct(productId)
  if (!product) {
    return { error: { message: 'Product not found', statusCode: 404 } }
  }
  if (quantity < 1) {
    return { error: { message: 'Quantity must be >= 1', statusCode: 400 } }
  }
  if (product.stock < quantity) {
    return { error: { message: 'Insufficient stock', statusCode: 409 } }
  }

  const cart = getOrCreateCart(cartId)
  const existing = cart.items.find((i) => i.productId === productId)
  const newQty = (existing?.quantity ?? 0) + quantity
  if (newQty > product.stock) {
    return { error: { message: 'Insufficient stock for requested quantity', statusCode: 409 } }
  }
  if (existing) {
    existing.quantity = newQty
  } else {
    cart.items.push({ productId, quantity: newQty })
  }
  saveCart(cart)
  return { cartId: cart.id, ...calculateCartTotals(cart) }
}

export function updateCartItem(cartId, productId, quantity) {
  const cart = getCart(cartId)
  if (!cart) {
    return { error: { message: 'Cart not found', statusCode: 404 } }
  }
  const product = findProduct(productId)
  if (!product) {
    return { error: { message: 'Product not found', statusCode: 404 } }
  }
  if (quantity < 1) {
    return { error: { message: 'Quantity must be >= 1', statusCode: 400 } }
  }
  if (quantity > product.stock) {
    return { error: { message: 'Insufficient stock', statusCode: 409 } }
  }
  const idx = cart.items.findIndex((i) => i.productId === productId)
  if (idx === -1) {
    return { error: { message: 'Item not in cart', statusCode: 404 } }
  }
  cart.items[idx].quantity = quantity
  saveCart(cart)
  return { cartId: cart.id, ...calculateCartTotals(cart) }
}

export function removeCartItem(cartId, productId) {
  const cart = getCart(cartId)
  if (!cart) {
    return { error: { message: 'Cart not found', statusCode: 404 } }
  }
  const before = cart.items.length
  cart.items = cart.items.filter((i) => i.productId !== productId)
  if (cart.items.length === before) {
    return { error: { message: 'Item not in cart', statusCode: 404 } }
  }
  saveCart(cart)
  return { cartId: cart.id, ...calculateCartTotals(cart) }
}

export function clearCart(cartId) {
  const cart = getCart(cartId)
  if (!cart) {
    return { error: { message: 'Cart not found', statusCode: 404 } }
  }
  cart.items = []
  cart.promoCode = null
  saveCart(cart)
  return { cartId: cart.id, ...calculateCartTotals(cart) }
}

export function applyPromo(cartId, code) {
  const cart = getCart(cartId)
  if (!cart) {
    return { error: { message: 'Cart not found', statusCode: 404 } }
  }
  const normalized = String(code || '').trim().toUpperCase()
  if (!normalized) {
    return { error: { message: 'Promo code is required', statusCode: 400 } }
  }
  if (!PROMO_CODES[normalized]) {
    return { error: { message: 'Invalid promo code', statusCode: 422 } }
  }
  cart.promoCode = normalized
  saveCart(cart)
  return { cartId: cart.id, ...calculateCartTotals(cart) }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function checkout(cartId, payload = {}) {
  const cart = getCart(cartId)
  if (!cart) {
    return { error: { message: 'Cart not found', statusCode: 404 } }
  }
  const totals = calculateCartTotals(cart)
  if (totals.itemCount === 0) {
    return { error: { message: 'Cart is empty', statusCode: 400 } }
  }

  const {
    email,
    fullName,
    addressLine1,
    addressLine2 = '',
    city,
    state = '',
    postalCode,
    country = 'US',
    paymentMethod = 'card',
    cardNumber = '',
    cardExpiry = '',
    cardCvv = '',
  } = payload

  if (!email || !isValidEmail(email)) {
    return { error: { message: 'Valid email is required', statusCode: 422 } }
  }
  if (!fullName?.trim()) {
    return { error: { message: 'Full name is required', statusCode: 422 } }
  }
  if (!addressLine1?.trim() || !city?.trim() || !postalCode?.trim()) {
    return { error: { message: 'Complete shipping address is required', statusCode: 422 } }
  }
  if (!['card', 'paypal'].includes(paymentMethod)) {
    return { error: { message: 'Payment method must be card or paypal', statusCode: 422 } }
  }
  if (paymentMethod === 'card') {
    const digits = String(cardNumber).replace(/\D/g, '')
    if (digits.length < 13) {
      return { error: { message: 'Valid card number is required', statusCode: 422 } }
    }
    if (!/^\d{2}\/\d{2}$/.test(String(cardExpiry).trim())) {
      return { error: { message: 'Card expiry must be MM/YY', statusCode: 422 } }
    }
    if (!/^\d{3,4}$/.test(String(cardCvv).trim())) {
      return { error: { message: 'Valid CVV is required', statusCode: 422 } }
    }
  }

  for (const item of cart.items) {
    const product = findProduct(item.productId)
    if (!product || product.stock < item.quantity) {
      return { error: { message: `Insufficient stock for ${product?.name ?? item.productId}`, statusCode: 409 } }
    }
  }

  cart.items.forEach((item) => {
    const product = findProduct(item.productId)
    product.stock -= item.quantity
  })

  const order = {
    id: `shop-${Date.now()}`,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
    email,
    fullName: fullName.trim(),
    shippingAddress: {
      line1: addressLine1.trim(),
      line2: addressLine2.trim(),
      city: city.trim(),
      state: state.trim(),
      postalCode: postalCode.trim(),
      country,
    },
    paymentMethod,
    paymentLast4: paymentMethod === 'card' ? String(cardNumber).replace(/\D/g, '').slice(-4) : null,
    items: totals.items,
    ...totals,
  }

  shopOrders.push(order)
  cart.items = []
  cart.promoCode = null
  saveCart(cart)

  return { order }
}

export function getShopOrder(orderId) {
  return shopOrders.find((o) => o.id === orderId) ?? null
}

const ORIGINAL_STOCK = SHOP_PRODUCTS.map((p) => p.stock)

export function resetShopState() {
  carts.clear()
  shopOrders.length = 0
  SHOP_PRODUCTS.forEach((p, i) => {
    p.stock = ORIGINAL_STOCK[i]
  })
  return { message: 'Shop carts and orders cleared; stock restored' }
}
