const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const { dashboard, listCustomers, updateShipping, getShipping } = require('../controllers/adminController');

const router = express.Router();

router.get('/dashboard', protect, adminOnly, dashboard);
router.get('/customers', protect, adminOnly, listCustomers);
router.get('/shipping', protect, adminOnly, getShipping);
router.put('/shipping', protect, adminOnly, updateShipping);

module.exports = router;