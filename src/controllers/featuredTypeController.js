const FeaturedTypes = require('../models/FeaturedTypes');
const generateUniqueSlug = require('../helpers/helper');

// Featured Types List
const index = async (req, res) => {
    try {
        const featuredTypes = await FeaturedTypes.getAllFeaturedTypes();

        res.render('featuredTypes/index', {
            title: 'Featured Types',
            featuredTypes
        });

    } catch (error) {
        console.error('Featured Types List Error:', error);
        res.status(500).send('Something went wrong');
    }
};

// Show Create Page
const create = async (req, res) => {
    res.render('featuredTypes/form', {
        title: 'Add Featured Type'
    });
};

// Store Featured Type
const store = async (req, res) => {
    try {
        const { name, description, status } = req.body;

        const slug = await generateUniqueSlug(name,null, 'featuredTypes');
    
        await FeaturedTypes.createFeaturedType({
            name,
            slug,
            description,
            status: status || 'active'
        });

        res.redirect('/admin/featured/types');

    } catch (error) {
        res.status(500).json(error);
    }
};

// Show Edit Page
const edit = async (req, res) => {
    try {
        const featuredType = await FeaturedTypes.getFeaturedTypeById(req.params.id);

        if (!featuredType) {
            return res.status(404).send('Featured Type not found');
        }

        res.render('featuredTypes/form', {
            title: 'Edit Featured Type',
            featuredType
        });

    } catch (error) {
        console.error('Featured Type Edit Error:', error);
        res.status(500).send('Something went wrong');
    }
};

// Update Featured Type
const update = async (req, res) => {
    try {
        const { name, description, status } = req.body;

        const slug = await generateUniqueSlug(name, null,  'featuredTypes');

        await FeaturedTypes.updateFeaturedType(req.params.id, {
            name,
            slug,
            description,
            status: status || 'active'
        });

        res.redirect('/admin/featured/types');

    } catch (error) {
        console.error('Featured Type Update Error:', error);
        res.status(500).send('Unable to update featured type');
    }
};

// Delete Featured Type
const destroy = async (req, res) => {
    try {
        await FeaturedTypes.deleteFeaturedType(req.params.id);

        res.redirect('/admin/featured/types');

    } catch (error) {
        console.error('Featured Type Delete Error:', error);
        res.status(500).send('Unable to delete featured type');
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