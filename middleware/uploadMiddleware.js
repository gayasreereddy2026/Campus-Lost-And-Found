// TrackIT - Image Upload Middleware

const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function (req, file, callback) {
        callback(null, "public/uploads/");
    },

    filename: function (req, file, callback) {
        const uniqueName =
            Date.now() + "-" + Math.round(Math.random() * 1000000);

        callback(
            null,
            uniqueName + path.extname(file.originalname).toLowerCase()
        );
    }
});

const fileFilter = function (req, file, callback) {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        callback(null, true);
    } else {
        callback(new Error("Only JPG, PNG and WEBP images are allowed."));
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;