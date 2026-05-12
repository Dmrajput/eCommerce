const mongoose = require('mongoose');

const cartItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    variantId: { type: mongoose.Schema.Types.ObjectId, required: true },
    quantity: { type: Number, default: 1 },
    price: { type: Number, required: true },
    name: { type: String, required: true },
    image: { type: String, default: '' },
    variantLabel: { type: String, required: true },
    maxQty: { type: Number, default: 20 },
    minQty: { type: Number, default: 1 }
  },
  { _id: true }
);

const cartSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true, required: true },
    items: [cartItemSchema],
    couponCode: { type: String, default: '' },
    discount: { type: Number, default: 0 },
    tax: { type: Number, default: 0 },
    shippingCharge: { type: Number, default: 0 },
    total: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Cart', cartSchema);