const express = require("express");
const router = express.Router();

// Import controllers
const {
  registerUser,
  loginUser,
  updateEmail,
  updatePassword,
} = require("../controllers/authController");

// Import protect middleware
const { protect } = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected routes
router.get("/me", protect, (req, res) => {
  // req.user is set by the protect middleware
  if (!req.user) return res.status(404).json({ message: "User not found ❌" });
  res.status(200).json({ user: req.user });
});

router.put("/update-email", protect, updateEmail);
router.put("/update-password", protect, updatePassword);

module.exports = router;
