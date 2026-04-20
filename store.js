/**
 * FreshCart — Client-side State Store
 * Agent 3: State management
 */
const Store = {
  products: [],
  categories: [],
  cart: { items: [], itemCount: 0, subtotal: 0, deliveryFee: 0, total: 0 },
  activeCategory: "All",
  searchQuery: "",
  listeners: [],

  subscribe(fn) { this.listeners.push(fn); },
  notify(event) { this.listeners.forEach(fn => fn(event)); },

  async loadProducts() {
    const res = await API.getProducts(this.activeCategory, this.searchQuery);
    if (res.success) {
      this.products = res.data;
      this.notify("products");
    }
  },

  async loadCategories() {
    const res = await API.getCategories();
    if (res.success) {
      const names = res.data
        .map((cat) => (typeof cat === "string" ? cat : cat?.category || String(cat)))
        .filter((cat) => cat && cat !== "All");
      this.categories = ["All", ...new Set(names)];
      this.notify("categories");
    }
  },

  async loadCart() {
    const res = await API.getCart();
    if (res.success) {
      this.cart = res.data;
      this.notify("cart");
    }
  },

  async addToCart(productId) {
    const res = await API.addToCart(productId);
    if (res.success) {
      await this.loadCart();
      this.notify("cart-added");
      return res.message;
    }
    return null;
  },

  async updateQuantity(productId, quantity) {
    await API.updateCartItem(productId, quantity);
    await this.loadCart();
  },

  async removeItem(productId) {
    await API.removeFromCart(productId);
    await this.loadCart();
  },

  async placeOrder(customer) {
    const res = await API.placeOrder(customer);
    if (res.success) {
      this.cart = { items: [], itemCount: 0, subtotal: 0, deliveryFee: 0, total: 0 };
      this.notify("cart");
      return res.data;
    }
    return null;
  },

  setCategory(cat) {
    this.activeCategory = cat;
    this.loadProducts();
    this.notify("category-changed");
  },

  setSearch(q) {
    this.searchQuery = q;
    this.loadProducts();
  },
};
