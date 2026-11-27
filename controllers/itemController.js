// TrackIT - Item Controller

const Item = require("../models/Item");

// Create a New Lost or Found Report
const createItem = async (req, res, next) => {
    try {
        const {
            itemName,
            category,
            description,
            location,
            date,
            contactName,
            contactEmail,
            status
        } = req.body;

        if (
            !itemName || !category || !description ||
            !location || !date || !contactName ||
            !contactEmail || !status
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields."
            });
        }

        if (!["Lost", "Found"].includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid report type."
            });
        }

        const item = await Item.create({
            itemName,
            category,
            description,
            location,
            date,
            contactName,
            contactEmail,
            status,
            image: req.file ? "/uploads/" + req.file.filename : "",
            reportedBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Report submitted successfully!",
            item
        });

    } catch (error) {
        next(error);
    }
};

// Get All Reports
const getAllItems = async (req, res, next) => {
    try {
        const items = await Item.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: items.length,
            items
        });

    } catch (error) {
        next(error);
    }
};

// Get Only Logged-in Student's Reports
const getMyItems = async (req, res, next) => {
    try {
        const items = await Item.find({
            reportedBy: req.user.id
        }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: items.length,
            items
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createItem,
    getAllItems,
    getMyItems
};