const router = require('express').Router();

const categoryController = require('../controllers/categoryController');
const upload = require("../../config/multer");


router.get('/', categoryController.index);
router.get('/create', categoryController.create);
router.post('/store', upload('categories'), categoryController.store);
// router.post('/store',  categoryController.store);
router.get('/edit/:id', categoryController.edit);
router.post('/update/:id', upload('categories'), categoryController.update);
router.post('/delete/:id', categoryController.destroy);

module.exports = router;