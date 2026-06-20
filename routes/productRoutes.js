const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// ➕ Add product
router.post("/add", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.send("Product added successfully");
  } catch (err) {
    res.send(err.message);
  }
});

// 📦 Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.send(err.message);
  }
});

// ❌ Delete product
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.send("Product deleted");
  } catch (err) {
    res.send(err.message);
  }
});

module.exports = router;