const router = require('express').Router();
const { auth } = require('../middleware/authMiddleware');
const ctrl = require('../controllers/orderController');

router.post('/', auth, ctrl.createOrder);
router.get('/', auth, ctrl.getUserOrders);

module.exports = router;