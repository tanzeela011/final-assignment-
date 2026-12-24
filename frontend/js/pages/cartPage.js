import {
  clearCart,
  getCart,
  getCartTotals,
  removeFromCart,
  updateQuantity,
} from "../modules/cart.js";
import {
  escapeHtml,
  formatPrice,
  renderFooter,
  renderHeader,
  showToast,
} from "../modules/ui.js";

const cartLayout = document.getElementById("cart-layout");
const cartEmpty = document.getElementById("cart-empty");
const cartItemsContainer = document.getElementById("cart-items");
const cartCountLabel = document.getElementById("cart-item-summary");
const summarySubtotal = document.getElementById("summary-subtotal");
const summaryDelivery = document.getElementById("summary-delivery");
const summaryTotal = document.getElementById("summary-total");
const clearCartBtn = document.getElementById("clear-cart-btn");

function renderCartPage() {
  const items = getCart();
  const totals = getCartTotals(items);

  if (items.length === 0) {
    cartLayout.hidden = true;
    cartEmpty.hidden = false;
    return;
  }

  cartEmpty.hidden = true;
  cartLayout.hidden = false;
  cartCountLabel.textContent = `${totals.itemCount} ${totals.itemCount === 1 ? "item" : "items"} in your cart`;

  cartItemsContainer.innerHTML = items
    .map(
      (item) => `
        <article class="cart-item" data-food-id="${escapeHtml(item.foodId)}">
          <img class="cart-item-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
          <div class="cart-item-info">
            <h3 class="cart-item-title">${escapeHtml(item.name)}</h3>
            <span class="cart-item-meta">${escapeHtml(item.category)}</span>
            <span class="cart-item-unit">${formatPrice(item.price)} each</span>
          </div>
          <div class="cart-item-actions">
            <span class="cart-item-subtotal">${formatPrice(item.price * item.quantity)}</span>
            <div style="display:flex;align-items:center;gap:0.45rem;">
              <div class="qty-control" aria-label="Quantity for ${escapeHtml(item.name)}">
                <button class="qty-btn" type="button" data-action="decrease" data-food-id="${escapeHtml(item.foodId)}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
                <span class="qty-value">${item.quantity}</span>
                <button class="qty-btn" type="button" data-action="increase" data-food-id="${escapeHtml(item.foodId)}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
              </div>
              <button class="btn btn-ghost btn-sm" type="button" data-action="remove" data-food-id="${escapeHtml(item.foodId)}" aria-label="Remove ${escapeHtml(item.name)}">Remove</button>
            </div>
          </div>
        </article>
      `
    )
    .join("");

  summarySubtotal.textContent = formatPrice(totals.subtotal);
  summaryDelivery.textContent = totals.deliveryFee === 0 ? "Free" : formatPrice(totals.deliveryFee);
  summaryTotal.textContent = formatPrice(totals.total);
}

renderHeader("cart");
renderFooter();
renderCartPage();

if (cartItemsContainer) {
  cartItemsContainer.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-action]");
    if (!btn) return;

    const { action, foodId } = btn.dataset;
    const item = getCart().find((entry) => entry.foodId === foodId);
    if (!item) return;

    if (action === "increase") {
      updateQuantity(foodId, item.quantity + 1);
    } else if (action === "decrease") {
      if (item.quantity === 1) {
        removeFromCart(foodId);
        showToast(`${item.name} removed from cart`);
      } else {
        updateQuantity(foodId, item.quantity - 1);
      }
    } else if (action === "remove") {
      removeFromCart(foodId);
      showToast(`${item.name} removed from cart`);
    }

    renderCartPage();
  });
}

if (clearCartBtn) {
  clearCartBtn.addEventListener("click", () => {
    clearCart();
    renderCartPage();
    showToast("Cart cleared");
  });
}
