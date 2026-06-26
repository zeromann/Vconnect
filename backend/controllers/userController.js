const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const authController = require('../controllers/authController');


exports.getUserProfile = async (req, res) => {
    try {
        console.log("req.user =", req.user);

        if (!req.user) {
            return res.status(401).json({
                message: "User not authenticated"
            });
        }

        const user = await User.findById(req.user._id);

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUserProfile = async (req, res) => {
    try {
        console.log("req.user:", req.user);
        console.log("req.user._id:", req.user?.id);
        const user = await User.findById(req.user.id);
        console.log("user =", user);
        if (user) {
            user.name = req.body.name || user.name;
            user.email = req.body.email || user.email;
            console.log("req.body.password =", req.body.password);

            const updatedUser = await user.save();
            console.log("updatedUser =", updatedUser);
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.searchUser = async (req, res) => {
    try {
        const keyword = req.query.search
            ? {
                $or: [
                    { name: { $regex: req.query.search, $options: "i" } },
                    { email: { $regex: req.query.search, $options: "i" } },
                ],
            }
            : {};

        const users = await User.find(keyword);

        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}