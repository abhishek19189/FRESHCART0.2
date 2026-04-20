/**
 * FreshCart — UI Component Renderers
 * Agent 3: Frontend components
 */
const UI = {
  renderCategories(categories, active) {
    const el = document.getElementById("categories-list");
    const icons = { All:"🏪", Fruits:"🍎", Vegetables:"🥦", Dairy:"🧀", Bakery:"🍞", "Meat & Seafood":"🥩", Beverages:"🍵" };
    el.innerHTML = categories.map((cat) => {
      const label = typeof cat === "string" ? cat : cat?.category || String(cat);
      return `<button class="category-chip${label === active ? " active" : ""}" data-category="${label}">${icons[label]||"📦"} ${label}</button>`;
    }).join("");
  },

  renderProducts(products) {
    const grid = document.getElementById("products-grid");
    const empty = document.getElementById("products-empty");
    const count = document.getElementById("products-count");
    count.textContent = `${products.length} item${products.length !== 1 ? "s" : ""}`;

    if (!products.length) { grid.style.display = "none"; empty.style.display = "block"; return; }
    grid.style.display = "grid"; empty.style.display = "none";

    grid.innerHTML = products.map((p, i) => `
      <div class="product-card" style="animation-delay:${i * 0.04}s">
        <div class="product-card__image">
          <span class="product-card__category">${p.category}</span>
          <span class="product-card__rating"><span class="product-card__star">★</span> ${p.rating}</span>
          ${p.image}
        </div>
        <div class="product-card__body">
          <h3 class="product-card__name">${p.name}</h3>
          <p class="product-card__desc">${p.description}</p>
          <div class="product-card__footer">
            <div>
              <span class="product-card__price">$${p.price.toFixed(2)}</span>
              <span class="product-card__unit"> / ${p.unit}</span>
            </div>
            <button class="product-card__add-btn" data-product-id="${p.id}" aria-label="Add ${p.name} to cart" title="Add to cart">+</button>
          </div>
        </div>
      </div>
    `).join("");
  },

  renderCart(cart) {
    const body = document.getElementById("cart-body");
    const empty = document.getElementById("cart-empty");
    const footer = document.getElementById("cart-footer");
    const badge = document.getElementById("cart-badge");

    badge.textContent = cart.itemCount;
    badge.classList.toggle("visible", cart.itemCount > 0);

    if (!cart.items.length) {
      body.style.display = "none"; empty.style.display = "flex"; footer.style.display = "none";
      return;
    }
    body.style.display = "block"; empty.style.display = "none"; footer.style.display = "block";

    body.innerHTML = cart.items.map(item => `
      <div class="cart-item">
        <div class="cart-item__image">${item.image}</div>
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name}</div>
          <div class="cart-item__price">$${(item.price * item.quantity).toFixed(2)}</div>
          <div class="cart-item__controls">
            <button class="cart-item__qty-btn" data-action="decrease" data-id="${item.productId}">−</button>
            <span class="cart-item__qty">${item.quantity}</span>
            <button class="cart-item__qty-btn" data-action="increase" data-id="${item.productId}">+</button>
          </div>
        </div>
        <button class="cart-item__remove" data-action="remove" data-id="${item.productId}" aria-label="Remove">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
        </button>
      </div>
    `).join("");

    document.getElementById("cart-subtotal").textContent = `$${cart.subtotal.toFixed(2)}`;
    document.getElementById("cart-delivery").textContent = cart.deliveryFee === 0 ? "FREE" : `$${cart.deliveryFee.toFixed(2)}`;
    document.getElementById("cart-total").textContent = `$${cart.total.toFixed(2)}`;
    document.getElementById("cart-free-msg").style.display = cart.deliveryFee === 0 ? "block" : "none";
  },

  renderCheckoutSummary(cart) {
    document.getElementById("checkout-items-list").innerHTML = cart.items.map(i =>
      `<div class="checkout-item"><span>${i.name} × ${i.quantity}</span><span>$${(i.price * i.quantity).toFixed(2)}</span></div>`
    ).join("");
    document.getElementById("checkout-subtotal").textContent = `$${cart.subtotal.toFixed(2)}`;
    document.getElementById("checkout-delivery").textContent = cart.deliveryFee === 0 ? "FREE" : `$${cart.deliveryFee.toFixed(2)}`;
    document.getElementById("checkout-total").textContent = `$${cart.total.toFixed(2)}`;
  },

  showToast(message, type = "success") {
    const container = document.getElementById("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `${type === "success" ? "✅" : "❌"} ${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.style.animation = "toastOut 0.3s ease forwards"; setTimeout(() => toast.remove(), 300); }, 2500);
  },

  openCart() { document.getElementById("cart-sidebar").classList.add("open"); document.getElementById("cart-overlay").classList.add("open"); document.body.style.overflow = "hidden"; },
  closeCart() { document.getElementById("cart-sidebar").classList.remove("open"); document.getElementById("cart-overlay").classList.remove("open"); document.body.style.overflow = ""; },

  openCheckout() { this.closeCart(); this.renderCheckoutSummary(Store.cart); document.getElementById("checkout-overlay").style.display = "flex"; },
  closeCheckout() { document.getElementById("checkout-overlay").style.display = "none"; },

  showSuccess(order) {
    document.getElementById("success-order-id").textContent = `Order ${order.id}`;
    const eta = new Date(order.estimatedDelivery);
    document.getElementById("success-delivery").textContent = `🚚 Estimated delivery: ${eta.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;
    document.getElementById("success-overlay").style.display = "flex";
  },
  closeSuccess() { document.getElementById("success-overlay").style.display = "none"; },
};
