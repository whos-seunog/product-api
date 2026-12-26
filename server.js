
const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 3000;

// Middleware: allows our server to read JSON request bodies
app.use(express.json());

// In-memory product storage
let products = [];

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Welcome to the Product API!");
});

// 1. CREATE A PRODUCT
app.post("/products", (req, res) => {
    const { name, price, description } = req.body;

    // Validate product information
    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Product name is required."
        });
    }

    if (price === undefined || price === null ||
        price === "" || !Number.isFinite(Number(price)) ||
        Number(price) < 0) {
        return res.status(400).json({
            message: "Please provide a valid product price."
        });
    }

    // Create a new product
    const newProduct = {
        id: randomUUID(),
        name: name.trim(),
        price: Number(price),
        description: description || ""
    };

    // Save product in our array
    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully!",
        product: newProduct
    });
});


// 2. GET ALL PRODUCTS
app.get("/products", (req, res) => {
    res.status(200).json({
        message: "Products retrieved successfully!",
        total: products.length,
        products: products
    });
});


// 3. GET A SINGLE PRODUCT BY ID
app.get("/products/:id", (req, res) => {
    const { id } = req.params;

    const product = products.find((item) => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found."
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully!",
        product: product
    });
});


// 4. UPDATE A PRODUCT
app.put("/products/:id", (req, res) => {
    const { id } = req.params;
    const { name, price, description } = req.body;

    const product = products.find((item) => item.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found."
        });
    }

    // Validate updated information
    if (!name || typeof name !== "string" || !name.trim()) {
        return res.status(400).json({
            message: "Product name is required."
        });
    }

    if (price === undefined || price === null ||
        price === "" || !Number.isFinite(Number(price)) ||
        Number(price) < 0) {
        return res.status(400).json({
            message: "Please provide a valid product price."
        });
    }

    // Update the product
    product.name = name.trim();
    product.price = Number(price);
    product.description = description || "";

    res.status(200).json({
        message: "Product updated successfully!",
        product: product
    });
});


// 5. DELETE A PRODUCT
app.delete("/products/:id", (req, res) => {
    const { id } = req.params;

    const productIndex = products.findIndex(
        (item) => item.id === id
    );

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found."
        });
    }

    // Remove the product from the array
    const deletedProduct = products.splice(productIndex, 1);

    res.status(200).json({
        message: "Product deleted successfully!",
        product: deletedProduct[0]
    });
});


// START THE SERVER
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
