const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    // 🔹 Role: freelancer or startup
    role: {
      type: String,
      enum: ["freelancer", "startup"],
      required: true,
    },

    // 🔹 Startup-specific fields (only required if role = "startup")
    startupName: { type: String },
    location: { type: String },
    startupField: { type: String },

    // 🔹 Freelancer-specific fields (only required if role = "freelancer")
    skills: [{ type: String }],
    experience: { type: String },
    rate: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
