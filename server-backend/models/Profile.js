const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    username: { type: String, required: true, trim: true },
    founderName: { type: String, trim: true },
    contactEmail: { type: String, trim: true },
    contactPhone: { type: String, trim: true },
    startupName: { type: String, required: true, trim: true },
    description: { type: String },
    website: { type: String },
    socialLinks: { type: Map, of: String },
    logo: { type: String },
    industry: { type: String, trim: true },
    location: { type: String, trim: true },
    foundedYear: { type: String, trim: true },
    teamSize: { type: String, trim: true },
    stage: {
      type: String,
      enum: ["Idea", "MVP", "Growth", "Scaling", "Established"],
      default: "Idea",
    },
    rawMaterials: [{ type: String, trim: true }],
    goals: [{ type: String, trim: true }],
    collaborationInterest: { type: String, trim: true, default: "Other" },
    milestones: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
