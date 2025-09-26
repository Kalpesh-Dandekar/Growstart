const express = require("express");
const {
  addPost,
  getPosts,
  addCampaign,
  getCampaigns,
  addSpotlight,
  getSpotlights,
  getDashboard,
} = require("../controllers/marketingController");

const router = express.Router();

// Posts
router.post("/posts", addPost);
router.get("/posts/:userId", getPosts);

// Campaigns
router.post("/campaigns", addCampaign);
router.get("/campaigns/:userId", getCampaigns);

// Spotlight
router.post("/spotlight", addSpotlight);
router.get("/spotlight/:userId", getSpotlights);

// Dashboard
router.get("/dashboard/:userId", getDashboard);

module.exports = router;
