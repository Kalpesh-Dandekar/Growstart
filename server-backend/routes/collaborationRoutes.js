const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

// ✅ Import all controllers properly
const {
  getPotential,
  getMyCollabs,
  getRequests,
  sendRequest,
  respondRequest,
  getCollaborationStats,
} = require("../controllers/collaborationController");

// ✅ Collaboration routes
router.get("/potential", protect, getPotential);
router.get("/my", protect, getMyCollabs);
router.get("/requests", protect, getRequests);
router.post("/send", protect, sendRequest);
router.put("/respond", protect, respondRequest);

// ✅ Stats route — ensure this is last and uses correct function
router.get("/stats", protect, getCollaborationStats);

module.exports = router;
