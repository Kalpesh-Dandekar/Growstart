const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { updateEmail, updatePassword } = require("../controllers/settingsController");

router.put("/email", protect, updateEmail);
router.put("/password", protect, updatePassword);

module.exports = router;
