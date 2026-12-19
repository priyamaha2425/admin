
const db = require('../../config/database');

// Get all categories
const getAllCategories = async () => {
    return await db('categories')
        .select(
            'categories.*',
            'parent.name as parent_name'
        )
        .leftJoin('categories as parent', 'categories.parent_id', 'parent.id')
        .orderBy('categories.id', 'desc');
};

// Get category by ID
const getCategoryById = async (id) => {
    return await db('categories')
        .where({ id })
        .first();
};

// Create category
const createCategory = async (categoryData) => {
    return await db('categories')
        .insert({
            name: categoryData.name,
            slug: categoryData.slug,
            description: categoryData.description,
            type: categoryData.type,
            parent_id: categoryData.parent_id || null,
            image: categoryData.image || null,
            status: categoryData.status
        });
};

// Update category
const updateCategory = async (id, categoryData) => {
    return await db('categories')
        .where({ id })
        .update({
            name: categoryData.name,
            slug: categoryData.slug,
            description: categoryData.description,
            type: categoryData.type,
            parent_id: categoryData.parent_id || null,
            status: categoryData.status,
            image: categoryData.image || null,
            updated_at: db.fn.now()
        });
};

// Delete category
const deleteCategory = async (id) => {
    return await db('categories')
        .where({ id })
        .del();
};

// Get category by slug
const getCategoryBySlug = async (slug, currentId = null) => {
    const query = db('categories').where({ slug });

    if (currentId) {
        query.whereNot('id', currentId);
    }

    return await query.first();
};

// Get parent categories (for dropdown)
const getParentCategories = async (currentId = null) => {
    const query = db('categories')
        .select('id', 'name')
        .whereNull('parent_id')
        .orderBy('name', 'asc');

    if (currentId) {
        query.whereNot('id', currentId);
    }

    return await query;
};

module.exports = {
    getAllCategories,
    getCategoryById,
    createCategory,
    updateCategory,
    deleteCategory,
    getCategoryBySlug,
    getParentCategories
};
