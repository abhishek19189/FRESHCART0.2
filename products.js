/**
 * FreshCart — Product Catalog Seed Data
 * Agent 2: Backend data layer
 *
 * Contains all grocery products organized by category with
 * pricing, descriptions, and stock information.
 */

const products = [
  // ──────────── Fruits ────────────
  {
    id: "fruit-001",
    name: "Organic Bananas",
    category: "Fruits",
    price: 1.29,
    unit: "bunch",
    description: "Sweet, perfectly ripened organic bananas. Rich in potassium and natural energy.",
    image: "🍌",
    inStock: true,
    rating: 4.8
  },
  {
    id: "fruit-002",
    name: "Fresh Strawberries",
    category: "Fruits",
    price: 4.99,
    unit: "lb",
    description: "Hand-picked, juicy strawberries bursting with sweet flavor. Perfect for smoothies and desserts.",
    image: "🍓",
    inStock: true,
    rating: 4.9
  },
  {
    id: "fruit-003",
    name: "Fuji Apples",
    category: "Fruits",
    price: 2.49,
    unit: "lb",
    description: "Crisp, sweet Fuji apples with a perfect balance of flavor. Great for snacking.",
    image: "🍎",
    inStock: true,
    rating: 4.7
  },
  {
    id: "fruit-004",
    name: "Navel Oranges",
    category: "Fruits",
    price: 3.99,
    unit: "bag",
    description: "Seedless navel oranges packed with vitamin C. Juicy and refreshing.",
    image: "🍊",
    inStock: true,
    rating: 4.6
  },
  {
    id: "fruit-005",
    name: "Ripe Avocados",
    category: "Fruits",
    price: 1.99,
    unit: "each",
    description: "Perfectly ripe Hass avocados, creamy and ready to eat. Rich in healthy fats.",
    image: "🥑",
    inStock: true,
    rating: 4.8
  },
  {
    id: "fruit-006",
    name: "Blueberries",
    category: "Fruits",
    price: 5.49,
    unit: "pint",
    description: "Plump, antioxidant-rich blueberries. Perfect for baking, smoothies, or snacking.",
    image: "🫐",
    inStock: true,
    rating: 4.9
  },

  // ──────────── Vegetables ────────────
  {
    id: "veg-001",
    name: "Baby Spinach",
    category: "Vegetables",
    price: 3.49,
    unit: "bag",
    description: "Tender baby spinach leaves, pre-washed and ready to eat. Loaded with iron and vitamins.",
    image: "🥬",
    inStock: true,
    rating: 4.7
  },
  {
    id: "veg-002",
    name: "Roma Tomatoes",
    category: "Vegetables",
    price: 2.99,
    unit: "lb",
    description: "Firm, flavorful Roma tomatoes perfect for sauces, salads, and cooking.",
    image: "🍅",
    inStock: true,
    rating: 4.5
  },
  {
    id: "veg-003",
    name: "Bell Peppers Mix",
    category: "Vegetables",
    price: 4.49,
    unit: "3 pack",
    description: "Vibrant red, yellow, and green bell peppers. Crunchy, sweet, and versatile.",
    image: "🫑",
    inStock: true,
    rating: 4.6
  },
  {
    id: "veg-004",
    name: "Fresh Broccoli",
    category: "Vegetables",
    price: 2.29,
    unit: "bunch",
    description: "Crisp broccoli crowns full of fiber and nutrients. Delicious steamed or roasted.",
    image: "🥦",
    inStock: true,
    rating: 4.4
  },
  {
    id: "veg-005",
    name: "Sweet Carrots",
    category: "Vegetables",
    price: 1.79,
    unit: "lb",
    description: "Farm-fresh sweet carrots, perfect for cooking, juicing, or snacking raw.",
    image: "🥕",
    inStock: true,
    rating: 4.5
  },
  {
    id: "veg-006",
    name: "Russet Potatoes",
    category: "Vegetables",
    price: 3.99,
    unit: "5 lb bag",
    description: "Premium russet potatoes ideal for baking, mashing, or frying. Fluffy texture.",
    image: "🥔",
    inStock: true,
    rating: 4.3
  },

  // ──────────── Dairy ────────────
  {
    id: "dairy-001",
    name: "Whole Milk",
    category: "Dairy",
    price: 4.29,
    unit: "gallon",
    description: "Farm-fresh whole milk, pasteurized and homogenized. Rich, creamy taste.",
    image: "🥛",
    inStock: true,
    rating: 4.7
  },
  {
    id: "dairy-002",
    name: "Greek Yogurt",
    category: "Dairy",
    price: 5.99,
    unit: "32 oz",
    description: "Thick, creamy Greek yogurt with live active cultures. High in protein.",
    image: "🫙",
    inStock: true,
    rating: 4.8
  },
  {
    id: "dairy-003",
    name: "Cheddar Cheese",
    category: "Dairy",
    price: 6.49,
    unit: "block",
    description: "Sharp aged cheddar cheese with rich, complex flavor. Perfect for cooking or snacking.",
    image: "🧀",
    inStock: true,
    rating: 4.6
  },
  {
    id: "dairy-004",
    name: "Farm Fresh Eggs",
    category: "Dairy",
    price: 4.99,
    unit: "dozen",
    description: "Free-range farm eggs with golden yolks. Perfect for breakfast or baking.",
    image: "🥚",
    inStock: true,
    rating: 4.9
  },
  {
    id: "dairy-005",
    name: "Butter",
    category: "Dairy",
    price: 5.49,
    unit: "lb",
    description: "European-style unsalted butter, churned from fresh cream. Rich and flavorful.",
    image: "🧈",
    inStock: true,
    rating: 4.7
  },

  // ──────────── Bakery ────────────
  {
    id: "bakery-001",
    name: "Sourdough Loaf",
    category: "Bakery",
    price: 5.99,
    unit: "loaf",
    description: "Artisan sourdough bread with a crispy crust and tangy, chewy interior.",
    image: "🍞",
    inStock: true,
    rating: 4.9
  },
  {
    id: "bakery-002",
    name: "Croissants",
    category: "Bakery",
    price: 6.49,
    unit: "4 pack",
    description: "Flaky, buttery French croissants baked fresh daily. Golden and delicious.",
    image: "🥐",
    inStock: true,
    rating: 4.8
  },
  {
    id: "bakery-003",
    name: "Bagels",
    category: "Bakery",
    price: 4.99,
    unit: "6 pack",
    description: "New York style bagels, boiled and baked to perfection. Chewy and satisfying.",
    image: "🥯",
    inStock: true,
    rating: 4.5
  },

  // ──────────── Meat & Seafood ────────────
  {
    id: "meat-001",
    name: "Chicken Breast",
    category: "Meat & Seafood",
    price: 8.99,
    unit: "lb",
    description: "Boneless, skinless chicken breasts. Lean protein, perfect for grilling or baking.",
    image: "🍗",
    inStock: true,
    rating: 4.6
  },
  {
    id: "meat-002",
    name: "Atlantic Salmon",
    category: "Meat & Seafood",
    price: 12.99,
    unit: "lb",
    description: "Fresh Atlantic salmon fillets rich in omega-3. Perfect for grilling or baking.",
    image: "🐟",
    inStock: true,
    rating: 4.8
  },
  {
    id: "meat-003",
    name: "Ground Beef",
    category: "Meat & Seafood",
    price: 7.49,
    unit: "lb",
    description: "Premium 85/15 ground beef, perfect for burgers, tacos, and pasta sauces.",
    image: "🥩",
    inStock: true,
    rating: 4.5
  },

  // ──────────── Beverages ────────────
  {
    id: "bev-001",
    name: "Orange Juice",
    category: "Beverages",
    price: 5.49,
    unit: "64 oz",
    description: "Fresh-squeezed, not from concentrate orange juice. 100% pure and natural.",
    image: "🧃",
    inStock: true,
    rating: 4.7
  },
  {
    id: "bev-002",
    name: "Sparkling Water",
    category: "Beverages",
    price: 4.99,
    unit: "12 pack",
    description: "Naturally carbonated mineral water with a clean, refreshing taste. Zero calories.",
    image: "💧",
    inStock: true,
    rating: 4.4
  },
  {
    id: "bev-003",
    name: "Green Tea",
    category: "Beverages",
    price: 6.99,
    unit: "box of 20",
    description: "Premium Japanese green tea bags. Antioxidant-rich with a delicate, smooth flavor.",
    image: "🍵",
    inStock: true,
    rating: 4.8
  }
];

if (typeof module !== "undefined" && typeof module.exports !== "undefined") {
  module.exports = products;
} else {
  window.PRODUCTS_DATA = products;
}
