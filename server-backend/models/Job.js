// models/Job.js
const mongoose = require("mongoose");

// 📄 Applicant sub-schema (embedded inside Job)
const applicantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    portfolio: { type: String },
    experience: { type: String },
    expectedSalary: { type: String },
    coverLetter: { type: String },
    resume: { type: String }, // filename or URL of uploaded resume
  },
  { timestamps: true }
);

// 📦 Job schema
const jobSchema = new mongoose.Schema(
  {
    startup: { type: String, required: true }, // Startup name
    title: { type: String, required: true },
    type: { type: String, default: "Full-time" }, // Full-time, Part-time, Internship
    location: { type: String, required: true },
    salary: { type: String },
    deadline: { type: String },
    skills: [{ type: String }],
    criteria: { type: String },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // startup user reference
    applicants: [applicantSchema], // Embedded applicants list
  },
  { timestamps: true }
);

// ✅ Index for faster queries (recommended)
jobSchema.index({ title: 1, location: 1 });

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
