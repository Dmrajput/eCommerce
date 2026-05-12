const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const validateRequest = require('../middleware/validate');
const {
  listCategories,
  adminListCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  categoryValidation
} = require('../controllers/categoryController');

const router = express.Router();

router.get('/', listCategories);
router.get('/admin', protect, adminOnly, adminListCategories);
router.post('/', protect, adminOnly, categoryValidation, validateRequest, createCategory);
router.put('/:id', protect, adminOnly, categoryValidation, validateRequest, updateCategory);
router.delete('/:id', protect, adminOnly, deleteCategory);

module.exports = router;