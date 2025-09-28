const express = require("express");
const {
  getJobs,
  getJobById,       // ✅ Get single job
  createJob,
  getApplicants,
  createApplicant,
  deleteJob,
} = require("../controllers/talentController");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// 🧑‍💻 Jobs
router.get("/jobs", getJobs);              // 📌 Get all jobs
router.get("/jobs/:id", getJobById);       // 📌 Get single job by ID ✅
router.post("/jobs", protect, createJob);  // 📌 Create new job (startup only)
router.delete("/jobs/:id", protect, deleteJob); // 📌 Delete a job

// 📄 Applicants
router.get("/jobs/:jobId/applicants", getApplicants); // 📌 All applicants for a job
router.post("/jobs/:jobId/apply", createApplicant);   // 📌 Apply for a job

module.exports = router;
