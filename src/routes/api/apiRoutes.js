const router = require('express').Router();
const categoriesApiController = require('../../controllers/api/categoriesApiController');


router.get('/categories', categoriesApiController.getAllCategories)






module.exports = router;


