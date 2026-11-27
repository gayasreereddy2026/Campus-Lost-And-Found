// TrackIT - Item Routes

const express = require("express");
const router = express.Router();

const {
    createItem,
    getAllItems,
    getMyItems
} = require("../controllers/itemController");

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

// Browse all reports
router.get("/", getAllItems);

// Login required
router.use(protect);

// Submit a report with an optional image
router.post("/", upload.single("itemImage"), createItem);

// View personal reports
router.get("/my-reports", getMyItems);

module.exports = router;