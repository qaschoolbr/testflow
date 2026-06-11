import { fetchOrder, formatMoney, refreshCartBadge } from './shop-api.js'

function $(sel) {
  return document.querySelector(sel)
}

function renderOrder(order) {
  const root = $('#order-details')
  if (!root) return

  root.innerHTML = `
    <div class="shop-order-success">
      <p class="section-eyebrow" style="color:#34d399">Order confirmed</p>
      <h1 data-testid="order-title">Thank you for your order!</h1>
      <p>A confirmation was sent to <strong data-testid="order-email">${order.email}</strong></p>
      <div class="shop-order-id" data-testid="order-id">${order.id}</div>
      <p data-testid="order-status">Status: <strong>${order.status}</strong></p>
    </div>
    <div class="shop-order-items" data-testid="order-items-table">
      <table>
        <thead>
          <tr><th>Product</th><th>Qty</th><th>Total</th></tr>
        </thead>
        <tbody>
          ${order.items.map((item) => `
            <tr data-testid="order-line-${item.productId}">
              <td>${item.name}<br><small style="color:var(--muted)">${item.sku}</small></td>
              <td>${item.quantity}</td>
              <td>${formatMoney(item.lineTotal)}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
    <div class="shop-summary" style="margin-top:1rem;position:static">
      <div class="shop-summary-row"><span>Subtotal</span><span data-testid="order-subtotal">${formatMoney(order.subtotal)}</span></div>
      ${order.discount > 0 ? `<div class="shop-summary-row shop-summary-row--discount"><span>Discount</span><span>−${formatMoney(order.discount)}</span></div>` : ''}
      <div class="shop-summary-row"><span>Tax</span><span data-testid="order-tax">${formatMoney(order.tax)}</span></div>
      <div class="shop-summary-row"><span>Shipping</span><span data-testid="order-shipping">${order.shipping === 0 ? 'Free' : formatMoney(order.shipping)}</span></div>
      <div class="shop-summary-row shop-summary-row--total"><span>Total paid</span><span data-testid="order-total">${formatMoney(order.total)}</span></div>
    </div>
    <div style="display:flex;gap:0.75rem;justify-content:center;margin-top:1.5rem;flex-wrap:wrap">
      <a href="/shop/catalog.html" class="btn btn-primary" data-testid="order-continue-shopping">Continue shopping</a>
      <a href="/shop/" class="btn btn-secondary" data-testid="order-back-portal">← Shop portal</a>
    </div>
  `
}

async function init() {
  refreshCartBadge()
  const params = new URLSearchParams(window.location.search)
  const orderId = params.get('orderId')
  const root = $('#order-details')

  if (!orderId) {
    if (root) root.innerHTML = '<p class="shop-empty" data-testid="order-missing">No order ID provided.</p>'
    return
  }

  try {
    const { order } = await fetchOrder(orderId)
    renderOrder(order)
  } catch (err) {
    if (root) root.innerHTML = `<p class="shop-empty" data-testid="order-error">${err.message}</p>`
  }
}

document.addEventListener('DOMContentLoaded', init)
