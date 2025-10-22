const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const dataFile = path.join(__dirname, "../data/products.json");

function readProducts() {
  const data = fs.readFileSync(dataFile, "utf8");
  return JSON.parse(data);
}

function writeProducts(products) {
  fs.writeFileSync(dataFile, JSON.stringify(products, null, 2));
}

router.post("/", (req, res) => {
  try {
    const newProduct = req.body;
    if (!newProduct.name || !newProduct.price) return res.status(400).json({ message: "Name and price are required." });
    const products = readProducts();
    newProduct.id = products.length ? products[products.length - 1].id + 1 : 1;
    products.push(newProduct);
    writeProducts(products);
    res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch {
    res.status(500).json({ message: "Error creating product." });
  }
});

router.get("/", (req, res) => {
  try {
    const products = readProducts();
    res.json(products);
  } catch {
    res.status(500).json({ message: "Error reading products." });
  }
});

router.get("/:id", (req, res) => {
  try {
    const products = readProducts();
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.json(product);
  } catch {
    res.status(500).json({ message: "Error fetching product." });
  }
});

router.put("/:id", (req, res) => {
  try {
    const { name, price } = req.body;
    const products = readProducts();
    const productIndex = products.findIndex(p => p.id === parseInt(req.params.id));
    if (productIndex === -1) return res.status(404).json({ message: "Product not found." });
    if (name) products[productIndex].name = name;
    if (price) products[productIndex].price = price;
    writeProducts(products);
    res.json({ message: "Product updated successfully", product: products[productIndex] });
  } catch {
    res.status(500).json({ message: "Error updating product." });
  }
});

router.delete("/:id", (req, res) => {
  try {
    const products = readProducts();
    const filteredProducts = products.filter(p => p.id !== parseInt(req.params.id));
    if (filteredProducts.length === products.length) return res.status(404).json({ message: "Product not found." });
    writeProducts(filteredProducts);
    res.json({ message: "Product deleted successfully" });
  } catch {
    res.status(500).json({ message: "Error deleting product." });
  }
});

module.exports = router;
