const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const pool = require("./config/database");
const authRoutes = require("./modules/auth/auth.routes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Authentication Routes
app.use("/api/auth", authRoutes);

// Kiểm tra Backend
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Lighthouse Backend is running!"
    });
});

// Kiểm tra Database
app.get("/api/health/database", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        res.status(200).json({
            success: true,
            message: "Database connected successfully!"
        });

    } catch (error) {
        console.error("Database connection error:", error.code);

        res.status(503).json({
            success: false,
            message: "Database connection failed!"
        });
    }
});

module.exports = app;