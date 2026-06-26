const mongoose = require('mongoose');
const chatSchema = new mongoose.Schema({
    name: {
        type: String
    },

    isGroupChat: {
        type: Boolean,
        default: false
    },
    participant: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    lastMessage: {
        type: String
    },
    lastMessageSender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    lastMessageAt: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('Chat', chatSchema);