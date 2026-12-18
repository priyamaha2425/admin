
const Category = require('../models/Category');
const generateUniqueSlug  = require('../helpers/helper');

// Product List
const index = async (req, res) => {
    try {
        const category = await Category.getAllCategories();

        res.render('category/index', {
            title: 'Category',
            categories:category,
           
        });
    } catch (error) {
        console.error('Category List Error:', error);
        res.status(500).send('Something went wrong');
    }
};

// Show Create Product Page
const create = async(req, res) => {
    const parentCategories  = await Category.getParentCategories();

    res.render('category/form', {
        title: 'Add Category',
        parentCategories:parentCategories 
    });
};

// Store Product
const store = async (req, res) => {
    try {
      
        const { name, description, type, parent_id, status } = req.body;

        const slug = await generateUniqueSlug(name);

        await Category.createCategory({
            name,
            slug,
            description,
            type,
            parent_id,
            status: status || 'active'
        });

        res.redirect('/admin/products');

    } catch (error) {
        console.error('Product Store Error:', error);
        res.status(500).send('Unable to create product');
    }
};

// Show Edit Product Page
const edit = async (req, res) => {
    try {
        const category = await Category.getCategoryById(req.params.id);
        const parentCategories  = await Category.getParentCategories();
        if (!category) {
            return res.status(404).send('Category not found');
        }

        res.render('category/form', {
            title: 'Edit Category',
            category,
            parentCategories
        });

    } catch (error) {
        console.error('Category Edit Error:', error);
        res.status(500).send('Something went wrong');
    }
};

// Update Product
const update = async (req, res) => {
    try {
        const { name, description, type, parent_id, status } = req.body;

        const slug = await generateUniqueSlug(name);

        await Category.updateCategory(req.params.id, {
            name,
            slug,
            description,
            type,
            parent_id,
            status: status || 'active'
        });

        res.redirect('/admin/categories');

    } catch (error) {
        console.error('Category Update Error:', error);
        res.status(500).send('Unable to update category');
    }
};

// Delete Product
const destroy = async (req, res) => {
    try {
        await Category.deleteCategory(req.params.id);

        res.redirect('/admin/categories');

    } catch (error) {
        console.error('Product Delete Error:', error);
        res.status(500).send('Unable to delete product');
    }
};

module.exports = {
    index,
    create,
    store,
    edit,
    update,
    destroy
};
