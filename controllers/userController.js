
// TrackIT - User Controller

const User = require("../models/User");


// Get Logged-in Student Profile
const getUserProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id)
            .select("-password");

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "Student not found."
            });

        }

        res.status(200).json({

            success: true,

            user: user

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: "Unable to retrieve student profile."

        });

    }

};


module.exports = {
    getUserProfile
};
