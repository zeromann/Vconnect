const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
// const authController = require('../controllers/authController');
const protect = require('../middleware/authMiddleware');
const chatController = require('../controllers/chatController');
const chat = require('../models/chatModel');

router.post('/', protect, chatController.createChat);
router.get('/', protect, chatController.getAllChats);
router.get('/:id', protect, chatController.getChatById);
router.put('/:id', protect, chatController.updateChat);
router.delete('/:id', protect, chatController.deleteChat);

router.post('/group', protect, chatController.createGroupChat);
router.put('/group/:id', protect, chatController.addToGroupChat);
router.delete('/group/:id', protect, chatController.removeFromGroupChat);
router.put('/group/rename/:id', protect, chatController.renameGroupChat);

module.exports = router;


// POST   /api/chats                // Create chat
// GET    /api/chats                // Get all chats
// GET    /api/chats/:id            // Get single chat
// PUT    /api/chats/:id            // Update chat
// DELETE /api/chats/:id            // Delete chat
// POST   /api/chats/group          // Create group chat