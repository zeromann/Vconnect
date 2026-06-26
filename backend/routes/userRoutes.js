const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const User = require('../models/userModel');

const protect = require('../middleware/authMiddleware');

router.get('/profile', protect, userController.getUserProfile);
router.put('/profile', protect, userController.updateUserProfile);
router.get('/', protect, userController.getAllUsers);
router.get('/search', protect, userController.searchUser);
router.delete('/:id', protect, userController.deleteUser);

module.exports = router;