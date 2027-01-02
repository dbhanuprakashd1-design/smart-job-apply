const express = require("express");

const {
  startAutomation,
  stopAutomation,
  getAutomationStatus,
  getAutomationHistory,
} = require("../controllers/automation.controller");

const router = express.Router();

router.post("/start", startAutomation);
router.post("/stop/:id", stopAutomation);
router.get("/status", getAutomationStatus);
router.get("/history", getAutomationHistory);

module.exports = router;