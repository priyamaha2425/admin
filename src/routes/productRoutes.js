const router = require('express').Router();

const productController = require('../controllers/productController')
const upload = require('../../config/multer');
const productValidation = require('../validations/productValidation');

router.get('/', productController.index);
router.get('/create', productController.create);
router.post('/store', upload('products'),productValidation, productController.store);
router.get('/edit/:id', productController.edit);
router.post('/update/:id', upload('products'), productValidation,productController.update);
router.post('/delete/:id', productController.destroy);

module.exports = router;