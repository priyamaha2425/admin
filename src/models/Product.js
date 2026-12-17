const db = require('../../config/database');

// Get all products
const getAllProducts = async () => {
    return await db('products')
        .orderBy('id', 'desc');
};

// Get product by ID
const getProductById = async (id) => {
    return await db('products')
        .where({ id })
        .first();
};

// Create product
const createProduct = async (productData) => {
    return await db('products')
        .insert({
            name: productData.name,
            description: productData.description,
            price: productData.price,
            stock: productData.stock,
            slug: productData.slug,
            image: productData.image,
            status: productData.status,
            category_id: productData.category_id
        });
};

// Update product
const updateProduct = async (id, productData) => {
    return await db('products')
        .where({ id })
        .update({
            name: productData.name,
            description: productData.description,
            price: productData.price,
            stock: productData.stock,
            slug: productData.slug,
            image: productData.image,
            status: productData.status,
            category_id: productData.category_id,
            updated_at: db.fn.now()
        });
};

// Delete product
const deleteProduct = async (id) => {
    return await db('products')
        .where({ id })
        .del();
};
const getProductBySlug = async (slug, currentId = null) => {

    const query = db('products').where({ slug });

    if (currentId) {
        query.whereNot('id', currentId);
    }

    return query.first();
};
const getProductCount = async () => {
    const result = await db('products')
        .count('id as total')
        .first();

    return Number(result.total);
};
module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    getProductBySlug,
    getProductCount
};