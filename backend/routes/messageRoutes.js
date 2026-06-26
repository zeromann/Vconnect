const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const authController = require('../controllers/authController');
const protect = require('../middleware/authMiddleware');
const messageController = require('../controllers/messageController');
const chat = require('../models/chatModel');
const Message = require('../models/messageModel');

router.post('/sender', protect, messageController.sendMessage);
router.get('/:chatId', protect, messageController.getMessages);
router.put('/:id', protect, messageController.editMessage);
router.delete('/:id', protect, messageController.deleteMessage);

module.exports = router;