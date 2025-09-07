const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  startupName: { type: String, required: true },
  location: { type: String, required: true },
  startupField: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
