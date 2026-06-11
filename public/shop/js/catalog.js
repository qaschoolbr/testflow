import {
  fetchProducts,
  addToCart,
  refreshCartBadge,
  formatMoney,
} from './shop-api.js'

const CATEGORY_LABELS = {
  all: 'All',
  books: 'Books',
  tools: 'Tools',
  events: 'Events',
}

const CATEGORY_ICONS = {
  books: '📚',
  tools: '🔧',
  events: '🎟',
}

let activeCategory = 'all'

function $(sel) {
  return document.querySelector(sel)
}

function productThumbStyle(product) {
  return `background: linear-gradient(135deg, ${product.imageColor}, color-mix(in srgb, ${product.imageColor} 65%, #0f1419))`
}

function productInitials(product) {
  return product.sku.split('-').slice(0, 2).map((p) => p[0]).join('')
}

function stockClass(stock) {
  if (stock < 1) return 'is-out'
  if (stock <= 10) return 'is-low'
  return ''
}

function stockLabel(stock) {
  if (stock < 1) return 'Out of stock'
  if (stock <= 10) return `${stock} left`
  return `${stock} in stock`
}

function updateProductCount(products) {
  const countEl = $('#catalog-product-count')
  if (!countEl) return

  const categoryLabel = activeCategory === 'all' ? 'all categories' : CATEGORY_LABELS[activeCategory] || activeCategory
  countEl.textContent = products.length
    ? `${products.length} product${products.length === 1 ? '' : 's'} · ${categoryLabel}`
    : `No products in ${categoryLabel}`
  countEl.hidden = false
}

function renderProducts(products) {
  const grid = $('#product-grid')
  if (!grid) return

  updateProductCount(products)

  if (!products.length) {
    grid.innerHTML = '<p class="shop-empty catalog-empty" data-testid="catalog-empty">No products in this category.</p>'
    return
  }

  grid.innerHTML = products.map((product) => {
    const icon = CATEGORY_ICONS[product.category] || '•'
    const priceHtml = product.price === 0
      ? '<span class="shop-product-price shop-product-price--free" data-testid="product-price-' + product.id + '">Free</span>'
      : `<span class="shop-product-price" data-testid="product-price-${product.id}">${formatMoney(product.price)}</span>`

    return `
    <article class="shop-product-card" data-testid="product-card-${product.id}">
      <div class="shop-product-thumb" style="${productThumbStyle(product)}" aria-hidden="true">
        <span class="shop-product-thumb-pattern"></span>
        ${productInitials(product)}
      </div>
      <div class="shop-product-body">
        <div class="shop-product-top">
          ${product.badge ? `<span class="shop-product-badge">${product.badge}</span>` : '<span></span>'}
          <span class="shop-product-category" data-testid="product-category-${product.id}">${icon} ${product.category}</span>
        </div>
        <p class="shop-product-sku" data-testid="product-sku-${product.id}">${product.sku}</p>
        <h2 data-testid="product-name-${product.id}">${product.name}</h2>
        <p class="shop-product-desc">${product.description}</p>
        <div class="shop-product-meta">
          <span class="shop-product-rating" aria-label="Rating ${product.rating} out of 5">
            ★ <span class="shop-product-rating-value">${product.rating}</span>
          </span>
          <span class="shop-product-stock ${stockClass(product.stock)}" data-testid="product-stock-${product.id}">${stockLabel(product.stock)}</span>
        </div>
        <div class="shop-product-price-row">
          ${priceHtml}
        </div>
        <div class="shop-product-actions">
          <div class="shop-qty-wrap">
            <label for="qty-${product.id}">Qty</label>
            <input type="number" id="qty-${product.id}" class="shop-qty-input" min="1" max="${Math.max(product.stock, 1)}" value="1"
                   aria-label="Quantity for ${product.name}"
                   data-testid="product-qty-${product.id}" ${product.stock < 1 ? 'disabled' : ''} />
          </div>
          <button type="button" class="btn btn-primary btn-sm" data-add-product="${product.id}"
                  data-testid="add-to-cart-${product.id}" ${product.stock < 1 ? 'disabled' : ''}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  `
  }).join('')

  grid.querySelectorAll('[data-add-product]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const productId = btn.getAttribute('data-add-product')
      const qtyInput = $(`[data-testid="product-qty-${productId}"]`)
      const quantity = Math.max(1, parseInt(qtyInput?.value || '1', 10))
      const alert = $('#catalog-alert')
      btn.disabled = true
      try {
        await addToCart(productId, quantity)
        await refreshCartBadge()
        if (alert) {
          alert.hidden = false
          alert.className = 'shop-alert shop-alert--success'
          alert.textContent = 'Added to cart!'
          setTimeout(() => { alert.hidden = true }, 2500)
        }
      } catch (err) {
        if (alert) {
          alert.hidden = false
          alert.className = 'shop-alert shop-alert--error'
          alert.textContent = err.message
        }
      } finally {
        btn.disabled = false
      }
    })
  })
}

function renderFilters(categories) {
  const wrap = $('#category-filters')
  if (!wrap) return
  const allCats = ['all', ...categories]
  wrap.innerHTML = allCats.map((cat) => `
    <button type="button" class="shop-filter-btn ${cat === activeCategory ? 'is-active' : ''}"
            data-category="${cat}" data-testid="filter-${cat}">
      ${CATEGORY_LABELS[cat] || cat}
    </button>
  `).join('')

  wrap.querySelectorAll('[data-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-category')
      loadCatalog()
    })
  })
}

async function loadCatalog() {
  const grid = $('#product-grid')
  if (grid) {
    grid.innerHTML = '<p class="shop-loading catalog-loading" data-testid="catalog-loading">Loading products…</p>'
  }

  try {
    const category = activeCategory === 'all' ? '' : activeCategory
    const [{ products }, metaRes] = await Promise.all([
      fetchProducts(category),
      fetch('/api/shop/meta'),
    ])
    const meta = await metaRes.json()

    renderFilters(meta.categories)
    renderProducts(products)
  } catch (err) {
    if (grid) {
      grid.innerHTML = `<p class="shop-empty catalog-empty" data-testid="catalog-error">${err.message}</p>`
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  refreshCartBadge()
  loadCatalog()
})
