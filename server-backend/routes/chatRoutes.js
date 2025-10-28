const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const {
  sendMessage,
  getMessages,
  getConversations,
} = require("../controllers/chatController");

router.get("/", protect, getConversations);
router.get("/:userId", protect, getMessages);
router.post("/send", protect, sendMessage);

module.exports = router;
