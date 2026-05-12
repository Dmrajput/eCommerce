const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');
const {
  listProducts,
  featuredProducts,
  dealProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  adminListProducts,
  productValidation
} = require('../controllers/productController');

const router = express.Router();

router.get('/', listProducts);
router.get('/featured', featuredProducts);
router.get('/deals', dealProducts);
router.get('/search', listProducts);
router.get('/admin', protect, adminOnly, adminListProducts);
router.get('/:slug', getProduct);
router.post('/', protect, adminOnly, productValidation, validateRequest, createProduct);
router.put('/:id', protect, adminOnly, productValidation, validateRequest, updateProduct);
router.delete('/:id', protect, adminOnly, deleteProduct);

module.exports = router;