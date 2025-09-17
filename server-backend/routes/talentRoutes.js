// routes/talentRoutes.js
const express = require("express");
const { getApplicants, createApplicant, getJobs, createJob } = require("../controllers/talentController");
const protect = require("../middleware/authMiddleware"); // only allow logged in users to post

const router = express.Router();

// Applicants
router.get("/applicants", getApplicants);
router.post("/applicants", protect, createApplicant);

// Jobs
router.get("/jobs", getJobs);
router.post("/jobs", protect, createJob);

module.exports = router;
