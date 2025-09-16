const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");  // ✅ default import
const { updateEmail, updatePassword } = require("../controllers/settingsController");

// Update email
router.put("/email", protect, updateEmail);

// Update password
router.put("/password", protect, updatePassword);

module.exports = router;
