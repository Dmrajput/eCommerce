const mongoose = require('mongoose');

const bannerSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    image: { type: String, default: '' },
    ctaLabel: { type: String, default: 'Shop Now' },
    ctaLink: { type: String, default: '/products' },
    position: { type: String, default: 'home' },
    isActive: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Banner', bannerSchema);