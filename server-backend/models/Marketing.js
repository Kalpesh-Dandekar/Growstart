const mongoose = require("mongoose");

// 📌 Post Schema
const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: Date, required: true },
    platform: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

PostSchema.index({ userId: 1, date: 1, createdAt: -1 });
const PostModel = mongoose.model("Post", PostSchema);

// 📌 Campaign Schema
const CampaignSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: Date, required: true },
    category: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

CampaignSchema.index({ userId: 1, date: 1, createdAt: -1 });
const CampaignModel = mongoose.model("Campaign", CampaignSchema);

// 📌 Spotlight Schema
const SpotlightSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    tagline: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: { type: String, enum: ["Pending", "Approved"], default: "Pending" },
  },
  { timestamps: true }
);

SpotlightSchema.index({ userId: 1, createdAt: -1 });
const SpotlightModel = mongoose.model("Spotlight", SpotlightSchema);

module.exports = { PostModel, CampaignModel, SpotlightModel };
