import {
  fetchCart,
  placeOrder,
  formatMoney,
  refreshCartBadge,
} from './shop-api.js'

function $(sel) {
  return document.querySelector(sel)
}

function setFieldError(fieldId, message) {
  const input = $(`#${fieldId}`)
  const error = $(`#${fieldId}-error`)
  if (input) {
    input.setAttribute('aria-invalid', message ? 'true' : 'false')
  }
  if (error) {
    error.textContent = message || ''
    error.hidden = !message
  }
}

function clearErrors() {
  ['email', 'fullName', 'addressLine1', 'city', 'postalCode', 'cardNumber', 'cardExpiry', 'cardCvv'].forEach((id) => {
    setFieldError(id, '')
  })
}

function validateClient(payload, paymentMethod) {
  clearErrors()
  let valid = true

  if (!payload.email) {
    setFieldError('email', 'Email is required.')
    valid = false
  }
  if (!payload.fullName) {
    setFieldError('fullName', 'Full name is required.')
    valid = false
  }
  if (!payload.addressLine1) {
    setFieldError('addressLine1', 'Address is required.')
    valid = false
  }
  if (!payload.city) {
    setFieldError('city', 'City is required.')
    valid = false
  }
  if (!payload.postalCode) {
    setFieldError('postalCode', 'Postal code is required.')
    valid = false
  }

  if (paymentMethod === 'card') {
    if (!payload.cardNumber.replace(/\D/g, '')) {
      setFieldError('cardNumber', 'Card number is required.')
      valid = false
    }
    if (!payload.cardExpiry) {
      setFieldError('cardExpiry', 'Expiry is required (MM/YY).')
      valid = false
    }
    if (!payload.cardCvv) {
      setFieldError('cardCvv', 'CVV is required.')
      valid = false
    }
  }

  return valid
}

function renderSummary(cart) {
  const el = $('#checkout-summary')
  if (!el) return

  if (!cart.itemCount) {
    el.innerHTML = '<p class="shop-empty">Your cart is empty. <a href="/shop/catalog.html">Browse products</a></p>'
    $('#checkout-form')?.setAttribute('hidden', '')
    return
  }

  el.innerHTML = `
    <h2>Order summary</h2>
    ${cart.items.map((item) => `
      <div class="shop-summary-row">
        <span>${item.name} × ${item.quantity}</span>
        <span>${formatMoney(item.lineTotal)}</span>
      </div>
    `).join('')}
    <div class="shop-summary-row"><span>Subtotal</span><span data-testid="checkout-subtotal">${formatMoney(cart.subtotal)}</span></div>
    ${cart.discount > 0 ? `<div class="shop-summary-row shop-summary-row--discount"><span>Discount</span><span>−${formatMoney(cart.discount)}</span></div>` : ''}
    <div class="shop-summary-row"><span>Tax</span><span data-testid="checkout-tax">${formatMoney(cart.tax)}</span></div>
    <div class="shop-summary-row"><span>Shipping</span><span data-testid="checkout-shipping">${cart.shipping === 0 ? 'Free' : formatMoney(cart.shipping)}</span></div>
    <div class="shop-summary-row shop-summary-row--total"><span>Total</span><span data-testid="checkout-total">${formatMoney(cart.total)}</span></div>
  `
}

function togglePaymentFields(method) {
  const cardFields = $('#card-fields')
  if (cardFields) cardFields.hidden = method !== 'card'
}

async function init() {
  refreshCartBadge()
  const cart = await fetchCart()
  renderSummary(cart)

  const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]')
  paymentRadios.forEach((radio) => {
    radio.addEventListener('change', () => togglePaymentFields(radio.value))
  })
  togglePaymentFields(document.querySelector('input[name="paymentMethod"]:checked')?.value || 'card')

  $('#checkout-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const alert = $('#checkout-alert')
    if (alert) alert.hidden = true

    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'card'
    const payload = {
      email: $('#email')?.value.trim(),
      fullName: $('#fullName')?.value.trim(),
      addressLine1: $('#addressLine1')?.value.trim(),
      addressLine2: $('#addressLine2')?.value.trim(),
      city: $('#city')?.value.trim(),
      state: $('#state')?.value.trim(),
      postalCode: $('#postalCode')?.value.trim(),
      country: $('#country')?.value || 'US',
      paymentMethod,
      cardNumber: $('#cardNumber')?.value.trim(),
      cardExpiry: $('#cardExpiry')?.value.trim(),
      cardCvv: $('#cardCvv')?.value.trim(),
    }

    if (!validateClient(payload, paymentMethod)) return

    const btn = $('#place-order-btn')
    if (btn) btn.disabled = true

    try {
      const { order } = await placeOrder(payload)
      window.location.href = `/shop/order.html?orderId=${encodeURIComponent(order.id)}`
    } catch (err) {
      if (alert) {
        alert.hidden = false
        alert.className = 'shop-alert shop-alert--error'
        alert.textContent = err.message
      }
      if (btn) btn.disabled = false
    }
  })
}

document.addEventListener('DOMContentLoaded', init)
