const mongoose = require("mongoose");

const collaborationSchema = new mongoose.Schema(
  {
    requester: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Accepted", "Declined"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

// ✅ Create a unique index to prevent duplicate requests (in any direction)
collaborationSchema.index(
  { requester: 1, receiver: 1 },
  { unique: true }
);

module.exports =
  mongoose.models.Collaboration ||
  mongoose.model("Collaboration", collaborationSchema);
