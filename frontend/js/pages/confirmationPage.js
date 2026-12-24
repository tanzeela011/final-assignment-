import { getLastOrder } from "../modules/order.js";
import { escapeHtml, formatPrice, renderFooter, renderHeader } from "../modules/ui.js";

const confirmationCard = document.getElementById("confirmation-card");
const confirmationEmpty = document.getElementById("confirmation-empty");

function renderConfirmation() {
  const order = getLastOrder();

  if (!order || !Array.isArray(order.items) || order.items.length === 0) {
    confirmationCard.hidden = true;
    confirmationEmpty.hidden = false;
    return;
  }

  confirmationEmpty.hidden = true;
  confirmationCard.hidden = false;

  const placedDate = new Date(order.createdAt);
  const formattedTime = Number.isNaN(placedDate.getTime())
    ? "Just now"
    : placedDate.toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });

  confirmationCard.innerHTML = `
    <div class="confirmation-hero">
      <div class="success-circle" aria-hidden="true">✓</div>
      <span class="badge badge-success" style="margin-bottom:0.8rem;">Order Status: ${escapeHtml(order.status)}</span>
      <h1>Thank you, ${escapeHtml(order.customerName)}!</h1>
      <p>Your order has been received and our kitchen is getting ready to prepare it fresh.</p>
      <div class="order-ref-box">
        <span>Temporary Order Ref</span>
        <strong>${escapeHtml(order._id)}</strong>
      </div>
    </div>

    <div class="confirmation-meta">
      <div class="meta-block">
        <h3>Customer</h3>
        <p>${escapeHtml(order.customerName)}</p>
      </div>
      <div class="meta-block">
        <h3>Phone Number</h3>
        <p>${escapeHtml(order.phone)}</p>
      </div>
      <div class="meta-block">
        <h3>Delivery Address</h3>
        <p>${escapeHtml(order.address)}</p>
      </div>
      <div class="meta-block">
        <h3>Payment &amp; Placed At</h3>
        <p>${escapeHtml(order.paymentMethod)} • ${escapeHtml(formattedTime)}</p>
      </div>
    </div>

    <div class="confirmation-items">
      <h2>Order Details</h2>
      ${order.items
        .map(
          (item) => `
            <div class="confirmation-item-row">
              <div>
                <strong>${escapeHtml(item.name)}</strong>
                <span> × ${item.quantity}</span>
              </div>
              <strong>${formatPrice(item.price * item.quantity)}</strong>
            </div>
          `
        )
        .join("")}
    </div>

    <div class="confirmation-total-row">
      <span>Total Amount</span>
      <span>${formatPrice(order.totalAmount)}</span>
    </div>

    <div class="sim-notice">
      Phase 1 Demo Mode: This order is saved locally in your browser. In Phase 3 it will be submitted to the Node.js &amp; MongoDB backend with server-verified pricing.
    </div>

    <div class="confirmation-actions">
      <a href="menu.html" class="btn btn-primary">Order More Food</a>
      <a href="index.html" class="btn btn-secondary">Back to Homepage</a>
    </div>
  `;
}

renderHeader("confirmation");
renderFooter();
renderConfirmation();
