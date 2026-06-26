const express = require('express');
const router = express.Router(); 
const User = require('../models/userModel');
const authController = require('../controllers/authController');
const protect = require('../middleware/authMiddleware');



// Register a new user
router.post('/register', authController.registerUser);
router.post('/login', authController.loginUser);
router.get('/logout', protect, authController.logoutUser);
router.get('/refresh', protect, authController.refreshToken);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

module.exports = router;
