
const express = require("express");
const app = express();

// Import middleware
const { logger } = require("./middlewares/productMiddleware");

// Import routes
const productRoutes = require("./routes/productRoutes");

// Middleware
app.use(express.json());
app.use(logger);

// Routes
app.use("/products", productRoutes);

// Start Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
