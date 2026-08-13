const API_URL = "/api/products";

let editingProductId = null;

const imageMap = {
    1: "images/humba.png",
    2: "images/pancit.png",
    3: "images/lumpia.png",
    4: "images/sisig.png",
    5: "images/lechon.png"
};

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const products = await response.json();
        const productContainer = document.getElementById("productContainer");

        productContainer.innerHTML = "";

        products.forEach((product) => {
            const card = document.createElement("div");
            card.className = "product-card";

            const imagePath = imageMap[product.productId];

            card.innerHTML = `
                ${imagePath ? `
                    <img
                        src="${imagePath}"
                        alt="${product.productName}"
                        class="product-image"
                    >
                ` : ""}

                <h3>${product.productName}</h3>
                <p>${product.storeName}</p>
                <p class="price">$${Number(product.price).toFixed(2)}</p>

                <div class="product-buttons">
                    <button
                        class="edit-btn"
                        onclick="editProduct(${product.productId})">
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteProduct(${product.productId})">
                        Delete
                    </button>
                </div>
            `;

            productContainer.appendChild(card);
        });

    } catch (error) {
        console.error("Error loading products:", error);
    }
}

async function editProduct(productId) {
    try {
        const response = await fetch(`${API_URL}/${productId}`);

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();

        document.getElementById("productId").value =
            product.productId;

        document.getElementById("productName").value =
            product.productName;

        document.getElementById("price").value =
            product.price;

        document.getElementById("productId").disabled = true;

        editingProductId = productId;

        const submitButton =
            document.querySelector("#productForm button");

        submitButton.textContent = "Update Product";

        document
            .getElementById("productForm")
            .scrollIntoView({
                behavior: "smooth"
            });

    } catch (error) {
        alert("Unable to load product.");
    }
}

async function saveProduct(event) {
    event.preventDefault();

    const productIdInput =
        document.getElementById("productId");

    const productNameInput =
        document.getElementById("productName");

    const priceInput =
        document.getElementById("price");

    const productId = productIdInput.value;
    const productName = productNameInput.value.trim();
    const price = priceInput.value;

    if (!productName || !price) {
        alert("Please complete all fields.");
        return;
    }

    try {
        if (editingProductId !== null) {

            const response = await fetch(
                `${API_URL}/${editingProductId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        productName: productName,
                        price: Number(price)
                    })
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to update product"
                );
            }

            alert("Product updated successfully!");

        } else {

            if (!productId) {
                alert("Please enter a Product ID.");
                return;
            }

            const newProduct = {
                storeId: "DENNIS001",
                storeName: "Dennis Filipino Food Store",
                productId: Number(productId),
                productName: productName,
                price: Number(price)
            };

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newProduct)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message || "Unable to add product"
                );
            }

            alert("Product added successfully!");
        }

        resetForm();
        await loadProducts();

    } catch (error) {
        alert(error.message);
    }
}

async function deleteProduct(productId) {
    const confirmed = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/${productId}`,
            {
                method: "DELETE"
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Unable to delete product"
            );
        }

        alert("Product deleted successfully!");

        if (editingProductId === productId) {
            resetForm();
        }

        await loadProducts();

    } catch (error) {
        alert(error.message);
    }
}

function resetForm() {
    const productForm =
        document.getElementById("productForm");

    const productIdInput =
        document.getElementById("productId");

    const submitButton =
        document.querySelector("#productForm button");

    productForm.reset();

    productIdInput.disabled = false;

    editingProductId = null;

    submitButton.textContent = "Add Product";
}

document.addEventListener("DOMContentLoaded", function () {
    loadProducts();

    const productForm =
        document.getElementById("productForm");

    productForm.addEventListener(
        "submit",
        saveProduct
    );
});