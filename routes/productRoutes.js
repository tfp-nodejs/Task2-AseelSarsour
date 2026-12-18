
const express = require("express");

const router = express.Router();

// Import Controller functions
const {
    getAllProducts,
    getProductById
} = require("../controllers/productController");

// Import Middleware
const { validateId } = require("../middlewares/productMiddleware");

// Routes
router.get("/", getAllProducts);

router.get("/:id", validateId, getProductById);

module.exports = router;
