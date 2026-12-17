const router = require('express').Router();

const productController = require('../controllers/productController')
const upload = require('../../config/multer');


router.get('/', productController.index);
router.get('/create', productController.create);
router.post('/store', upload, productController.store);
router.get('/edit/:id', productController.edit);
router.post('/update/:id', upload, productController.update);
router.post('/delete/:id', productController.destroy);

module.exports = router;