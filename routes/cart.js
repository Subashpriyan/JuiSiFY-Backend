const router = require('express').Router();
const { auth } = require('../middleware/authMiddleware');
const ctrl = require('../controllers/cartController');

router.use(auth);

router.get('/', ctrl.getCart);
router.post('/add', ctrl.addToCart);
router.put('/update', ctrl.updateCartItem);
router.delete('/remove/:productId', ctrl.removeFromCart);
router.delete('/clear', ctrl.clearCart);

module.exports = router;