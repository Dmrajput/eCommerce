const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');
const {
  createOrder,
  myOrders,
  getOrder,
  adminListOrders,
  updateOrderStatus,
  orderValidation
} = require('../controllers/orderController');

const router = express.Router();

router.post('/', protect, orderValidation, validateRequest, createOrder);
router.get('/me', protect, myOrders);
router.get('/admin', protect, adminOnly, adminListOrders);
router.get('/:id', protect, getOrder);
router.patch('/:id/status', protect, adminOnly, updateOrderStatus);

module.exports = router;