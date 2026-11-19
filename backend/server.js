require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
    origin: [
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    ]
}));

app.use(express.json());

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

app.use("/api/auth", require("./routes/auth"));
app.use("/api/videos", require("./routes/video"));

app.get("/", (req, res) => {
    res.send("Welcome to Looser App Backend!");
});

app.use((error, req, res, next) => {
    console.error(error);

    res.status(400).json({
        message: error.message || "Something went wrong."
    });
});

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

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