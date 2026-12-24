import { APP_CONFIG } from "../config.js";
import { getCartCount } from "./cart.js";

export function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function formatPrice(amount) {
  return `${APP_CONFIG.currencySymbol}${Number(amount || 0).toFixed(2)}`;
}

export function renderHeader(activePage = "home") {
  const header = document.getElementById("site-header");
  if (!header) return;

  const count = getCartCount();
  header.className = "site-header";
  header.innerHTML = `
    <div class="container header-inner">
      <a class="brand" href="index.html" aria-label="${escapeHtml(APP_CONFIG.brandName)} Home">
        <span class="brand-mark" aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 2c1 4 4 6 4 10a4 4 0 1 1-8 0c0-2.5 1.5-4.5 2-6 1 1 2 1 2-4Z"></path>
            <path d="M5 20h14"></path>
          </svg>
        </span>
        <span>${escapeHtml(APP_CONFIG.brandName)}</span>
      </a>

      <nav class="nav-links" id="primary-nav" aria-label="Main navigation">
        <a class="nav-link ${activePage === "home" ? "active" : ""}" href="index.html">Home</a>
        <a class="nav-link ${activePage === "menu" ? "active" : ""}" href="menu.html">Menu</a>
        <a class="nav-link ${activePage === "checkout" ? "active" : ""}" href="checkout.html">Checkout</a>
      </nav>

      <div class="header-actions">
        <a class="cart-link ${activePage === "cart" ? "active" : ""}" href="cart.html" aria-label="Shopping cart">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"></path>
          </svg>
          <span class="cart-label">Cart</span>
          <span class="cart-badge" id="cart-badge" aria-live="polite">${count}</span>
        </a>
        <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Toggle menu" aria-expanded="false" aria-controls="primary-nav">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  `;

  const toggle = header.querySelector("#menu-toggle");
  const nav = header.querySelector("#primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  window.addEventListener("cart:updated", (event) => {
    updateCartBadge(getCartCount(event.detail?.items), true);
  });
}

export function updateCartBadge(count = getCartCount(), animate = false) {
  const badge = document.getElementById("cart-badge");
  if (!badge) return;
  badge.textContent = String(count);

  if (animate) {
    badge.classList.remove("bump");
    void badge.offsetWidth;
    badge.classList.add("bump");
    setTimeout(() => badge.classList.remove("bump"), 220);
  }
}

export function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;

  const year = new Date().getFullYear();
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="brand footer-brand">
            <span class="brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2c1 4 4 6 4 10a4 4 0 1 1-8 0c0-2.5 1.5-4.5 2-6 1 1 2 1 2-4Z"></path>
                <path d="M5 20h14"></path>
              </svg>
            </span>
            <span>${escapeHtml(APP_CONFIG.brandName)}</span>
          </div>
          <p class="footer-desc">${escapeHtml(APP_CONFIG.tagline)} Prepared fresh daily with bold spices and honest ingredients.</p>
        </div>

        <div>
          <h3 class="footer-heading">Explore</h3>
          <ul class="footer-list">
            <li><a href="index.html">Home</a></li>
            <li><a href="menu.html">Full Menu</a></li>
            <li><a href="cart.html">Your Cart</a></li>
            <li><a href="checkout.html">Checkout</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Categories</h3>
          <ul class="footer-list">
            <li><a href="menu.html?category=Burgers">Burgers</a></li>
            <li><a href="menu.html?category=Pizza">Pizza</a></li>
            <li><a href="menu.html?category=Pasta%20%26%20Bowls">Pasta &amp; Bowls</a></li>
            <li><a href="menu.html?category=Desserts%20%26%20Drinks">Desserts &amp; Drinks</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">Visit &amp; Contact</h3>
          <ul class="footer-list">
            <li>${escapeHtml(APP_CONFIG.address)}</li>
            <li>${escapeHtml(APP_CONFIG.hours)}</li>
            <li>${escapeHtml(APP_CONFIG.supportPhone)}</li>
            <li>${escapeHtml(APP_CONFIG.supportEmail)}</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>© ${year} ${escapeHtml(APP_CONFIG.brandName)}. All rights reserved.</span>
        <span>Cash on Delivery • Freshly prepared to order</span>
      </div>
    </div>
  `;
}

export function createFoodCardMarkup(food) {
  return `
    <article class="food-card">
      <div class="food-card-media">
        <img src="${escapeHtml(food.image)}" alt="${escapeHtml(food.name)}" loading="lazy" />
        <span class="food-card-tag">${escapeHtml(food.category)}</span>
      </div>
      <div class="food-card-body">
        <h3 class="food-card-title">${escapeHtml(food.name)}</h3>
        <p class="food-card-desc">${escapeHtml(food.description)}</p>
        <div class="food-card-footer">
          <span class="food-price">${formatPrice(food.price)}</span>
          <button
            type="button"
            class="btn btn-primary btn-sm"
            data-add-to-cart="${escapeHtml(food._id)}"
            aria-label="Add ${escapeHtml(food.name)} to cart"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `;
}

export function bindAddToCartButtons(container, foods, onAdd) {
  container.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add-to-cart]");
    if (!button) return;

    const foodId = button.dataset.addToCart;
    const food = foods.find((item) => String(item._id) === String(foodId));
    if (!food) return;

    onAdd(food);

    const originalLabel = button.textContent;
    button.textContent = "Added ✓";
    button.classList.add("btn-added");
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalLabel;
      button.classList.remove("btn-added");
      button.disabled = false;
    }, 900);
  });
}

export function showToast(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "toast-container";
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = "toast toast-success";
  toast.innerHTML = `<span class="toast-dot" aria-hidden="true"></span><span>${escapeHtml(message)}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add("visible"));

  setTimeout(() => {
    toast.classList.remove("visible");
    setTimeout(() => toast.remove(), 260);
  }, 2400);
}
