
const products = require("../products");

// Get all products or filter by category
const getAllProducts = (req, res) => {

    const category = req.query.category;

    if (category) {
        const filteredProducts = products.filter(
            product => product.category.toLowerCase() === category.toLowerCase()
        );

        return res.status(200).json(filteredProducts);
    }

    res.status(200).json(products);
};


// Get product by ID
const getProductById = (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(
        product => product.id === id
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json(product);
};


// Export functions
module.exports = {
    getAllProducts,
    getProductById
};
