import { clearCart, getCart, getCartTotals } from "../modules/cart.js";
import { createSimulatedOrder } from "../modules/order.js";
import { escapeHtml, formatPrice, renderFooter, renderHeader } from "../modules/ui.js";
import { validateCheckoutForm } from "../modules/validation.js";

const checkoutLayout = document.getElementById("checkout-layout");
const checkoutEmpty = document.getElementById("checkout-empty");
const form = document.getElementById("checkout-form");
const submitBtn = document.getElementById("place-order-btn");
const summaryItems = document.getElementById("checkout-summary-items");
const summarySubtotal = document.getElementById("checkout-subtotal");
const summaryDelivery = document.getElementById("checkout-delivery");
const summaryTotal = document.getElementById("checkout-total");

const fields = {
  customerName: document.getElementById("customer-name"),
  phone: document.getElementById("customer-phone"),
  address: document.getElementById("customer-address"),
};

const errorNodes = {
  customerName: document.getElementById("error-customer-name"),
  phone: document.getElementById("error-customer-phone"),
  address: document.getElementById("error-customer-address"),
};

function renderSummary() {
  const items = getCart();
  const totals = getCartTotals(items);

  if (items.length === 0) {
    checkoutLayout.hidden = true;
    checkoutEmpty.hidden = false;
    return false;
  }

  checkoutEmpty.hidden = true;
  checkoutLayout.hidden = false;

  summaryItems.innerHTML = items
    .map(
      (item) => `
        <div class="mini-item">
          <div>
            <div class="mini-item-name">${escapeHtml(item.name)}</div>
            <div class="mini-item-qty">Qty: ${item.quantity} × ${formatPrice(item.price)}</div>
          </div>
          <strong>${formatPrice(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");

  summarySubtotal.textContent = formatPrice(totals.subtotal);
  summaryDelivery.textContent = totals.deliveryFee === 0 ? "Free" : formatPrice(totals.deliveryFee);
  summaryTotal.textContent = formatPrice(totals.total);
  return true;
}

function showErrors(errors) {
  Object.keys(fields).forEach((key) => {
    const message = errors[key] ?? "";
    fields[key].classList.toggle("invalid", Boolean(message));
    fields[key].setAttribute("aria-invalid", String(Boolean(message)));
    errorNodes[key].textContent = message;
  });
}

function clearFieldError(key) {
  fields[key].classList.remove("invalid");
  fields[key].setAttribute("aria-invalid", "false");
  errorNodes[key].textContent = "";
}

renderHeader("checkout");
renderFooter();
renderSummary();

Object.keys(fields).forEach((key) => {
  fields[key]?.addEventListener("input", () => clearFieldError(key));
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const items = getCart();
  if (items.length === 0) {
    renderSummary();
    return;
  }

  const validation = validateCheckoutForm({
    customerName: fields.customerName.value,
    phone: fields.phone.value,
    address: fields.address.value,
  });

  showErrors(validation.errors);

  if (!validation.isValid) {
    const firstInvalidKey = Object.keys(validation.errors)[0];
    fields[firstInvalidKey]?.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Placing Order...";

  createSimulatedOrder(validation.sanitized, items);
  clearCart();

  window.location.href = "confirmation.html";
});
