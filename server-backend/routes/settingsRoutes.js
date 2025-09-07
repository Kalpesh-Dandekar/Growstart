const express = require("express");
const { protect } = require("../middleware/authMiddleware");
const { updateEmail, updatePassword } = require("../controllers/settingsController");
const router = express.Router();

// Update email
router.put("/email", protect, updateEmail);

// Update password
router.put("/password", protect, updatePassword);

module.exports = router;
