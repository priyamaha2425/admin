
const Product = require('../models/Product');
const Category = require('../models/Category');
const generateUniqueSlug  = require('../helpers/helper');
const fs = require('fs');
const path = require('path');
// Product List
const index = async (req, res) => {
    try {
        const products = await Product.getAllProducts();

        res.render('products/index', {
            title: 'Products',
            products
        });
    } catch (error) {
        console.error('Product List Error:', error);
        res.status(500).send('Something went wrong');
    }
};

// Show Create Product Page
const create = async(req, res) => {

    const categories = await Category.getAllCategories();


    res.render('products/form', {
        title: 'Add Product',
        categories
    });
};

// Store Product
const store = async (req, res) => {
    try {
       
        const { name, description, price, stock, status , category_id} = req.body;

        const slug = await generateUniqueSlug(name);
        const check = await Product.getProductBySlug(slug);
      
        if (check) {
            return res.status(409).json({
                success: false,
                message: 'Product slug already exists'
            });
        }
        const image = req.file ? req.file.filename : null;

        await Product.createProduct({
            name,
            slug,
            description,
            price,
            stock,
            image,
            category_id,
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
        const product = await Product.getProductById(req.params.id);
        const categories = await Category.getAllCategories();

        if (!product) {
            return res.status(404).send('Product not found');
        }

        res.render('products/form', {
            title: 'Edit Product',
            product,
            categories
        });

    } catch (error) {
        console.error('Product Edit Error:', error);
        res.status(500).send('Something went wrong');
    }
};

// Update Product


const update = async (req, res) => {
    try {
        const { name, description, price, stock, status, category_id } = req.body;
        const productId = req.params.id;

        const existingProduct = await Product.getProductById(productId);

        if (!existingProduct) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        const oldImage = existingProduct.image;

        const image = req.file
            ? req.file.filename
            : oldImage;

        const slug = await generateUniqueSlug(name, productId);

        await Product.updateProduct(productId, {
            name,
            slug,
            description,
            price,
            stock,
            image,
            status,
            category_id
        });

        // Delete old image only when a new image is uploaded
        if (req.file && oldImage) {
            const oldImagePath = path.join(
                __dirname,
                '../public/uploads/products',
                oldImage
            );

            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        }

        return res.redirect('/admin/products');

    } catch (error) {
        console.error('Product Update Error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to update product'
        });
    }
};



// Delete Product
const destroy = async (req, res) => {
    try {
        await Product.deleteProduct(req.params.id);

        res.redirect('/admin/products');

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
