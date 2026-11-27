
// TrackIT - Generate Authentication Token

const jwt = require("jsonwebtoken");

function generateToken(userId) {

    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is missing from environment settings.");
    }

    return jwt.sign(
        { id: userId },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );

}

module.exports = generateToken;
