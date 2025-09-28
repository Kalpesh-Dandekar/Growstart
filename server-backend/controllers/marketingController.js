const { PostModel, CampaignModel, SpotlightModel } = require("../models/Marketing");

// ✅ Add Post
const addPost = async (req, res) => {
  try {
    const post = new PostModel({ ...req.body, userId: req.user._id });
    await post.save();
    res.json({ success: true, post });
  } catch (e) {
    console.error("addPost error:", e);
    res.status(500).json({ message: "Failed to add post" });
  }
};

// ✅ Get Posts
const getPosts = async (req, res) => {
  try {
    const posts = await PostModel.find({ userId: req.user._id }).sort({ date: 1 });
    res.json(posts);
  } catch (e) {
    console.error("getPosts error:", e);
    res.status(500).json({ message: "Failed to fetch posts" });
  }
};

// ✅ Add Campaign
const addCampaign = async (req, res) => {
  try {
    const campaign = new CampaignModel({ ...req.body, userId: req.user._id });
    await campaign.save();
    res.json({ success: true, campaign });
  } catch (e) {
    console.error("addCampaign error:", e);
    res.status(500).json({ message: "Failed to add campaign" });
  }
};

// ✅ Get Campaigns
const getCampaigns = async (req, res) => {
  try {
    const campaigns = await CampaignModel.find({ userId: req.user._id }).sort({ date: 1 });
    res.json(campaigns);
  } catch (e) {
    console.error("getCampaigns error:", e);
    res.status(500).json({ message: "Failed to fetch campaigns" });
  }
};

// ✅ Add Spotlight
const addSpotlight = async (req, res) => {
  try {
    const spotlight = new SpotlightModel({ ...req.body, userId: req.user._id });
    await spotlight.save();
    res.json({ success: true, spotlight });
  } catch (e) {
    console.error("addSpotlight error:", e);
    res.status(500).json({ message: "Failed to add spotlight" });
  }
};

// ✅ Get Spotlights
const getSpotlights = async (req, res) => {
  try {
    const spotlightApps = await SpotlightModel.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(spotlightApps);
  } catch (e) {
    console.error("getSpotlights error:", e);
    res.status(500).json({ message: "Failed to fetch spotlight apps" });
  }
};

// ✅ Dashboard
const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;
    const [posts, campaigns, spotlights] = await Promise.all([
      PostModel.find({ userId }).sort({ createdAt: -1 }),
      CampaignModel.find({ userId }).sort({ createdAt: -1 }),
      SpotlightModel.find({ userId }).sort({ createdAt: -1 }),
    ]);

    res.json({
      postsCount: posts.length,
      campaignsCount: campaigns.length,
      spotlightCount: spotlights.length,
      recentActivity: [
        posts[0]?.title || "No posts",
        campaigns[0]?.title || "No campaigns",
        spotlights[0]?.name || "No spotlight",
      ],
    });
  } catch (e) {
    console.error("getDashboard error:", e);
    res.status(500).json({ message: "Failed to fetch dashboard" });
  }
};

module.exports = {
  addPost,
  getPosts,
  addCampaign,
  getCampaigns,
  addSpotlight,
  getSpotlights,
  getDashboard,
};
