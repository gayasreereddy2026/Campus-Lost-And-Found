
const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    getUserProfile
} = require("../controllers/userController");


// Get Student Profile
router.get("/profile", protect, getUserProfile);


module.exports = router;
