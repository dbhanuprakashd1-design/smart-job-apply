
const express = require("express");

const {
  getAllJobs,
  createJob,
} = require("../controllers/jobs.controller");

const router = express.Router();

// GET all active jobs
router.get("/", getAllJobs);

// POST create a new job
router.post("/", createJob);

module.exports = router;
