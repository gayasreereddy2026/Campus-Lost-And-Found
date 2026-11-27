// TrackIT - Admin Authorization Middleware

const User = require("../models/User");

const adminOnly = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (user.role !== "admin") {
            return res.status(403).json({
                success: false,
                message: "Access denied. Admin permission required."
            });
        }

        next();
    } catch (error) {
        next(error);
    }
};

module.exports = adminOnly;