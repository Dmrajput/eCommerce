const { body } = require('express-validator');
const Category = require('../models/Category');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

const listCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort({ sortOrder: 1, createdAt: -1 });
  res.json({ success: true, categories });
});

const adminListCategories = asyncHandler(async (req, res) => {
  const categories = await Category.find().sort({ sortOrder: 1, createdAt: -1 });
  res.json({ success: true, categories });
});

const createCategory = asyncHandler(async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json({ success: true, category });
});

const updateCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!category) throw new ApiError(404, 'Category not found');
  res.json({ success: true, category });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndDelete(req.params.id);
  if (!category) throw new ApiError(404, 'Category not found');
  res.json({ success: true, message: 'Category deleted' });
});

const categoryValidation = [body('name').notEmpty().withMessage('Category name is required')];

module.exports = {
  listCategories,
  adminListCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  categoryValidation
};