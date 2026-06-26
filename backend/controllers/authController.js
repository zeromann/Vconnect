const express = require('express');
const router = express.Router();
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');

// Register a new user
exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const user = await User.create({
            name,
            email,
            password,
        });
        console.log('User registered:', user);

        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        if (user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        const token = generateToken(user._id);

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
        });

        res.status(200).json({
            id: user._id,
            name: user.name,
            email: user.email,
        });
        console.log('User logged in:', user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.logoutUser = (req, res) => {
    res.cookie("token", "", {
        httpOnly: true,
        expires: new Date(0),
    });

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
};

exports.refreshToken = async (req, res) => {
    const refreshToken = async (req, res) => {
        res.json({
            message: "New access token generated"
        });
    };
};


exports.forgotPassword = async (req, res) => {
    const forgotPassword = async (req, res) => {
        const { email } = req.body;

        // Find user
        // Generate reset token
        // Send email

        res.json({
            message: "Password reset link sent"
        });
    };
};

exports.resetPassword = async (req, res) => {
    const resetPassword = async (req, res) => {
        const { password } = req.body;

        // Verify token
        // Hash password
        // Update user password

        res.json({
            message: "Password updated successfully"
        });
    };
};
