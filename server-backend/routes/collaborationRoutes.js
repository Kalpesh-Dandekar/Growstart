const express = require("express");
const router = express.Router();
const collaborationController = require("../controllers/collaborationController");
const { protect } = require("../middleware/authMiddleware"); // ✅ Correct import

// All routes require authentication
router.use(protect);

// Send request
router.post("/request", collaborationController.sendRequest);

// Accept / Decline request
router.put("/accept/:id", collaborationController.acceptRequest);
router.put("/decline/:id", collaborationController.declineRequest);

// Get lists
router.get("/potential", collaborationController.getPotentialCollaborators);
router.get("/my", collaborationController.getMyCollaborations);
router.get("/requests", collaborationController.getRequests);

module.exports = router;
