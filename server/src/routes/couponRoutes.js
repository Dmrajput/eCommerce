const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const { listCoupons, createCoupon, updateCoupon, deleteCoupon, applyCoupon } = require('../controllers/couponController');

const router = express.Router();

router.post('/apply', protect, applyCoupon);
router.get('/', protect, adminOnly, listCoupons);
router.post('/', protect, adminOnly, createCoupon);
router.put('/:id', protect, adminOnly, updateCoupon);
router.delete('/:id', protect, adminOnly, deleteCoupon);

module.exports = router;