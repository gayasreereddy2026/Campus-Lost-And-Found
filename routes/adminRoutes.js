// TrackIT - Admin Routes

const express = require("express");
const router = express.Router();

const {
    getAdminStats,
    getAllReportsForAdmin,
    updateItemStatus
} = require("../controllers/adminController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/adminMiddleware");

// All routes below require an authenticated admin
router.use(protect, adminOnly);

// Get dashboard statistics
router.get("/stats", getAdminStats);

// Get all reported items
router.get("/reports", getAllReportsForAdmin);

// Update an item's status
router.patch("/reports/:id/status", updateItemStatus);

module.exports = router;