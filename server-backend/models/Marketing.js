const mongoose = require("mongoose");

// Post
const PostSchema = new mongoose.Schema({
  title: String,
  date: Date,
  platform: String,
  userId: String,
});
const PostModel = mongoose.model("Post", PostSchema);

// Campaign
const CampaignSchema = new mongoose.Schema({
  title: String,
  date: Date,
  category: String,
  userId: String,
});
const CampaignModel = mongoose.model("Campaign", CampaignSchema);

// Spotlight
const SpotlightSchema = new mongoose.Schema({
  name: String,
  tagline: String,
  userId: String,
  status: { type: String, enum: ["Pending", "Approved"], default: "Pending" },
});
const SpotlightModel = mongoose.model("Spotlight", SpotlightSchema);

module.exports = { PostModel, CampaignModel, SpotlightModel };
