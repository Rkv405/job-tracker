
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const pool = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CLIENT_URL || true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Local uploads (temporary until cloud storage is configured)
const uploadsDir = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use("/uploads", express.static(uploadsDir));

// Frontend
app.use(express.static(path.join(__dirname, "../client")));

// API routes
app.use("/api/jobs", require("./routes/jobRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));

// Database connection check
pool.query("SELECT 1")
    .then(() => console.log("MySQL Connected Successfully"))
    .catch(err => {
        console.error("MySQL Connection Error:", err.message);
        process.exit(1);
    });

// Frontend fallback
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/jt.html"));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
