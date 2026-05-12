const express = require('express');
const { body } = require('express-validator');
const { register, login, me, updateProfile, authValidation } = require('../controllers/authController');
const validateRequest = require('../middleware/validate');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/register', authValidation, validateRequest, register);
router.post('/login', [body('email').isEmail(), body('password').notEmpty()], validateRequest, login);
router.get('/me', protect, me);
router.put('/profile', protect, updateProfile);

module.exports = router;