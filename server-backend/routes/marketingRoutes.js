const express = require("express");
const protect = require("../middleware/authMiddleware");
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

// ✅ All routes are now protected and use JWT (req.user)
router.post("/posts", protect, addPost);
router.get("/posts", protect, getPosts);

router.post("/campaigns", protect, addCampaign);
router.get("/campaigns", protect, getCampaigns);

router.post("/spotlight", protect, addSpotlight);
router.get("/spotlight", protect, getSpotlights);

router.get("/dashboard", protect, getDashboard);

module.exports = router;
