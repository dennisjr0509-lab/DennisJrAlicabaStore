require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
    {
        storeId: "DENNIS001",
        storeName: "Dennis Filipino Food Store",
        productId: 1,
        productName: "Humba",
        price: 12.99
    },
    {
        storeId: "DENNIS001",
        storeName: "Dennis Filipino Food Store",
        productId: 2,
        productName: "Pancit",
        price: 10.50
    },
    {
        storeId: "DENNIS001",
        storeName: "Dennis Filipino Food Store",
        productId: 3,
        productName: "Lumpia Shanghai",
        price: 7.99
    },
    {
        storeId: "DENNIS001",
        storeName: "Dennis Filipino Food Store",
        productId: 4,
        productName: "Pork Sisig",
        price: 13.75
    },
    {
        storeId: "DENNIS001",
        storeName: "Dennis Filipino Food Store",
        productId: 5,
        productName: "Lechon",
        price: 15.99
    }
];

async function seedDatabase() {
    try {
        await connectDB();

        // Remove old products first
        await Product.deleteMany({});

        // Add the five products
        await Product.insertMany(products);

        console.log("5 products added successfully!");

        await mongoose.connection.close();
    } catch (error) {
        console.error("Error adding products:", error.message);
        await mongoose.connection.close();
    }
}

seedDatabase();