require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");
const productRoutes = require("./routes/products");

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Product API routes
app.use("/api/products", productRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Dennis Filipino Food Store API is running!");
});

module.exports = app;