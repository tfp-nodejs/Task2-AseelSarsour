
// Logger Middleware
const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

// Validation Middleware
const validateId = (req, res, next) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({
            message: "ID must be a positive integer"
        });
    }

    next();
};

// Export Middleware
module.exports = {
    logger,
    validateId
};
