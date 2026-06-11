import {
  fetchCart,
  updateCartItem,
  removeCartItem,
  applyPromoCode,
  formatMoney,
  refreshCartBadge,
} from './shop-api.js'

function $(sel) {
  return document.querySelector(sel)
}

function renderSummary(cart) {
  const summary = $('#cart-summary')
  if (!summary) return

  summary.innerHTML = `
    <h2>Order summary</h2>
    <div class="shop-summary-row"><span>Subtotal (${cart.itemCount} items)</span><span data-testid="cart-subtotal">${formatMoney(cart.subtotal)}</span></div>
    ${cart.discount > 0 ? `<div class="shop-summary-row shop-summary-row--discount"><span>Discount ${cart.promoCode ? `(${cart.promoCode})` : ''}</span><span data-testid="cart-discount">−${formatMoney(cart.discount)}</span></div>` : ''}
    <div class="shop-summary-row"><span>Tax (${Math.round((cart.taxRate || 0.08) * 100)}%)</span><span data-testid="cart-tax">${formatMoney(cart.tax)}</span></div>
    <div class="shop-summary-row"><span>Shipping</span><span data-testid="cart-shipping">${cart.shipping === 0 ? 'Free' : formatMoney(cart.shipping)}</span></div>
    <div class="shop-summary-row shop-summary-row--total"><span>Total</span><span data-testid="cart-total">${formatMoney(cart.total)}</span></div>
    ${cart.freeShipping === false && cart.subtotal > 0 ? `<p style="font-size:0.75rem;color:var(--muted);margin:0.5rem 0 0">Free shipping over ${formatMoney(cart.freeShippingThreshold || 50)}</p>` : ''}
    <form class="shop-promo-form" id="promo-form" data-testid="promo-form">
      <input type="text" id="promo-code" placeholder="Promo code (SAVE10)" data-testid="promo-input" aria-label="Promo code" />
      <button type="submit" class="btn btn-secondary btn-sm" data-testid="promo-apply">Apply</button>
    </form>
    <a href="/shop/checkout.html" class="btn btn-primary" style="width:100%;margin-top:0.75rem;text-align:center"
       data-testid="checkout-btn" ${cart.itemCount === 0 ? 'aria-disabled="true" tabindex="-1" style="pointer-events:none;opacity:0.5;width:100%;margin-top:0.75rem;text-align:center"' : ''}>
      Proceed to checkout
    </a>
  `

  $('#promo-form')?.addEventListener('submit', async (e) => {
    e.preventDefault()
    const code = $('#promo-code')?.value
    const alert = $('#cart-alert')
    try {
      const updated = await applyPromoCode(code)
      renderCart(updated)
      if (alert) {
        alert.hidden = false
        alert.className = 'shop-alert shop-alert--success'
        alert.textContent = `Promo applied: ${code}`
      }
    } catch (err) {
      if (alert) {
        alert.hidden = false
        alert.className = 'shop-alert shop-alert--error'
        alert.textContent = err.message
      }
    }
  })
}

function renderCart(cart) {
  const list = $('#cart-items')
  const empty = $('#cart-empty')
  refreshCartBadge()

  if (!cart.itemCount) {
    if (list) list.innerHTML = ''
    if (empty) empty.hidden = false
    renderSummary(cart)
    return
  }

  if (empty) empty.hidden = true
  if (list) {
    list.innerHTML = cart.items.map((item) => `
      <article class="shop-cart-item" data-testid="cart-item-${item.productId}">
        <div>
          <h3 data-testid="cart-item-name-${item.productId}">${item.name}</h3>
          <div class="shop-cart-item-sku">${item.sku}</div>
          <div class="shop-cart-item-controls">
            <label class="visually-hidden" for="qty-${item.productId}">Quantity</label>
            <input type="number" class="shop-qty-input" id="qty-${item.productId}" min="1" value="${item.quantity}"
                   data-testid="cart-qty-${item.productId}" />
            <button type="button" class="btn btn-secondary btn-sm" data-update="${item.productId}"
                    data-testid="cart-update-${item.productId}">Update</button>
            <button type="button" class="btn btn-secondary btn-sm" data-remove="${item.productId}"
                    data-testid="cart-remove-${item.productId}">Remove</button>
          </div>
        </div>
        <div style="text-align:right">
          <div class="shop-product-price" data-testid="cart-line-total-${item.productId}">${formatMoney(item.lineTotal)}</div>
          <div style="font-size:0.72rem;color:var(--muted)">${formatMoney(item.unitPrice)} each</div>
        </div>
      </article>
    `).join('')

    list.querySelectorAll('[data-update]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-update')
        const qty = parseInt($(`#qty-${id}`)?.value || '1', 10)
        try {
          const updated = await updateCartItem(id, qty)
          renderCart(updated)
        } catch (err) {
          showError(err.message)
        }
      })
    })

    list.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-remove')
        try {
          const updated = await removeCartItem(id)
          renderCart(updated)
        } catch (err) {
          showError(err.message)
        }
      })
    })
  }

  renderSummary(cart)
}

function showError(message) {
  const alert = $('#cart-alert')
  if (!alert) return
  alert.hidden = false
  alert.className = 'shop-alert shop-alert--error'
  alert.textContent = message
}

async function init() {
  try {
    const cart = await fetchCart()
    renderCart(cart)
  } catch (err) {
    showError(err.message)
  }
}

document.addEventListener('DOMContentLoaded', init)
