const Job = require("../models/Job");

/* -------------------------------------------------------
   📌 Get All Jobs
------------------------------------------------------- */
const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    console.error("❌ getJobs error:", err);
    res.status(500).json({ message: "Failed to fetch jobs ❌" });
  }
};

/* -------------------------------------------------------
   📌 Get a Single Job by ID
------------------------------------------------------- */
const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: "Job not found ❌" });
    res.status(200).json(job);
  } catch (err) {
    console.error("❌ getJobById error:", err);
    res.status(500).json({ message: "Failed to fetch job ❌" });
  }
};

/* -------------------------------------------------------
   📌 Post a New Job
------------------------------------------------------- */
const createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      postedBy: req.user?._id || null, // 👈 Optional
      startup: req.user?.startupName || req.body.startup || "Unknown Startup", // ✅ Always set startup name
    });
    res.status(201).json(job);
  } catch (err) {
    console.error("❌ createJob error:", err);
    res.status(500).json({ message: "Failed to create job ❌" });
  }
};

/* -------------------------------------------------------
   📌 Get All Applicants for a Specific Job
------------------------------------------------------- */
const getApplicants = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: "Job not found ❌" });

    // ✅ Return empty array if none
    res.status(200).json(job.applicants || []);
  } catch (err) {
    console.error("❌ getApplicants error:", err);
    res.status(500).json({ message: "Failed to fetch applicants ❌" });
  }
};

/* -------------------------------------------------------
   📌 Apply for a Job
------------------------------------------------------- */
const createApplicant = async (req, res) => {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found ❌" });

    // ✅ Ensure applicant fields exist
    const newApplicant = {
      name: req.body.name || "Anonymous",
      email: req.body.email || "N/A",
      phone: req.body.phone || "N/A",
      portfolio: req.body.portfolio || "",
      experience: req.body.experience || "Not provided",
      expectedSalary: req.body.expectedSalary || "Not specified",
      coverLetter: req.body.coverLetter || "",
      resume: req.file?.filename || req.body.resume || "",
      appliedAt: new Date(),
    };

    job.applicants.push(newApplicant);
    await job.save();

    res.status(201).json({
      message: "✅ Application submitted successfully",
      applicant: newApplicant,
    });
  } catch (err) {
    console.error("❌ createApplicant error:", err);
    res.status(500).json({ message: "Failed to submit application ❌" });
  }
};

/* -------------------------------------------------------
   📌 Delete a Job
------------------------------------------------------- */
const deleteJob = async (req, res) => {
  try {
    const deleted = await Job.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Job not found ❌" });

    res.status(200).json({ message: "Job deleted ✅" });
  } catch (err) {
    console.error("❌ deleteJob error:", err);
    res.status(500).json({ message: "Failed to delete job ❌" });
  }
};

module.exports = {
  getJobs,
  getJobById,
  createJob,
  getApplicants,
  createApplicant,
  deleteJob,
};
