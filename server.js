const express = require("express");
const app = express();
const PORT = 3000;

// Product data (in-memory)
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones", category: "Accessories", price: 2500, inStock: false },
  { id: 4, name: "Office Chair", category: "Furniture", price: 7500, inStock: true },
  { id: 5, name: "Wrist Watch", category: "Accessories", price: 3500, inStock: false }
];

// Serve static files
app.use(express.static("public"));

// GET /products - return all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET /products/categories - return unique categories
app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// GET /products/instock - return only in-stock products
app.get("/products/instock", (req, res) => {
  const inStockProducts = products.filter(p => p.inStock);
  res.json(inStockProducts);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
