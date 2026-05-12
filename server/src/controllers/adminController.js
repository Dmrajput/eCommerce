const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Coupon = require('../models/Coupon');
const Banner = require('../models/Banner');
const Category = require('../models/Category');
const ShippingSetting = require('../models/ShippingSetting');
const asyncHandler = require('../utils/asyncHandler');

const dashboard = asyncHandler(async (req, res) => {
  const [users, products, orders, coupons, banners, categories, shipping] = await Promise.all([
    User.countDocuments({ role: 'customer' }),
    Product.countDocuments(),
    Order.countDocuments(),
    Coupon.countDocuments(),
    Banner.countDocuments(),
    Category.countDocuments(),
    ShippingSetting.findOne().lean()
  ]);

  const revenue = await Order.aggregate([
    { $group: { _id: null, total: { $sum: '$total' } } }
  ]);

  res.json({
    success: true,
    stats: {
      users,
      products,
      orders,
      coupons,
      banners,
      categories,
      revenue: revenue[0]?.total || 0,
      shippingCharge: shipping?.flatCharge || 0
    }
  });
});

const listCustomers = asyncHandler(async (req, res) => {
  const customers = await User.find({ role: 'customer' }).select('-password').sort({ createdAt: -1 });
  res.json({ success: true, customers });
});

const updateShipping = asyncHandler(async (req, res) => {
  const shipping = await ShippingSetting.findOneAndUpdate({}, req.body, { new: true, upsert: true });
  res.json({ success: true, shipping });
});

const getShipping = asyncHandler(async (req, res) => {
  const shipping = await ShippingSetting.findOne().lean();
  res.json({ success: true, shipping });
});

module.exports = { dashboard, listCustomers, updateShipping, getShipping };