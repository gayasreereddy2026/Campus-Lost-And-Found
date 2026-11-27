// TrackIT - Admin Controller

const Item = require("../models/Item");
const User = require("../models/User");

// Get Admin Dashboard Statistics
const getAdminStats = async (req, res, next) => {
    try {
        const totalReports = await Item.countDocuments();
        const lostReports = await Item.countDocuments({ status: "Lost" });
        const foundReports = await Item.countDocuments({ status: "Found" });
        const returnedItems = await Item.countDocuments({
            itemStatus: "Returned"
        });
        const totalUsers = await User.countDocuments();

        res.status(200).json({
            success: true,
            stats: {
                totalReports,
                lostReports,
                foundReports,
                returnedItems,
                totalUsers
            }
        });
    } catch (error) {
        next(error);
    }
};

// Get All Reports for Admin
const getAllReportsForAdmin = async (req, res, next) => {
    try {
        const reports = await Item.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: reports.length,
            reports
        });
    } catch (error) {
        next(error);
    }
};

// Update Item Status
const updateItemStatus = async (req, res, next) => {
    try {
        const { itemStatus } = req.body;

        if (!["Pending", "Returned"].includes(itemStatus)) {
            return res.status(400).json({
                success: false,
                message: "Invalid item status"
            });
        }

        const item = await Item.findByIdAndUpdate(
            req.params.id,
            { itemStatus },
            { new: true, runValidators: true }
        );

        if (!item) {
            return res.status(404).json({
                success: false,
                message: "Report not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Item status updated successfully",
            item
        });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAdminStats,
    getAllReportsForAdmin,
    updateItemStatus
};