import { CATEGORIES } from "../config.js";
import { foods } from "../data/foods.js";
import { addToCart } from "../modules/cart.js";
import {
  bindAddToCartButtons,
  createFoodCardMarkup,
  escapeHtml,
  renderFooter,
  renderHeader,
  showToast,
} from "../modules/ui.js";

function renderCategories() {
  const container = document.getElementById("category-grid");
  if (!container) return;

  const visibleCategories = CATEGORIES.filter((category) => category.id !== "All");
  container.innerHTML = visibleCategories
    .map((category) => {
      const itemCount = foods.filter((food) => food.category === category.id).length;
      const href = `menu.html?category=${encodeURIComponent(category.id)}`;
      return `
        <a class="category-card" href="${href}">
          <span class="category-icon" aria-hidden="true">${category.icon}</span>
          <span class="category-name">${escapeHtml(category.label)}</span>
          <span class="category-meta">${itemCount} ${itemCount === 1 ? "dish" : "dishes"}</span>
        </a>
      `;
    })
    .join("");
}

function renderFeaturedFoods() {
  const container = document.getElementById("featured-grid");
  if (!container) return;

  const featured = foods.filter((food) => food.available && food.featured).slice(0, 6);
  container.innerHTML = featured.map(createFoodCardMarkup).join("");

  bindAddToCartButtons(container, featured, (food) => {
    addToCart(food, 1);
    showToast(`${food.name} added to your cart`);
  });
}

renderHeader("home");
renderFooter();
renderCategories();
renderFeaturedFoods();
