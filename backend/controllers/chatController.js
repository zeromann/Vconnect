const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const chat = require('../models/chatModel');
const authController = require('../controllers/authController');

exports.createChat = async (req, res) => {
    try {
        const { participant } = req.body;

        if (!participant || participant.length === 0) {
            return res.status(400).json({
                message: "Participants are required"
            });
        }

        const newChat = await chat.create({
            participant
        });

        res.status(201).json(newChat);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: error.message
        });
    }
};
exports.getAllChats = async (req, res) => {
    try {
        const chats = await chat.find().populate('lastMessageSender', 'name');
        res.status(200).json(chats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getChatById = async (req, res) => {
    try {
        const chatId = req.params.id;
        const chatData = await chat.findById(chatId).populate('lastMessageSender', 'name');
        if (!chatData) {
            return res.status(404).json({ message: 'Chat not found' });
        }
        res.status(200).json(chatData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateChat = async (req, res) => {
    try {
        const chatId = req.params.id;
        const { lastMessage, lastMessageSender } = req.body;
        const updatedChat = await chat.findByIdAndUpdate(chatId, { lastMessage, lastMessageSender }, { new: true }).populate('lastMessageSender', 'name');
        if (!updatedChat) {
            return res.status(404).json({ message: 'Chat not found' });
        }
        res.status(200).json(updatedChat);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.deleteChat = async (req, res) => {
    try {
        const chatId = req.params.id;
        const deletedChat = await chat.findByIdAndDelete(chatId);
        if (!deletedChat) {
            return res.status(404).json({ message: 'Chat not found' });
        }
        res.status(200).json({ message: 'Chat deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createGroupChat = async (req, res) => {
    try {

        console.log("Body:", req.body);
        console.log("User:", req.user);

        const { name, participant } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Group name is required"
            });
        }

        if (!participants || participant.length < 2) {
            return res.status(400).json({
                message: "At least 2 participants are required"
            });
        }

        const groupChat = await chat.create({
            name,
            participant: [...participant, req.user.id],
            isGroupChat: true
        });
        console.log(groupChat);
        res.status(201).json(groupChat);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.addToGroupChat = async (req, res) => {
    try {
        const { chatId, userId } = req.body;

        const chatData = await chat.findById(chatId);

        if (!chatData) {
            return res.status(404).json({ message: "Chat not found" });
        }

        if (!chatData.isGroupChat) {
            return res.status(400).json({
                message: "Cannot add user to a non-group chat",
            });
        }

        if (
            chatData.participant.some(
                (participant) => participant.toString() === userId
            )
        ) {
            return res.status(400).json({
                message: "User is already a participant",
            });
        }

        chatData.participant.push(userId);
        await chatData.save();

        res.status(200).json(chatData);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: error.message,
            stack: error.stack
        });
    }
};


exports.removeFromGroupChat = async (req, res) => {
    try {
        console.log("Request Params:", req.params);
        console.log("Request Body:", req.body);
        const chatId = req.params.id;
        const { userId } = req.body;

        console.log("Chat ID:", chatId);
        const chatData = await chat.findById(chatId);

        if (!chatData) {
            return res.status(404).json({ message: 'Chat not found' });
        }

        if (!chatData.isGroupChat) {
            return res.status(400).json({
                message: 'Cannot remove user from a non-group chat'
            });
        }

        if (
            !chatData.participant.some(
                id => id && id.toString() === userId
            )
        ) {
            return res.status(400).json({
                message: "User is not a participant"
            });
        }

        chatData.participant = chatData.participant.filter(
            id => id && id.toString() !== userId
        );

        await chatData.save();

        res.status(200).json(chatData);

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

exports.renameGroupChat = async (req, res) => {
    try {
        console.log(req.params.id);
        const chatId = req.params.id;
        const { newName } = req.body;
        console.log(chatId);

        const chatData = await chat.findById(chatId);
        console.log(chatData);

        if (!chatData) {
            return res.status(404).json({ message: 'Chat not found' });
        }

        if (!chatData.isGroupChat) {
            return res.status(400).json({
                message: 'Cannot rename a non-group chat'
            });
        }

        chatData.name = newName;
        await chatData.save();

        res.status(200).json(chatData);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};