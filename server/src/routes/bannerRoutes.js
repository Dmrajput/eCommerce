const express = require('express');
const { protect, adminOnly } = require('../middleware/auth');
const {
  listBanners,
  adminListBanners,
  createBanner,
  updateBanner,
  deleteBanner
} = require('../controllers/bannerController');

const router = express.Router();

router.get('/', listBanners);
router.get('/admin', protect, adminOnly, adminListBanners);
router.post('/', protect, adminOnly, createBanner);
router.put('/:id', protect, adminOnly, updateBanner);
router.delete('/:id', protect, adminOnly, deleteBanner);

module.exports = router;