/**
 * FreshCart — Express Server
 * Agent 2: Backend API layer
 *
 * Serves the static frontend and provides REST APIs
 * for products, cart, and orders management.
 */

const express = require("express");
const cors = require("cors");
const path = require("path");
const products = require("./products");

const app = express();
const PORT = 3000;

// ──────────── Middleware ────────────
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// ──────────── In-Memory Data Stores ────────────
let cart = [];
let orders = [];
let orderCounter = 1000;

// ══════════════════════════════════════════════════
//  PRODUCT ROUTES
// ══════════════════════════════════════════════════

/**
 * GET /api/products
 * Returns all products, optionally filtered by category.
 * Query params: ?category=Fruits&search=banana
 */
app.get("/api/products", (req, res) => {
  let filtered = [...products];
  const { category, search } = req.query;

  if (category && category !== "All") {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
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

  res.json({
    success: true,
    count: filtered.length,
    data: filtered,
  });
});

/**
 * GET /api/products/categories
 * Returns all unique product categories.
 */
app.get("/api/products/categories", (req, res) => {
  const categories = [...new Set(products.map((p) => p.category))];
  res.json({ success: true, data: categories });
});

/**
 * GET /api/products/:id
 * Returns a single product by ID.
 */
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }
  res.json({ success: true, data: product });
});

// ══════════════════════════════════════════════════
//  CART ROUTES
// ══════════════════════════════════════════════════

/**
 * GET /api/cart
 * Returns the current cart with computed totals.
 */
app.get("/api/cart", (req, res) => {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 35 ? 0 : 4.99;
  const total = subtotal + deliveryFee;

  res.json({
    success: true,
    data: {
      items: cart,
      itemCount: cart.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: Math.round(subtotal * 100) / 100,
      deliveryFee: Math.round(deliveryFee * 100) / 100,
      total: Math.round(total * 100) / 100,
      freeDeliveryThreshold: 35,
    },
  });
});

/**
 * POST /api/cart
 * Adds a product to the cart or increments quantity if already present.
 * Body: { productId, quantity? }
 */
app.post("/api/cart", (req, res) => {
  const { productId, quantity = 1 } = req.body;

  if (!productId) {
    return res.status(400).json({ success: false, message: "productId is required" });
  }

  const product = products.find((p) => p.id === productId);
  if (!product) {
    return res.status(404).json({ success: false, message: "Product not found" });
  }

  if (!product.inStock) {
    return res.status(400).json({ success: false, message: "Product is out of stock" });
  }

  const existingItem = cart.find((item) => item.productId === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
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

  res.status(201).json({
    success: true,
    message: `${product.name} added to cart`,
    data: cart.find((item) => item.productId === productId),
  });
});

/**
 * PUT /api/cart/:productId
 * Updates the quantity of a cart item.
 * Body: { quantity }
 */
app.put("/api/cart/:productId", (req, res) => {
  const { quantity } = req.body;
  const item = cart.find((i) => i.productId === req.params.productId);

  if (!item) {
    return res.status(404).json({ success: false, message: "Item not in cart" });
  }

  if (quantity <= 0) {
    cart = cart.filter((i) => i.productId !== req.params.productId);
    return res.json({ success: true, message: "Item removed from cart" });
  }

  item.quantity = quantity;
  res.json({ success: true, data: item });
});

/**
 * DELETE /api/cart/:productId
 * Removes a specific item from the cart.
 */
app.delete("/api/cart/:productId", (req, res) => {
  const index = cart.findIndex((i) => i.productId === req.params.productId);
  if (index === -1) {
    return res.status(404).json({ success: false, message: "Item not in cart" });
  }

  const removed = cart.splice(index, 1)[0];
  res.json({ success: true, message: `${removed.name} removed from cart` });
});

/**
 * DELETE /api/cart
 * Clears the entire cart.
 */
app.delete("/api/cart", (req, res) => {
  cart = [];
  res.json({ success: true, message: "Cart cleared" });
});

// ══════════════════════════════════════════════════
//  ORDER ROUTES
// ══════════════════════════════════════════════════

/**
 * POST /api/orders
 * Places an order from the current cart contents.
 * Body: { customer: { name, email, address, phone } }
 */
app.post("/api/orders", (req, res) => {
  if (cart.length === 0) {
    return res.status(400).json({ success: false, message: "Cart is empty" });
  }

  const { customer } = req.body;
  if (!customer || !customer.name || !customer.address) {
    return res
      .status(400)
      .json({ success: false, message: "Customer name and address are required" });
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 35 ? 0 : 4.99;
  const total = subtotal + deliveryFee;

  orderCounter++;
  const order = {
    id: `ORD-${orderCounter}`,
    items: [...cart],
    subtotal: Math.round(subtotal * 100) / 100,
    deliveryFee: Math.round(deliveryFee * 100) / 100,
    total: Math.round(total * 100) / 100,
    status: "confirmed",
    customer,
    createdAt: new Date().toISOString(),
    estimatedDelivery: new Date(Date.now() + 45 * 60 * 1000).toISOString(),
  };

  orders.push(order);
  cart = []; // Clear cart after order

  res.status(201).json({
    success: true,
    message: "Order placed successfully!",
    data: order,
  });
});

/**
 * GET /api/orders
 * Returns all placed orders.
 */
app.get("/api/orders", (req, res) => {
  res.json({
    success: true,
    count: orders.length,
    data: orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
  });
});

/**
 * GET /api/orders/:id
 * Returns a single order by ID.
 */
app.get("/api/orders/:id", (req, res) => {
  const order = orders.find((o) => o.id === req.params.id);
  if (!order) {
    return res.status(404).json({ success: false, message: "Order not found" });
  }
  res.json({ success: true, data: order });
});

// ──────────── Catch-all: serve frontend ────────────
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// ──────────── Start Server ────────────
app.listen(PORT, () => {
  console.log(`\n  🛒 FreshCart server running at http://localhost:${PORT}\n`);
});
