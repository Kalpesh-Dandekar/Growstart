// models/Applicant.js
const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    title: { type: String, required: true },
    skills: [{ type: String, required: true }],
    experience: { type: String }, // e.g., "3y"
    rate: { type: String },       // e.g., "$25/hr"
    verified: { type: Boolean, default: false },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // link applicant to registered user
  },
  { timestamps: true }
);

module.exports = mongoose.models.Applicant || mongoose.model("Applicant", applicantSchema);
