
// TrackIT - Main Server

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config();

const connectDB = require("./config/database");

const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");

const {
    notFound,
    errorHandler
} = require("./middleware/errorMiddleware");

const app = express();

const PORT = process.env.PORT || 5000;


// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Frontend
app.use(express.static(path.join(__dirname, "public")));


// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);


// Home Page
app.get("/", function (req, res) {

    res.sendFile(path.join(__dirname, "public", "index.html"));

});


// Health Check
app.get("/api/health", function (req, res) {

    res.json({
        success: true,
        message: "TrackIT server is running successfully!"
    });

});


// Error Handling
app.use(notFound);
app.use(errorHandler);


// Start Serv
async function startServer() {

    try {

        await connectDB();

        app.listen(PORT, function () {

            console.log("TrackIT Server Started!");

            console.log("Website: http://localhost:" + PORT);

        });

    } catch (error) {

        console.error("Server startup failed:", error.message);

    }

}

startServer();
