const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");  // ✅ fixed import

const {
  getPotential,
  getMyCollabs,
  getRequests,
  sendRequest,
  respondRequest,
} = require("../controllers/collaborationController");

router.get("/potential", protect, getPotential);
router.get("/my", protect, getMyCollabs);
router.get("/requests", protect, getRequests);
router.post("/send", protect, sendRequest);
router.put("/respond", protect, respondRequest);

module.exports = router;
