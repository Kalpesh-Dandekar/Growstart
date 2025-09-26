const { PostModel, CampaignModel, SpotlightModel } = require("../models/Marketing");

// 📌 Posts
const addPost = async (req, res) => {
  const post = new PostModel(req.body);
  await post.save();
  res.json({ success: true, post });
};

const getPosts = async (req, res) => {
  const posts = await PostModel.find({ userId: req.params.userId });
  res.json(posts);
};

// 📌 Campaigns
const addCampaign = async (req, res) => {
  const campaign = new CampaignModel(req.body);
  await campaign.save();
  res.json({ success: true, campaign });
};

const getCampaigns = async (req, res) => {
  const campaigns = await CampaignModel.find({ userId: req.params.userId });
  res.json(campaigns);
};

// 📌 Spotlight
const addSpotlight = async (req, res) => {
  const spotlight = new SpotlightModel(req.body);
  await spotlight.save();
  res.json({ success: true, spotlight });
};

const getSpotlights = async (req, res) => {
  const spotlightApps = await SpotlightModel.find({ userId: req.params.userId });
  res.json(spotlightApps);
};

// 📌 Dashboard
const getDashboard = async (req, res) => {
  const [posts, campaigns, spotlights] = await Promise.all([
    PostModel.find({ userId: req.params.userId }),
    CampaignModel.find({ userId: req.params.userId }),
    SpotlightModel.find({ userId: req.params.userId }),
  ]);

  res.json({
    postsCount: posts.length,
    campaignsCount: campaigns.length,
    spotlightCount: spotlights.length,
    recentActivity: [
      posts[posts.length - 1]?.title || "No posts",
      campaigns[campaigns.length - 1]?.title || "No campaigns",
      spotlights[spotlights.length - 1]?.name || "No spotlight",
    ],
  });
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