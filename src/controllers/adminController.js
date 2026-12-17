const Product = require('../models/Product');




const dashboard = async (req, res) => {
    try {
        const totalProducts = await Product.getProductCount();

        res.render('admin/index', {
            title: 'Dashboard',
            totalProducts
        });

     
    } catch (error) {
        console.log(error);
        res.status(500).send('Something went wrong');
    }
};

module.exports = {
    dashboard
};