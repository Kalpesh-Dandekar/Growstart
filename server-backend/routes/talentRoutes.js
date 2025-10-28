const express = require("express");
const {
  getJobs,
  getJobById,
  createJob,
  getApplicants,
  createApplicant,
  deleteJob,
} = require("../controllers/talentController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/jobs", getJobs);
router.get("/jobs/:id", getJobById);
router.post("/jobs", protect, createJob);
router.delete("/jobs/:id", protect, deleteJob);

router.get("/jobs/:jobId/applicants", getApplicants);
router.post("/jobs/:jobId/apply", createApplicant);

module.exports = router;
