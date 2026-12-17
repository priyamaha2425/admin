const slugify = require('slugify');
const Product = require('../models/Product')

const generateUniqueSlug = async (name, currentId = null) => {
    const baseSlug = slugify(name, {
        lower: true,
        strict: true,
        trim: true
    });

    let slug = baseSlug;
    let counter = 1;

    while (await Product.getProductBySlug(slug, currentId)) {
        slug = `${baseSlug}-${counter}`;
        counter++;
    }

    return slug;
};


module.exports = generateUniqueSlug;