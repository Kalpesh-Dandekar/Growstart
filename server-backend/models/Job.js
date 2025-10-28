const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    portfolio: { type: String },
    experience: { type: String },
    expectedSalary: { type: String },
    coverLetter: { type: String },
    resume: { type: String },
  },
  { timestamps: true }
);

const jobSchema = new mongoose.Schema(
  {
    startup: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, default: "Full-time" },
    location: { type: String, required: true },
    salary: { type: String },
    deadline: { type: String },
    skills: [{ type: String }],
    criteria: { type: String },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    applicants: [applicantSchema],
  },
  { timestamps: true }
);

jobSchema.index({ title: 1, location: 1 });

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
