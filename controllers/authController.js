
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/generateToken");

// Student Registration
const registerUser = async (req, res) => {
    try {
        const {
            name,
            studentId,
            email,
            department,
            password
        } = req.body;

        const cleanEmail = email?.trim().toLowerCase();

        if (!name || !studentId || !cleanEmail || !department || !password) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters."
            });
        }

        const existingUser = await User.findOne({
            $or: [
                { email: cleanEmail },
                { studentId: studentId.trim() }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email or Student ID already registered."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            name: name.trim(),
            studentId: studentId.trim(),
            email: cleanEmail,
            department: department.trim(),
            password: hashedPassword
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful!",
            userId: newUser._id
        });

    } catch (error) {
        console.error("Registration Error:", error);

        return res.status(500).json({
            success: false,
            message: "Registration failed."
        });
    }
};

// Student Login
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const cleanEmail = email?.trim().toLowerCase();

        if (!cleanEmail || !password) {
            return res.status(400).json({
                success: false,
                message: "Please enter email and password."
            });
        }

        const user = await User.findOne({
            email: cleanEmail
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        const token = generateToken(user._id);

        return res.status(200).json({
            success: true,
            message: "Login successful!",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Login failed."
        });
    }
};

module.exports = {
    registerUser,
    loginUser
};
