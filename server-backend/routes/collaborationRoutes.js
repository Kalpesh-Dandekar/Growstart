const express = require("express");
const router = express.Router();
const {
  getPotentialCollaborators,
  getMyCollaborations,
  requestCollaboration,
} = require("../controllers/collaborationController");

const { protect } = require("../middleware/authMiddleware");

// Protected routes
router.get("/potential", protect, getPotentialCollaborators);
router.get("/mine", protect, getMyCollaborations);
router.post("/request", protect, requestCollaboration);

module.exports = router;
