const mongoose = require("mongoose");

const collaborationSchema = new mongoose.Schema(
  {
    requester: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["Pending", "Accepted", "Declined"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

collaborationSchema.index({ requester: 1, receiver: 1 }, { unique: true });
collaborationSchema.index({ receiver: 1, status: 1 });

module.exports =
  mongoose.models.Collaboration ||
  mongoose.model("Collaboration", collaborationSchema);
