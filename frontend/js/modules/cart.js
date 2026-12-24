import { APP_CONFIG } from "../config.js";
import { readStorage, removeStorage, writeStorage } from "./storage.js";

const CART_KEY = APP_CONFIG.storageKeys.cart;

function normalizeCartItem(item) {
  return {
    foodId: String(item.foodId ?? item._id),
    name: String(item.name ?? "Dish"),
    price: Number(item.price) || 0,
    image: String(item.image ?? ""),
    category: String(item.category ?? ""),
    quantity: Math.max(1, Math.min(99, Math.floor(Number(item.quantity) || 1))),
  };
}

export function getCart() {
  const stored = readStorage(CART_KEY, []);
  if (!Array.isArray(stored)) return [];
  return stored.map(normalizeCartItem);
}

function saveCart(items) {
  writeStorage(CART_KEY, items);
  window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items } }));
}

export function addToCart(food, quantity = 1) {
  const items = getCart();
  const foodId = String(food._id ?? food.foodId);
  const existing = items.find((item) => item.foodId === foodId);

  if (existing) {
    existing.quantity = Math.min(99, existing.quantity + quantity);
  } else {
    items.push(
      normalizeCartItem({
        foodId,
        name: food.name,
        price: food.price,
        image: food.image,
        category: food.category,
        quantity,
      })
    );
  }

  saveCart(items);
  return items;
}

export function updateQuantity(foodId, nextQuantity) {
  const items = getCart();
  const id = String(foodId);

  if (nextQuantity <= 0) {
    return removeFromCart(id);
  }

  const updated = items.map((item) =>
    item.foodId === id
      ? { ...item, quantity: Math.min(99, Math.floor(nextQuantity)) }
      : item
  );

  saveCart(updated);
  return updated;
}

export function removeFromCart(foodId) {
  const id = String(foodId);
  const updated = getCart().filter((item) => item.foodId !== id);
  saveCart(updated);
  return updated;
}

export function clearCart() {
  removeStorage(CART_KEY);
  window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items: [] } }));
}

export function getCartCount(items = getCart()) {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartTotals(items = getCart()) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = items.length > 0 ? APP_CONFIG.deliveryFee : 0;
  const total = subtotal + deliveryFee;

  return {
    itemCount: getCartCount(items),
    subtotal: Number(subtotal.toFixed(2)),
    deliveryFee: Number(deliveryFee.toFixed(2)),
    total: Number(total.toFixed(2)),
  };
}
