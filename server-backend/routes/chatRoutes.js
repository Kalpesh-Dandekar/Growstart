const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  sendMessage,
  getMessages,
  getConversations,
} = require("../controllers/chatController");

// ✅ Sidebar: list of conversations with last message
router.get("/", protect, getConversations);

// ✅ Chat window: messages with one user
router.get("/:userId", protect, getMessages);

// ✅ Send message
router.post("/send", protect, sendMessage);

module.exports = router;
