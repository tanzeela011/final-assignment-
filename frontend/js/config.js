export const APP_CONFIG = {
  brandName: "Tanzeela's Kitchen",
  tagline: "Wood-fired comfort, delivered fresh to your door.",
  currencySymbol: "$",
  deliveryFee: 0,
  apiBaseUrl: "http://localhost:5000/api",
  storageKeys: {
    cart: "Tanzeela's_kitchen_cart",
    lastOrder: "Tanzeela's_kitchen_last_order",
  },
  supportEmail: "hello@Tanzeelakitchen.local",
  supportPhone: "+1 (555) 234-8900",
  address: "420 Hearthwood Ave, Midtown",
  hours: "Daily, 11:00 AM – 11:00 PM",
};

export const CATEGORIES = [
  { id: "All", label: "All Dishes", icon: "🍽️", description: "Explore our entire freshly cooked menu." },
  { id: "Burgers", label: "Burgers", icon: "🍔", description: "Juicy smashed patties on toasted brioche." },
  { id: "Pizza", label: "Pizza", icon: "🍕", description: "Blistered sourdough crusts from the stone oven." },
  { id: "Pasta & Bowls", label: "Pasta & Bowls", icon: "🍝", description: "Hearty pastas, saffron biryani, and fresh bowls." },
  { id: "Sides & Grill", label: "Sides & Grill", icon: "🍗", description: "Crispy glazed wings and fire-roasted bites." },
  { id: "Desserts & Drinks", label: "Desserts & Drinks", icon: "🍰", description: "Indulgent sweets and chilled house coolers." },
];
