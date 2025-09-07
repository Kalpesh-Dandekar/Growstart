const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    username: {
      type: String,
      required: true,
      trim: true,
    },
    startupName: {
      type: String,
      required: true,
      trim: true,
    },
    description: { type: String },
    website: { type: String },
    socialLinks: {
      type: Map,
      of: String, // e.g., { twitter: "...", linkedin: "..." }
    },
    logo: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", profileSchema);
