const router = require('express').Router();
const controller = require('../controllers/productController');

// Public
router.get('/', controller.getProducts);
router.get('/:id', controller.getProduct);

// Protected
router.post('/', controller.createProduct);
router.put('/:id', controller.updateProduct);
router.delete('/:id', controller.deleteProduct);

module.exports = router;