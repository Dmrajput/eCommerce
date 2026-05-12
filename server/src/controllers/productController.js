const { body } = require('express-validator');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

function buildFilter(query) {
  const filter = { isActive: true };
  if (query.category) filter.category = query.category;
  if (query.featured === 'true') filter.featured = true;
  if (query.dealOfDay === 'true') filter.dealOfDay = true;
  if (query.q) {
    filter.$or = [
      { name: { $regex: query.q, $options: 'i' } },
      { description: { $regex: query.q, $options: 'i' } },
      { tags: { $in: [new RegExp(query.q, 'i')] } }
    ];
  }
  return filter;
}

const listProducts = asyncHandler(async (req, res) => {
  const filter = buildFilter(req.query);
  const page = Number(req.query.page || 1);
  const limit = Number(req.query.limit || 12);
  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter).populate('category').sort({ createdAt: -1 }).skip(skip).limit(limit),
    Product.countDocuments(filter)
  ]);

  res.json({ success: true, products, page, totalPages: Math.ceil(total / limit) || 1, total });
});

const featuredProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isActive: true, featured: true }).populate('category').sort({ createdAt: -1 }).limit(8);
  res.json({ success: true, products });
});

const dealProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ isActive: true, dealOfDay: true }).populate('category').sort({ createdAt: -1 }).limit(8);
  res.json({ success: true, products });
});

const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findOne({ slug: req.params.slug, isActive: true }).populate('category');
  if (!product) throw new ApiError(404, 'Product not found');
  res.json({ success: true, product });
});

const createProduct = asyncHandler(async (req, res) => {
  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
});

const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) throw new ApiError(404, 'Product not found');
  res.json({ success: true, product });
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw new ApiError(404, 'Product not found');
  res.json({ success: true, message: 'Product deleted' });
});

const adminListProducts = asyncHandler(async (req, res) => {
  const products = await Product.find().populate('category').sort({ createdAt: -1 });
  res.json({ success: true, products });
});

const productValidation = [body('name').notEmpty().withMessage('Product name is required')];

module.exports = {
  listProducts,
  featuredProducts,
  dealProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  adminListProducts,
  productValidation
};