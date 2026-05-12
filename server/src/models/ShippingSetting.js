const mongoose = require('mongoose');

const shippingSettingSchema = new mongoose.Schema(
  {
    flatCharge: { type: Number, default: 39 },
    freeAbove: { type: Number, default: 499 },
    active: { type: Boolean, default: true },
    shiprocketEnabled: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ShippingSetting', shippingSettingSchema);