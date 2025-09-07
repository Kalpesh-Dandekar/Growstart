const mongoose = require("mongoose");

const CollaborationRequestSchema = new mongoose.Schema(
  {
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["Pending", "Accepted", "Declined"], default: "Pending" },
    message: { type: String, default: "" }, // optional message
  },
  { timestamps: true }
);

module.exports = mongoose.model("CollaborationRequest", CollaborationRequestSchema);
