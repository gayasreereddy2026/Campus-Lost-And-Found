
// TrackIT - Database Connection

const mongoose = require("mongoose");

async function connectDB() {

    try {

        const databaseURL = process.env.MONGO_URI;

        if (!databaseURL) {
            throw new Error("MONGO_URI is missing from .env file");
        }

        await mongoose.connect(databaseURL);

        console.log("MongoDB Connected Successfully!");

    } catch (error) {

        console.error("Database Connection Failed:", error.message);

        process.exit(1);

    }

}

module.exports = connectDB;
