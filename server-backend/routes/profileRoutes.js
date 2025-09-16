const express = require("express");
const router = express.Router();

const { saveProfile, getProfile } = require("../controllers/profileController");
const protect = require("../middleware/authMiddleware");  // ✅ fixed import

router.get("/", protect, getProfile);
router.post("/", protect, saveProfile);

module.exports = router;
