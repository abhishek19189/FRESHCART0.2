/**
 * FreshCart — API Client Layer
 * Agent 3: Frontend API abstraction
 */
const API = {
  base: "/api",
  localMode: window.location.protocol === "file:",
  localCartKey: "freshcart-local-cart",
  localOrdersKey: "freshcart-local-orders",

  get localProducts() {
    return window.PRODUCTS_DATA || [];
  },

  get localCategories() {
    return [...new Set(this.localProducts.map((p) => typeof p.category === "string" ? p.category : String(p.category)))];
  },

  get localCartItems() {
    const raw = localStorage.getItem(this.localCartKey);
    return raw ? JSON.parse(raw) : [];
  },

  set localCartItems(items) {
    localStorage.setItem(this.localCartKey, JSON.stringify(items));
  },

  get localOrders() {
    const raw = localStorage.getItem(this.localOrdersKey);
    return raw ? JSON.parse(raw) : [];
  },

  set localOrders(orders) {
    localStorage.setItem(this.localOrdersKey, JSON.stringify(orders));
  },

  computeCart(items) {
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = subtotal > 35 ? 0 : 4.99;
    const total = subtotal + deliveryFee;
    return {
      items,
      itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: Math.round(subtotal * 100) / 100,
      deliveryFee: Math.round(deliveryFee * 100) / 100,
      total: Math.round(total * 100) / 100,
      freeDeliveryThreshold: 35,
    };
  },

  async get(endpoint) {
    if (this.localMode) {
      return this.localGet(endpoint);
    }

    try {
      const res = await fetch(this.base + endpoint);
      if (!res.ok) throw new Error("Network error");
      return res.json();
    } catch (err) {
      this.localMode = true;
      return this.localGet(endpoint);
    }
  },

  async post(endpoint, body) {
    if (this.localMode) {
      return this.localPost(endpoint, body);
    }

    try {
      const res = await fetch(this.base + endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Network error");
      return res.json();
    } catch (err) {
      this.localMode = true;
      return this.localPost(endpoint, body);
    }
  },

  async put(endpoint, body) {
    if (this.localMode) {
      return this.localPut(endpoint, body);
    }

    try {
      const res = await fetch(this.base + endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error("Network error");
      return res.json();
    } catch (err) {
      this.localMode = true;
      return this.localPut(endpoint, body);
    }
  },

  async del(endpoint) {
    if (this.localMode) {
      return this.localDel(endpoint);
    }

    try {
      const res = await fetch(this.base + endpoint, { method: "DELETE" });
      if (!res.ok) throw new Error("Network error");
      return res.json();
    } catch (err) {
      this.localMode = true;
      return this.localDel(endpoint);
    }
  },

  localGetProducts(category, search) {
    let filtered = [...this.localProducts];
    if (category && category !== "All") {
      filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (search) {
      const term = search.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }
    return { success: true, count: filtered.length, data: filtered };
  },

  localGet(endpoint) {
    if (endpoint.startsWith("/products")) {
      const url = new URL("http://example.com" + endpoint);
      return this.localGetProducts(url.searchParams.get("category"), url.searchParams.get("search"));
    }
    if (endpoint === "/products/categories") {
      return { success: true, data: this.localCategories };
    }
    if (endpoint === "/cart") {
      return { success: true, data: this.computeCart(this.localCartItems) };
    }
    if (endpoint === "/orders") {
      return { success: true, count: this.localOrders.length, data: this.localOrders };
    }
    return { success: false, message: "Endpoint unavailable in local mode" };
  },

  localPost(endpoint, body) {
    if (endpoint === "/cart") {
      const { productId, quantity = 1 } = body;
      const product = this.localProducts.find((p) => p.id === productId);
      if (!product) {
        return { success: false, message: "Product not found" };
      }
      if (!product.inStock) {
        return { success: false, message: "Product is out of stock" };
      }
      const cart = this.localCartItems;
      const existing = cart.find((item) => item.productId === productId);
      if (existing) {
        existing.quantity += quantity;
      } else {
        cart.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          unit: product.unit,
          image: product.image,
          quantity,
        });
      }
      this.localCartItems = cart;
      return { success: true, message: `${product.name} added to cart`, data: cart.find((item) => item.productId === productId) };
    }
    if (endpoint === "/orders") {
      const cartItems = this.localCartItems;
      if (!cartItems.length) {
        return { success: false, message: "Cart is empty" };
      }
      const { customer } = body;
      if (!customer || !customer.name || !customer.address) {
        return { success: false, message: "Customer name and address are required" };
      }
      const totals = this.computeCart(cartItems);
      const orders = this.localOrders;
      const order = {
        id: `ORD-${Date.now()}`,
        items: [...cartItems],
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        status: "confirmed",
        customer,
        createdAt: new Date().toISOString(),
        estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
      };
      orders.unshift(order);
      this.localOrders = orders;
      this.localCartItems = [];
      return { success: true, message: "Order placed successfully!", data: order };
    }
    return { success: false, message: "Endpoint unavailable in local mode" };
  },

  localPut(endpoint, body) {
    if (endpoint.startsWith("/cart/")) {
      const productId = endpoint.replace("/cart/", "");
      const cart = this.localCartItems;
      const item = cart.find((i) => i.productId === productId);
      if (!item) {
        return { success: false, message: "Item not in cart" };
      }
      const quantity = body.quantity;
      if (quantity <= 0) {
        this.localCartItems = cart.filter((i) => i.productId !== productId);
        return { success: true, message: "Item removed from cart" };
      }
      item.quantity = quantity;
      this.localCartItems = cart;
      return { success: true, data: item };
    }
    return { success: false, message: "Endpoint unavailable in local mode" };
  },

  localDel(endpoint) {
    if (endpoint.startsWith("/cart/")) {
      const productId = endpoint.replace("/cart/", "");
      const cart = this.localCartItems;
      const index = cart.findIndex((i) => i.productId === productId);
      if (index === -1) {
        return { success: false, message: "Item not in cart" };
      }
      const removed = cart.splice(index, 1)[0];
      this.localCartItems = cart;
      return { success: true, message: `${removed.name} removed from cart` };
    }
    if (endpoint === "/cart") {
      this.localCartItems = [];
      return { success: true, message: "Cart cleared" };
    }
    return { success: false, message: "Endpoint unavailable in local mode" };
  },

  // Product endpoints
  getProducts: (category, search) => {
    if (API.localMode) {
      return Promise.resolve(API.localGetProducts(category, search));
    }
    const params = new URLSearchParams();
    if (category && category !== "All") params.set("category", category);
    if (search) params.set("search", search);
    const qs = params.toString();
    return API.get("/products" + (qs ? "?" + qs : ""));
  },
  getCategories: () => {
    if (API.localMode) {
      return Promise.resolve({ success: true, data: API.localCategories });
    }
    return API.get("/products/categories");
  },

  // Cart endpoints
  getCart: () => {
    if (API.localMode) {
      return Promise.resolve({ success: true, data: API.computeCart(API.localCartItems) });
    }
    return API.get("/cart");
  },
  addToCart: (productId, quantity = 1) => {
    if (API.localMode) {
      return Promise.resolve(API.localPost("/cart", { productId, quantity }));
    }
    return API.post("/cart", { productId, quantity });
  },
  updateCartItem: (productId, quantity) => {
    if (API.localMode) {
      return Promise.resolve(API.localPut(`/cart/${productId}`, { quantity }));
    }
    return API.put(`/cart/${productId}`, { quantity });
  },
  removeFromCart: (productId) => {
    if (API.localMode) {
      return Promise.resolve(API.localDel(`/cart/${productId}`));
    }
    return API.del(`/cart/${productId}`);
  },
  clearCart: () => {
    if (API.localMode) {
      return Promise.resolve(API.localDel("/cart"));
    }
    return API.del("/cart");
  },

  // Order endpoints
  placeOrder: (customer) => {
    if (API.localMode) {
      return Promise.resolve(API.localPost("/orders", { customer }));
    }
    return API.post("/orders", { customer });
  },
  getOrders: () => {
    if (API.localMode) {
      return Promise.resolve({ success: true, count: API.localOrders.length, data: API.localOrders });
    }
    return API.get("/orders");
  },
};
