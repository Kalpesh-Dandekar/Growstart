// models/Job.js
const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    startup: { type: String, required: true },
    title: { type: String, required: true },
    skills: [{ type: String, required: true }],
    criteria: { type: String },
    salary: { type: String },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // startup posting job
  },
  { timestamps: true }
);

module.exports = mongoose.models.Job || mongoose.model("Job", jobSchema);
