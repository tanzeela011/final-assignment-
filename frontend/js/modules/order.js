import { APP_CONFIG } from "../config.js";
import { getCartTotals } from "./cart.js";
import { readStorage, writeStorage } from "./storage.js";

const ORDER_KEY = APP_CONFIG.storageKeys.lastOrder;

function generateTemporaryReference() {
  const now = new Date();
  const datePart = `${String(now.getFullYear()).slice(-2)}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const randomPart = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `EK-${datePart}-${randomPart}`;
}

/**
 * Phase 1 simulation: creates a local order record matching the future
 * MongoDB Order schema so Phase 3 can swap in POST /api/orders cleanly.
 */
export function createSimulatedOrder(customer, cartItems) {
  const totals = getCartTotals(cartItems);

  const order = {
    _id: generateTemporaryReference(),
    customerName: customer.customerName,
    phone: customer.phone,
    address: customer.address,
    items: cartItems.map((item) => ({
      foodId: item.foodId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    })),
    totalAmount: totals.total,
    deliveryFee: totals.deliveryFee,
    subtotal: totals.subtotal,
    paymentMethod: "Cash on Delivery",
    status: "Pending",
    createdAt: new Date().toISOString(),
    simulated: true,
  };

  writeStorage(ORDER_KEY, order);
  return order;
}

export function getLastOrder() {
  return readStorage(ORDER_KEY, null);
}
