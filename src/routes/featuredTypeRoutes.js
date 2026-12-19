const router = require('express').Router();

const featuredTypeController = require('../controllers/featuredTypeController');


router.get('/types', featuredTypeController.index);
router.get('/create', featuredTypeController.create);
router.post('/store', (req, res, next) => {
    console.log('Content-Type:', req.headers['content-type']);
    console.log('Body:', req.body);
    next();
}, featuredTypeController.store);
// router.post('/store',  featuredTypeController.store);
router.get('/edit/:id', featuredTypeController.edit);
router.post('/update/:id', featuredTypeController.update);
router.post('/delete/:id', featuredTypeController.destroy);

module.exports = router;