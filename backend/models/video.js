const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ""
    },

    videoPath: {
        type: String,
        required: true
    },

    thumbnailPath: {
        type: String,
        default: ""
    },

    uploader: {
        type: String,
        required: true
    },

    uploaderId: {
        type: String,
        required: true
    },

    category: {
        type: String,
        enum: [
            "education",
            "entertainment",
            "gaming",
            "music",
            "news",
            "technology",
            "sports",
            "comedy",
            "other"
        ],
        default: "other"
    },

    tags: {
        type: [String],
        default: []
    },

    visibility: {
        type: String,
        enum: ["public", "unlisted", "private"],
        default: "public"
    },

    allowComments: {
        type: Boolean,
        default: true
    },

    views: {
        type: Number,
        default: 0
    },

    uploadedAt: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true
});

module.exports =
    mongoose.models.Video ||
    mongoose.model("Video", videoSchema);