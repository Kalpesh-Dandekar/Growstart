const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["freelancer", "startup"],
      required: true,
    },
    startupName: { type: String },
    location: { type: String },
    startupField: { type: String },
    skills: [{ type: String }],
    experience: { type: String },
    rate: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.models.User || mongoose.model("User", userSchema);
