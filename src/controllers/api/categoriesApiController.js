
const Category = require('../../models/Category');

// Get all categories
const getAllCategories = async (req, res) => {
    try {

        const categories = await Category.getAllCategories();

        if (!categories) {
            return res.status(404).json({
                status: false,
                message: 'Categories not found',
                data: []
            });
        }

        // Convert image filename into complete URL
        const formattedCategories = categories.map(category => ({
            ...category,
            image: category.image
                ? `${req.protocol}://${req.get('host')}/uploads/categories/${category.image}`
                : null
        }));

        return res.status(200).json({
            status: true,
            message: 'Categories fetched successfully',
            data: formattedCategories
        });

    } catch (error) {

        console.error('Get All Categories API Error:', error);

        return res.status(500).json({
            status: false,
            message: 'Internal server error. Unable to fetch categories.',
            error: process.env.NODE_ENV === 'development'
                ? error.message
                : undefined
        });
    }
};

module.exports = {
    getAllCategories
};
