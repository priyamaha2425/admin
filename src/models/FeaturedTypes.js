
const db = require('../../config/database');

// Get all featured types
const getAllFeaturedTypes = async () => {
    return await db('featured_types')
        .orderBy('id', 'desc');
};

// Get featured type by ID
const getFeaturedTypeById = async (id) => {
    return await db('featured_types')
        .where({ id })
        .first();
};

// Create featured type
const createFeaturedType = async (featuredTypeData) => {
    return await db('featured_types')
        .insert({
            name: featuredTypeData.name,
            slug: featuredTypeData.slug,
            description: featuredTypeData.description,
            status: featuredTypeData.status
        });
};

// Update featured type
const updateFeaturedType = async (id, featuredTypeData) => {
    return await db('featured_types')
        .where({ id })
        .update({
            name: featuredTypeData.name,
            slug: featuredTypeData.slug,
            description: featuredTypeData.description,
            status: featuredTypeData.status,
            updated_at: db.fn.now()
        });
};

// Delete featured type
const deleteFeaturedType = async (id) => {
    return await db('featured_types')
        .where({ id })
        .del();
};

// Get featured type by slug
const getFeaturedTypeBySlug = async (slug, currentId = null) => {
    const query = db('featured_types').where({ slug });

    if (currentId) {
        query.whereNot('id', currentId);
    }

    return await query.first();
};

module.exports = {
    getAllFeaturedTypes,
    getFeaturedTypeById,
    createFeaturedType,
    updateFeaturedType,
    deleteFeaturedType,
    getFeaturedTypeBySlug
};
