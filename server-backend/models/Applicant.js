const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema(
  {
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    portfolio: { type: String },
    experience: { type: String },
    expectedSalary: { type: String },
    coverLetter: { type: String },
    resumeUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.models.Applicant || mongoose.model("Applicant", applicantSchema);
