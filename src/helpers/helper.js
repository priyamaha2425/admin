const slugify = require('slugify');
const Product = require('../models/Product')
const FeaturedTypes = require('../models/FeaturedTypes')
const Category = require('../models/Category')

const generateUniqueSlug = async (name, currentId = null, table=null) => {
    const baseSlug = slugify(name, {
        lower: true,
        strict: true,
        trim: true
    });

    let slug = baseSlug;
    let counter = 1;
    if(table =='product'){
        while (await Product.getProductBySlug(slug, currentId)) {
            slug = `${baseSlug}-${counter}`;
            counter++;
        }
    }else if (table == 'featuredTypes'){
          while (await FeaturedTypes.getFeaturedTypeBySlug(slug, currentId)) {
            slug = `${baseSlug}-${counter}`;
            counter++;
        }
    }else if (table == 'category'){
          while (await Category.getCategoryBySlug(slug, currentId)) {
            slug = `${baseSlug}-${counter}`;
            counter++;
        }
    }

    return slug;
};


module.exports = generateUniqueSlug;