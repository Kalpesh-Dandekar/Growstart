const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  updateEmail,
  updatePassword,
} = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerUser);  // 🔹 Accepts role: freelancer | startup
router.post("/login", loginUser);

// Protected routes
router.get("/me", protect, (req, res) => {
  if (!req.user) return res.status(404).json({ message: "User not found ❌" });
  res.status(200).json({ user: req.user });
});

router.put("/update-email", protect, updateEmail);
router.put("/update-password", protect, updatePassword);

module.exports = router;
