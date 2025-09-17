const Message = require("../models/Message");
const User = require("../models/user");

// ✅ Send a message
const sendMessage = async (req, res) => {
  try {
    const { receiverId, content } = req.body;

    if (!receiverId || !content) {
      return res.status(400).json({ message: "Receiver and content required ❌" });
    }

    const newMessage = await Message.create({
      sender: req.user._id,
      receiver: receiverId,
      content,
    });

    const populated = await newMessage.populate("sender", "username");
    res.status(201).json(populated);
  } catch (error) {
    console.error("Send message error:", error);
    res.status(500).json({ message: "Failed to send message ❌" });
  }
};

// ✅ Get chat messages with a specific user
const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;

    const messages = await Message.find({
      $or: [
        { sender: req.user._id, receiver: userId },
        { sender: userId, receiver: req.user._id },
      ],
    })
      .sort({ createdAt: 1 })
      .populate("sender", "username")
      .populate("receiver", "username");

    res.json(messages);
  } catch (error) {
    console.error("Get messages error:", error);
    res.status(500).json({ message: "Failed to fetch messages ❌" });
  }
};

// ✅ Get all conversations with last message
const getConversations = async (req, res) => {
  try {
    const userId = req.user._id;

    // Find all messages involving the user
    const messages = await Message.aggregate([
      {
        $match: {
          $or: [{ sender: userId }, { receiver: userId }],
        },
      },
      { $sort: { createdAt: -1 } }, // newest first
      {
        $group: {
          _id: {
            $cond: [
              { $eq: ["$sender", userId] },
              "$receiver",
              "$sender",
            ],
          },
          lastMessage: { $first: "$$ROOT" },
        },
      },
    ]);

    // Populate user info for each conversation
    const results = await Promise.all(
      messages.map(async (m) => {
        const user = await User.findById(m._id).select(
          "username startupName startupField location"
        );
        return {
          user,
          lastMessage: {
            content: m.lastMessage.content,
            createdAt: m.lastMessage.createdAt,
          },
        };
      })
    );

    res.json(results);
  } catch (error) {
    console.error("Get conversations error:", error);
    res.status(500).json({ message: "Failed to fetch conversations ❌" });
  }
};

module.exports = { sendMessage, getMessages, getConversations };
