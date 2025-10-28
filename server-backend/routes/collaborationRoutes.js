const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  getPotential,
  getMyCollabs,
  getRequests,
  sendRequest,
  respondRequest,
  getCollaborationStats,
  getRecommendedCollaborations,
} = require("../controllers/collaborationController");

router.get("/potential", protect, getPotential);
router.get("/my", protect, getMyCollabs);
router.get("/requests", protect, getRequests);
router.post("/send", protect, sendRequest);
router.put("/respond", protect, respondRequest);
router.get("/stats", protect, getCollaborationStats);
router.get(
  "/recommendations/:startupId",
  protect,
  (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.startupId)) {
      return res.status(400).json({ message: "Invalid Startup ID" });
    }
    next();
  },
  getRecommendedCollaborations
);

module.exports = router;
