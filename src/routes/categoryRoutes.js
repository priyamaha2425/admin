const router = require('express').Router();

const categoryController = require('../controllers/categoryController');


router.get('/', categoryController.index);
router.get('/create', categoryController.create);
router.post('/store', (req, res, next) => {
    console.log('Content-Type:', req.headers['content-type']);
    console.log('Body:', req.body);
    next();
}, categoryController.store);
// router.post('/store',  categoryController.store);
router.get('/edit/:id', categoryController.edit);
router.post('/update/:id', categoryController.update);
router.delete('/delete/:id', categoryController.destroy);

module.exports = router;