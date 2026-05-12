const Cart = require('../models/Cart');
const Product = require('../models/Product');
const Coupon = require('../models/Coupon');
const ShippingSetting = require('../models/ShippingSetting');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');

async function calculateCartTotals(cart) {
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05 * 100) / 100;
  const shipping = await ShippingSetting.findOne().lean();
  const shippingCharge = shipping && shipping.active ? (subtotal >= shipping.freeAbove ? 0 : shipping.flatCharge) : 0;
  const total = Math.max(0, subtotal + tax + shippingCharge - (cart.discount || 0));
  cart.tax = tax;
  cart.shippingCharge = shippingCharge;
  cart.total = total;
  return cart;
}

const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart) {
    cart = await Cart.create({ user: req.user._id, items: [] });
  }
  cart = await calculateCartTotals(cart);
  await cart.save();
  res.json({ success: true, cart });
});

const addToCart = asyncHandler(async (req, res) => {
  const { productId, variantId, quantity = 1 } = req.body;
  const product = await Product.findById(productId).lean();
  if (!product) throw new ApiError(404, 'Product not found');

  const variant = product.variants.find((item) => String(item._id) === String(variantId)) || product.variants[0];
  if (!variant) throw new ApiError(400, 'Product variant not found');
  if (variant.stock < quantity) throw new ApiError(400, 'Insufficient stock');

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const index = cart.items.findIndex((item) => String(item.product) === String(productId) && String(item.variantId) === String(variant._id));
  if (index >= 0) {
    cart.items[index].quantity = Math.min(cart.items[index].quantity + Number(quantity), variant.stock);
  } else {
    cart.items.push({
      product: product._id,
      variantId: variant._id,
      quantity,
      price: variant.price,
      name: product.name,
      image: product.images[0] || '',
      variantLabel: variant.label,
      maxQty: Math.min(variant.stock, product.maxOrderQty),
      minQty: product.minOrderQty
    });
  }

  cart.discount = 0;
  cart.couponCode = '';
  cart = await calculateCartTotals(cart);
  await cart.save();
  res.json({ success: true, cart });
});

const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) throw new ApiError(404, 'Cart not found');

  const item = cart.items.id(req.params.itemId);
  if (!item) throw new ApiError(404, 'Cart item not found');

  const product = await Product.findById(item.product).lean();
  const variant = product.variants.find((entry) => String(entry._id) === String(item.variantId));
  item.quantity = Math.max(item.minQty || 1, Math.min(Number(quantity), variant.stock));

  cart.discount = 0;
  cart.couponCode = '';
  await calculateCartTotals(cart);
  await cart.save();
  res.json({ success: true, cart });
});

const removeCartItem = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) throw new ApiError(404, 'Cart not found');
  cart.items.id(req.params.itemId)?.deleteOne();
  cart.discount = 0;
  cart.couponCode = '';
  await calculateCartTotals(cart);
  await cart.save();
  res.json({ success: true, cart });
});

const applyCoupon = asyncHandler(async (req, res) => {
  const { code } = req.body;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) throw new ApiError(404, 'Cart not found');

  const coupon = await Coupon.findOne({ code: String(code).toUpperCase(), isActive: true });
  if (!coupon) throw new ApiError(404, 'Coupon not found');

  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  if (subtotal < coupon.minOrderValue) throw new ApiError(400, 'Order value is too low for this coupon');

  let discount = coupon.type === 'percent' ? (subtotal * coupon.value) / 100 : coupon.value;
  if (coupon.maxDiscount && discount > coupon.maxDiscount) discount = coupon.maxDiscount;

  cart.couponCode = coupon.code;
  cart.discount = discount;
  await calculateCartTotals(cart);
  await cart.save();
  res.json({ success: true, cart });
});

const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) throw new ApiError(404, 'Cart not found');
  cart.items = [];
  cart.discount = 0;
  cart.couponCode = '';
  await calculateCartTotals(cart);
  await cart.save();
  res.json({ success: true, cart });
});

module.exports = { getCart, addToCart, updateCartItem, removeCartItem, applyCoupon, clearCart, calculateCartTotals };