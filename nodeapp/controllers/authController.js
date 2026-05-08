const User = require("../models/User");
const jwt = require("jsonwebtoken");
const { validationResult } = require("express-validator");

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

// Register
exports.register = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        const { username, email, password } = req.body;
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ error: "Email already in use" });

        const user = await User.create({ username, email, password });
        const token = generateToken(user._id);

        res.status(201).json({
            message: "User registered successfully",
            user: { id: user._id, username: user.username, email: user.email },
            token,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Login
exports.login = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ error: "Invalid email or password" });

        const isMatch = await user.matchPassword(password);
        if (!isMatch) return res.status(400).json({ error: "Invalid email or password" });

        const token = generateToken(user._id);

        res.status(200).json({
            message: "Login successful",
            user: { id: user._id, username: user.username, email: user.email },
            token,
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
