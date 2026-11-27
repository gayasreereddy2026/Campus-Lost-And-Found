// TrackIT - Item Model

const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    itemName: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    date: {
        type: Date,
        required: true
    },
    contactName: {
        type: String,
        required: true
    },
    contactEmail: {
        type: String,
        required: true
    },
    image: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["Lost", "Found"],
        required: true
    },
    itemStatus: {
        type: String,
        enum: ["Pending", "Returned"],
        default: "Pending"
    },
    reportedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const Item = mongoose.model("Item", itemSchema);

module.exports = Item;