/**
 * FreshCart — Main App Controller
 * Agent 4: Integration & event wiring
 */
(async function App() {
  // ── Initialize data ──
  await Promise.all([Store.loadCategories(), Store.loadProducts(), Store.loadCart()]);

  // ── Subscribe to store changes ──
  Store.subscribe((event) => {
    if (event === "products") UI.renderProducts(Store.products);
    if (event === "categories" || event === "category-changed") UI.renderCategories(Store.categories, Store.activeCategory);
    if (event === "cart" || event === "cart-added") UI.renderCart(Store.cart);
    if (event === "cart-added") {
      const badge = document.getElementById("cart-badge");
      badge.classList.remove("bounce");
      void badge.offsetWidth; // trigger reflow
      badge.classList.add("bounce");
    }
  });

  // ── Initial render ──
  UI.renderCategories(Store.categories, Store.activeCategory);
  UI.renderProducts(Store.products);
  UI.renderCart(Store.cart);

  // ── Navbar scroll effect ──
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 40);
  });

  // ── Hero CTA ──
  document.getElementById("hero-cta").addEventListener("click", () => {
    document.getElementById("main-content").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("logo-link").addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ── Category selection ──
  document.getElementById("categories-list").addEventListener("click", (e) => {
    const chip = e.target.closest(".category-chip");
    if (chip) {
      Store.setCategory(chip.dataset.category);
      document.getElementById("products-title").textContent =
        chip.dataset.category === "All" ? "All Products" : chip.dataset.category;
    }
  });

  // ── Search ──
  let searchTimer;
  document.getElementById("search-input").addEventListener("input", (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => Store.setSearch(e.target.value.trim()), 300);
  });

  // ── Add to cart (delegated) ──
  document.getElementById("products-grid").addEventListener("click", async (e) => {
    const btn = e.target.closest(".product-card__add-btn");
    if (btn) {
      btn.classList.add("added");
      setTimeout(() => btn.classList.remove("added"), 300);
      const msg = await Store.addToCart(btn.dataset.productId);
      if (msg) UI.showToast(msg);
    }
  });

  // ── Cart toggle ──
  document.getElementById("cart-toggle").addEventListener("click", UI.openCart.bind(UI));
  document.getElementById("cart-close").addEventListener("click", UI.closeCart.bind(UI));
  document.getElementById("cart-overlay").addEventListener("click", UI.closeCart.bind(UI));

  // ── Cart item actions (delegated) ──
  document.getElementById("cart-body").addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const { action, id } = btn.dataset;
    const item = Store.cart.items.find(i => i.productId === id);
    if (action === "increase") await Store.updateQuantity(id, item.quantity + 1);
    if (action === "decrease") await Store.updateQuantity(id, item.quantity - 1);
    if (action === "remove") await Store.removeItem(id);
  });

  // ── Checkout flow ──
  document.getElementById("checkout-btn").addEventListener("click", () => UI.openCheckout());
  document.getElementById("checkout-close").addEventListener("click", () => UI.closeCheckout());

  document.getElementById("checkout-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = document.getElementById("place-order-btn");
    btn.disabled = true;
    btn.textContent = "Placing Order...";

    const customer = {
      name: document.getElementById("customer-name").value,
      email: document.getElementById("customer-email").value,
      phone: document.getElementById("customer-phone").value,
      address: document.getElementById("customer-address").value,
    };

    const order = await Store.placeOrder(customer);
    btn.disabled = false;
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg> Place Order';

    if (order) {
      UI.closeCheckout();
      UI.showSuccess(order);
      document.getElementById("checkout-form").reset();
    } else {
      UI.showToast("Failed to place order", "error");
    }
  });

  // ── Success modal ──
  document.getElementById("success-continue").addEventListener("click", () => {
    UI.closeSuccess();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ── Escape key handler ──
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      UI.closeCart();
      UI.closeCheckout();
      UI.closeSuccess();
    }
  });
})();
