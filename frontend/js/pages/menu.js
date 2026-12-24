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

const availableFoods = foods.filter((food) => food.available);
const params = new URLSearchParams(window.location.search);
const initialCategory = params.get("category");

const state = {
  category: CATEGORIES.some((cat) => cat.id === initialCategory) ? initialCategory : "All",
  search: "",
};

const chipsContainer = document.getElementById("category-chips");
const foodGrid = document.getElementById("menu-grid");
const emptyState = document.getElementById("menu-empty");
const resultsCount = document.getElementById("results-count");
const searchInput = document.getElementById("menu-search");
const clearSearchBtn = document.getElementById("clear-search");
const resetFiltersBtn = document.getElementById("reset-filters");

function getFilteredFoods() {
  const query = state.search.trim().toLowerCase();
  return availableFoods.filter((food) => {
    const matchesCategory = state.category === "All" || food.category === state.category;
    const matchesSearch =
      !query ||
      food.name.toLowerCase().includes(query) ||
      food.description.toLowerCase().includes(query) ||
      food.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderCategoryChips() {
  if (!chipsContainer) return;
  chipsContainer.innerHTML = CATEGORIES.map(
    (category) => `
      <button
        type="button"
        class="chip ${state.category === category.id ? "active" : ""}"
        data-category="${escapeHtml(category.id)}"
        aria-pressed="${state.category === category.id}"
      >
        <span aria-hidden="true">${category.icon}</span>
        <span>${escapeHtml(category.label)}</span>
      </button>
    `
  ).join("");
}

function renderMenu() {
  if (!foodGrid || !emptyState || !resultsCount) return;

  const filtered = getFilteredFoods();
  resultsCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "dish" : "dishes"}`;

  if (clearSearchBtn) {
    clearSearchBtn.classList.toggle("visible", state.search.length > 0);
  }

  if (filtered.length === 0) {
    foodGrid.innerHTML = "";
    foodGrid.hidden = true;
    emptyState.hidden = false;
    return;
  }

  emptyState.hidden = true;
  foodGrid.hidden = false;
  foodGrid.innerHTML = filtered.map(createFoodCardMarkup).join("");
}

function updateUrlCategory() {
  const nextUrl = new URL(window.location.href);
  if (state.category === "All") {
    nextUrl.searchParams.delete("category");
  } else {
    nextUrl.searchParams.set("category", state.category);
  }
  window.history.replaceState({}, "", nextUrl);
}

renderHeader("menu");
renderFooter();
renderCategoryChips();
renderMenu();

if (chipsContainer) {
  chipsContainer.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-category]");
    if (!chip) return;
    state.category = chip.dataset.category;
    renderCategoryChips();
    renderMenu();
    updateUrlCategory();
  });
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    renderMenu();
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", () => {
    state.search = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    renderMenu();
  });
}

if (resetFiltersBtn) {
  resetFiltersBtn.addEventListener("click", () => {
    state.category = "All";
    state.search = "";
    if (searchInput) searchInput.value = "";
    renderCategoryChips();
    renderMenu();
    updateUrlCategory();
  });
}

if (foodGrid) {
  bindAddToCartButtons(foodGrid, availableFoods, (food) => {
    addToCart(food, 1);
    showToast(`${food.name} added to your cart`);
  });
}
