const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const Message = require('../models/messageModel');
const authController = require('../controllers/authController');

exports.sendMessage = async (req, res) => {
    const { conversationId, senderId, text, image } = req.body;
    try {
        const message = await Message.create({
            conversationId,
            senderId,
            text,
            image
        });
        res.status(201).json(message);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
exports.getMessages = async (req, res) => {
    const { chatId } = req.params;
    try {
        const messages = await Message.find({ conversationId: chatId });
        res.status(200).json(messages);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.editMessage = async (req, res) => {
    const { id } = req.params;
    const { text, image } = req.body;
    try {
        const message = await Message.findByIdAndUpdate(id, { text, image }, { new: true });
        res.status(200).json(message);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteMessage = async (req, res) => {
    const { id } = req.params;
    try {
        await Message.findByIdAndDelete(id);
        res.status(200).json({ message: 'Message deleted' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }   
};

// POST   /api/messages             // Send message
// GET    /api/messages/:chatId     // Get chat messages
// PUT    /api/messages/:id         // Edit message
// DELETE /api/messages/:id         // Delete message