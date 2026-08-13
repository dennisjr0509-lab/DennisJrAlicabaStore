const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");

describe("GET /api/products", () => {
    test("getAll to show all product - 200", async () => {
        const response = await request(app)
            .get("/api/products");

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThanOrEqual(5);
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });
});