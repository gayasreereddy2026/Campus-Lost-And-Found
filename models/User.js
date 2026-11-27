
// TrackIT - User Model

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    studentId: {
        type: String,
        required: true,
        unique: true
    },

    email: {
        type: String,
        
        required: true,
        unique: true,
        lowercase: true
    },

    department: {
        type: String,
        required: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["student", "admin"],
        default: "student"
    }

}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;
