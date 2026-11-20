
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

const allowedOrigins = [
    "http://127.0.0.1:5500",
    "http://localhost:5500",
    "https://looser-app.vercel.app"
];

app.use(cors({
    origin: allowedOrigins
}));

app.use(express.json());

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// Health check
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to Looser App Backend!",
        status: "Backend is running"
    });
});

// MongoDB connection cache for Vercel
async function connectDB() {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!global.looserMongoPromise) {
        global.looserMongoPromise = mongoose.connect(
            process.env.MONGODB_URI
        ).catch(error => {
            global.looserMongoPromise = null;
            throw error;
        });
    }

    await global.looserMongoPromise;
}

// Connect database before API requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB connection failed:", error.message);

        res.status(500).json({
            message: "Database connection failed."
        });
    }
});

// Existing routes — no changes to route files
app.use("/api/auth", require("./routes/auth"));
app.use("/api/videos", require("./routes/video"));

// Error handler
app.use((error, req, res, next) => {
    console.error(error);

    res.status(400).json({
        message: error.message || "Something went wrong."
    });
});

// Local computer par normal server bhi chalta rahega
if (require.main === module) {
    connectDB()
        .then(() => {
            const PORT = process.env.PORT || 3000;

            app.listen(PORT, () => {
                console.log(
                    "Looser App backend is running on port " + PORT
                );
            });
        })
        .catch(error => {
            console.error(
                "MongoDB connection failed:",
                error.message
            );
        });
}

// Vercel ko Express application export karna
module.exports = app;
