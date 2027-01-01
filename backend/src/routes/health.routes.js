
const express = require("express");
const pool = require("../config/database");

const router = express.Router();

// GET /api/health
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Smart Job Apply API is running",
    status: "OK",
    timestamp: new Date().toISOString(),
  });
});

// GET /api/health/database
router.get("/database", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 AS connected");

    res.status(200).json({
      success: true,
      message: "MySQL connection successful",
      database: process.env.DB_NAME,
      status: "Connected",
    });
  } catch (error) {
    console.error("MySQL health check failed:", error.message);

    res.status(503).json({
      success: false,
      message: "MySQL connection failed",
      status: "Disconnected",
    });
  }
});

module.exports = router;
