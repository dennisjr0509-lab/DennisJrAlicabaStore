const mongoose = require("mongoose");

// Product schema
const productSchema = new mongoose.Schema({
    storeId: {
        type: String,
        required: true
    },
    storeName: {
        type: String,
        required: true
    },
    productId: {
        type: Number,
        required: true,
        unique: true
    },
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    }
});

// Export the Product model
module.exports = mongoose.model("Product", productSchema);