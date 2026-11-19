const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Video = require("../models/video");
const User = require("../models/User");
const authMiddleware = require("../middleware/auth");

const router = express.Router();

const uploadFolder = path.join(__dirname, "../uploads");

if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
}

const maxVideoSizeMB = Number(process.env.MAX_VIDEO_SIZE_MB) || 500;

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadFolder);
    },

    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname).toLowerCase();
        const filename =
            Date.now() + "-" +
            Math.round(Math.random() * 1E9) +
            extension;

        cb(null, filename);
    }
});

const upload = multer({
    storage,

    limits: {
        fileSize: maxVideoSizeMB * 1024 * 1024,
        files: 2
    },

    fileFilter: (req, file, cb) => {
        if (file.fieldname === "video") {
            if (file.mimetype.startsWith("video/")) {
                return cb(null, true);
            }

            return cb(new Error("Please select a valid video file."));
        }

        if (file.fieldname === "thumbnail") {
            if (file.mimetype.startsWith("image/")) {
                return cb(null, true);
            }

            return cb(new Error("Please select a valid thumbnail image."));
        }

        cb(new Error("Invalid upload field."));
    }
});

function deleteUploadedFiles(files) {
    if (!files) return;

    Object.values(files).flat().forEach(file => {
        if (file && file.path && fs.existsSync(file.path)) {
            fs.unlinkSync(file.path);
        }
    });
}


// UPLOAD VIDEO
router.post(
    "/upload",
    authMiddleware,
    upload.fields([
        { name: "video", maxCount: 1 },
        { name: "thumbnail", maxCount: 1 }
    ]),
    async (req, res) => {

        try {
            const title = (req.body.title || "").trim();

            if (!title) {
                deleteUploadedFiles(req.files);
                return res.status(400).json({
                    message: "Video title is required."
                });
            }

            if (!req.files || !req.files.video) {
                deleteUploadedFiles(req.files);
                return res.status(400).json({
                    message: "Please select a video."
                });
            }

            const videoFile = req.files.video[0];

            const thumbnailFile =
                req.files.thumbnail
                    ? req.files.thumbnail[0]
                    : null;

            if (thumbnailFile && thumbnailFile.size > 10 * 1024 * 1024) {
                deleteUploadedFiles(req.files);

                return res.status(400).json({
                    message: "Thumbnail must be smaller than 10 MB."
                });
            }

            const user = await User.findById(req.user.id);

            if (!user) {
                deleteUploadedFiles(req.files);

                return res.status(401).json({
                    message: "User account not found."
                });
            }

            const tags = (req.body.tags || "")
                .split(",")
                .map(tag => tag.trim())
                .filter(Boolean);

            const video = new Video({
                title,
                description: req.body.description || "",

                videoPath: "/uploads/" + videoFile.filename,

                thumbnailPath: thumbnailFile
                    ? "/uploads/" + thumbnailFile.filename
                    : "",

                uploader: user.name,
                uploaderId: user._id.toString(),

                category: req.body.category || "other",
                tags,

                visibility: ["public", "unlisted", "private"]
                    .includes(req.body.visibility)
                    ? req.body.visibility
                    : "public",

                allowComments: req.body.allowComments === "true"
            });

            await video.save();

            return res.status(201).json({
                success: true,
                message: "Video uploaded and saved successfully!",
                video
            });

        } catch (error) {
            deleteUploadedFiles(req.files);

            console.error("Video upload error:", error);

            return res.status(500).json({
                message: error.message || "Video upload failed."
            });
        }
    }
);


// GET ALL PUBLIC VIDEOS
router.get("/", async (req, res) => {
    try {
        const videos = await Video.find({
            visibility: "public"
        }).sort({ uploadedAt: -1 });

        res.json({
            success: true,
            count: videos.length,
            videos
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not load videos."
        });
    }
});


// GET LOGGED-IN USER'S VIDEOS
router.get("/my", authMiddleware, async (req, res) => {
    try {
        const videos = await Video.find({
            uploaderId: req.user.id
        }).sort({ uploadedAt: -1 });

        res.json({
            success: true,
            count: videos.length,
            videos
        });

    } catch (error) {
        res.status(500).json({
            message: "Could not load your videos."
        });
    }
});

module.exports = router;