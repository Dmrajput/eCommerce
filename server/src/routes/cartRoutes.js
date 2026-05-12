const express = require('express');
const { protect } = require('../middleware/auth');
const { getCart, addToCart, updateCartItem, removeCartItem, applyCoupon, clearCart } = require('../controllers/cartController');

const router = express.Router();

router.get('/', protect, getCart);
router.post('/items', protect, addToCart);
router.put('/items/:itemId', protect, updateCartItem);
router.delete('/items/:itemId', protect, removeCartItem);
router.post('/coupon', protect, applyCoupon);
router.delete('/clear', protect, clearCart);

module.exports = router;