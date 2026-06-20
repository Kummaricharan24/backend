const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.json());

// Routes
const productRoutes = require("./routes/productRoutes");
app.use("/products", productRoutes);

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("E-commerce Backend Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});