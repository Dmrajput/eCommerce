const { body } = require('express-validator');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const ShippingSetting = require('../models/ShippingSetting');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { calculateCartTotals } = require('./cartController');
const { createRazorpayOrder } = require('../services/paymentService');
const { createShiprocketShipment } = require('../services/shippingService');

const createOrder = asyncHandler(async (req, res) => {
  const { address, paymentMethod = 'cod', notes = '' } = req.body;
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');
  if (!cart || !cart.items.length) throw new ApiError(400, 'Cart is empty');

  await calculateCartTotals(cart);
  const subtotal = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = await ShippingSetting.findOne().lean();
  const shippingCharge = cart.shippingCharge ?? (shipping && shipping.active ? (subtotal >= shipping.freeAbove ? 0 : shipping.flatCharge) : 0);
  const total = subtotal + cart.tax + shippingCharge - (cart.discount || 0);

  const order = await Order.create({
    user: req.user._id,
    items: cart.items.map((item) => ({
      product: item.product?._id || item.product,
      variantId: item.variantId,
      quantity: item.quantity,
      price: item.price,
      name: item.name,
      image: item.image,
      variantLabel: item.variantLabel
    })),
    address,
    paymentMethod,
    paymentStatus: 'pending',
    status: 'pending',
    subtotal,
    shippingCharge,
    tax: cart.tax,
    discount: cart.discount || 0,
    total,
    couponCode: cart.couponCode,
    notes,
    timeline: [{ title: 'Order placed', status: 'pending' }]
  });

  if (paymentMethod === 'razorpay') {
    const paymentOrder = createRazorpayOrder({ amount: Math.round(total * 100), receipt: String(order._id) });
    order.razorpayOrderId = paymentOrder.id;
    await order.save();
    await Cart.updateOne({ user: req.user._id }, { items: [], discount: 0, couponCode: '', total: 0, shippingCharge: 0, tax: 0 });
    return res.status(201).json({ success: true, order, paymentOrder });
  }

  await createShiprocketShipment(order);
  await Cart.updateOne({ user: req.user._id }, { items: [], discount: 0, couponCode: '', total: 0, shippingCharge: 0, tax: 0 });
  res.status(201).json({ success: true, order });
});

const myOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.product');
  if (!order) throw new ApiError(404, 'Order not found');
  if (String(order.user) !== String(req.user._id) && req.user.role !== 'admin') throw new ApiError(403, 'Not authorized');
  res.json({ success: true, order });
});

const adminListOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find().populate('user').sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, paymentStatus } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) throw new ApiError(404, 'Order not found');
  if (status) order.status = status;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  order.timeline.push({ title: `Status updated to ${status || order.status}`, status: status || order.status });
  await order.save();
  res.json({ success: true, order });
});

const orderValidation = [body('address.line1').notEmpty().withMessage('Address is required')];

module.exports = { createOrder, myOrders, getOrder, adminListOrders, updateOrderStatus, orderValidation };