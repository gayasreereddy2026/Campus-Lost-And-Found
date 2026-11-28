
// TrackIT - Main Server

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const fs = require("fs");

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

// Serve frontend asset folders from the project root
const assetFolders = ["assets", "css", "js", "images", "uploads"];

assetFolders.forEach(function (folder) {
    const folderPath = path.join(__dirname, folder);

    if (fs.existsSync(folderPath)) {
        app.use("/" + folder, express.static(folderPath));
    }
});

// Frontend pages stored directly in the project root

const pages = {
    "/": "index.html",
    "/index.html": "index.html",

    "/admin": "admin.html",
    "/admin.html": "admin.html",

    "/dashboard": "dashboard.html",
    "/dashboard.html": "dashboard.html",

    "/location": "location.html",
    "/location.html": "location.html",

    "/login": "login.html",
    "/login.html": "login.html",

    "/my-reports": "my-reports.html",
    "/my-reports.html": "my-reports.html",

    "/register": "register.html",
    "/register.html": "register.html",

    "/report-found": "report-found.html",
    "/report-found.html": "report-found.html",

    "/report-lost": "report-lost.html",
    "/report-lost.html": "report-lost.html"
};

Object.entries(pages).forEach(function ([route, file]) {
    app.get(route, function (req, res) {
        res.sendFile(path.join(__dirname, file));
    });
});


Object.entries(pages).forEach(function ([route, file]) {
    app.get(route, function (req, res) {
        res.sendFile(path.join(__dirname, file));
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);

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

// Start Server
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, function () {
            console.log("TrackIT Server Started!");
            console.log("Website: http://localhost:" + PORT);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
