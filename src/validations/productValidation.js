const { body, validationResult } = require('express-validator');

const productValidation = [

    // Product Name
    body('name')
        .trim()
        .notEmpty().withMessage('Product name is required')
        .isLength({ max: 255 }).withMessage('Product name cannot exceed 255 characters'),

    // Price
    body('price')
        .notEmpty().withMessage('Price is required')
        .isFloat({ min: 0 }).withMessage('Price must be a valid positive number'),

    // Sale Price
    body('sale_price')
        .optional({ values: 'falsy' })
        .isFloat({ min: 0 }).withMessage('Sale price must be a valid number')
        .custom((value, { req }) => {
            if (Number(value) > Number(req.body.price)) {
                throw new Error('Sale price cannot be greater than regular price');
            }
            return true;
        }),


    // Status
    body('status')
        .notEmpty().withMessage('Please select status')
        .isIn(['active', 'inactive']).withMessage('Invalid status'),

    // Validation Error Handler
    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(422).json({
                success: false,
                errors: errors.mapped()
            });
        }

        next();
    }

];

module.exports = productValidation;