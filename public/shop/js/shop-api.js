const CART_KEY = 'sandbox-shop-cart-id'

export function getCartId() {
  return localStorage.getItem(CART_KEY)
}

export function setCartId(id) {
  if (id) localStorage.setItem(CART_KEY, id)
  else localStorage.removeItem(CART_KEY)
}

function cartHeaders() {
  const cartId = getCartId()
  const headers = { 'Content-Type': 'application/json' }
  if (cartId) headers['X-Cart-Id'] = cartId
  return headers
}

async function parseJson(res) {
  const data = await res.json()
  if (!res.ok) {
    const message = data?.error?.message || res.statusText
    throw new Error(message)
  }
  return data
}

export async function fetchProducts(category = '') {
  const qs = category ? `?category=${encodeURIComponent(category)}` : ''
  const res = await fetch(`/api/shop/products${qs}`)
  return parseJson(res)
}

export async function fetchCart() {
  const res = await fetch('/api/shop/cart', { headers: cartHeaders() })
  return parseJson(res)
}

export async function addToCart(productId, quantity = 1) {
  const res = await fetch('/api/shop/cart/items', {
    method: 'POST',
    headers: cartHeaders(),
    body: JSON.stringify({ productId, quantity }),
  })
  const data = await parseJson(res)
  if (data.cartId) setCartId(data.cartId)
  return data
}

export async function updateCartItem(productId, quantity) {
  const res = await fetch(`/api/shop/cart/items/${productId}`, {
    method: 'PATCH',
    headers: cartHeaders(),
    body: JSON.stringify({ quantity }),
  })
  return parseJson(res)
}

export async function removeCartItem(productId) {
  const res = await fetch(`/api/shop/cart/items/${productId}`, {
    method: 'DELETE',
    headers: cartHeaders(),
  })
  return parseJson(res)
}

export async function clearCart() {
  const res = await fetch('/api/shop/cart', {
    method: 'DELETE',
    headers: cartHeaders(),
  })
  return parseJson(res)
}

export async function applyPromoCode(code) {
  const res = await fetch('/api/shop/cart/promo', {
    method: 'POST',
    headers: cartHeaders(),
    body: JSON.stringify({ code }),
  })
  return parseJson(res)
}

export async function placeOrder(payload) {
  const res = await fetch('/api/shop/checkout', {
    method: 'POST',
    headers: cartHeaders(),
    body: JSON.stringify(payload),
  })
  return parseJson(res)
}

export async function fetchOrder(orderId) {
  const res = await fetch(`/api/shop/orders/${encodeURIComponent(orderId)}`)
  return parseJson(res)
}

export function formatMoney(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function updateCartBadge(count) {
  document.querySelectorAll('[data-testid="cart-badge"]').forEach((el) => {
    el.textContent = String(count)
    el.hidden = count <= 0
  })
}

export async function refreshCartBadge() {
  try {
    const cart = await fetchCart()
    updateCartBadge(cart.itemCount || 0)
    return cart
  } catch {
    updateCartBadge(0)
    return null
  }
}
