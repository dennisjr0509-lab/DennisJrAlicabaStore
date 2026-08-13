const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// GET ALL PRODUCTS
router.get("/", async (req, res) => {
    try {
        const products = await Product.find();

        console.log("GET /api/products called");
        console.log("Products found:", products.length);

        res.status(200).json(products);
    } catch (error) {
        console.error("GET products error:", error);

        res.status(500).json({
            message: "Error retrieving products"
        });
    }
});

// GET ONE PRODUCT
router.get("/:productId", async (req, res) => {
    try {
        const product = await Product.findOne({
            productId: req.params.productId
        });

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving product"
        });
    }
});

// CREATE A PRODUCT
router.post("/", async (req, res) => {
    try {
        const newProduct = new Product({
            storeId: req.body.storeId,
            storeName: req.body.storeName,
            productId: req.body.productId,
            productName: req.body.productName,
            price: req.body.price
        });

        const savedProduct = await newProduct.save();

        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({
            message: "Error creating product",
            error: error.message
        });
    }
});

// UPDATE A PRODUCT
router.put("/:productId", async (req, res) => {
    try {
        const updatedProduct = await Product.findOneAndUpdate(
            { productId: req.params.productId },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(400).json({
            message: "Error updating product"
        });
    }
});

// DELETE A PRODUCT
router.delete("/:productId", async (req, res) => {
    try {
        const deletedProduct = await Product.findOneAndDelete({
            productId: req.params.productId
        });

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product: deletedProduct
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting product"
        });
    }
});

module.exports = router;