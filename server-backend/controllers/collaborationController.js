const Collaboration = require("../models/Collaboration");
const User = require("../models/user");

// ✅ Get my collaborations (Pending + Accepted)
const getMyCollabs = async (req, res) => {
  try {
    const collabs = await Collaboration.find({
      $or: [{ requester: req.user._id }, { receiver: req.user._id }],
    })
      .populate("requester", "username startupName startupField location email")
      .populate("receiver", "username startupName startupField location email");

    res.json(collabs);
  } catch (error) {
    console.error("My collabs error:", error);
    res.status(500).json({ message: "Failed to fetch collaborations ❌" });
  }
};

// ✅ Get collaboration requests (only pending ones)
const getRequests = async (req, res) => {
  try {
    const requests = await Collaboration.find({
      receiver: req.user._id,
      status: "Pending",
    }).populate("requester", "username startupName startupField location email");

    res.json(requests);
  } catch (error) {
    console.error("Requests error:", error);
    res.status(500).json({ message: "Failed to fetch requests ❌" });
  }
};

// ✅ Get potential collaborators (exclude existing ones and self)
const getPotential = async (req, res) => {
  try {
    const collabUsers = await Collaboration.find({
      $or: [{ requester: req.user._id }, { receiver: req.user._id }],
    }).select("requester receiver");

    const excludedIds = new Set([req.user._id.toString()]);
    collabUsers.forEach((c) => {
      excludedIds.add(c.requester.toString());
      excludedIds.add(c.receiver.toString());
    });

    const potential = await User.find({ _id: { $nin: [...excludedIds] } }).select(
      "username startupName startupField location email"
    );

    res.json(potential);
  } catch (error) {
    console.error("Potential error:", error);
    res.status(500).json({ message: "Failed to fetch potential collaborators ❌" });
  }
};

// ✅ Send collaboration request (duplicate-safe)
const sendRequest = async (req, res) => {
  try {
    const { receiverId } = req.body;
    const requesterId = req.user._id;

    if (!receiverId) {
      return res.status(400).json({ message: "Receiver ID is required ❌" });
    }

    if (receiverId.toString() === requesterId.toString()) {
      return res.status(400).json({ message: "You cannot send a request to yourself ❌" });
    }

    // Check for existing collaboration (both directions)
    const existing = await Collaboration.findOne({
      $or: [
        { requester: requesterId, receiver: receiverId },
        { requester: receiverId, receiver: requesterId },
      ],
    });

    if (existing) {
      if (existing.status === "Pending") {
        return res.status(400).json({ message: "Request already pending ✅" });
      } else if (existing.status === "Accepted") {
        return res.status(400).json({ message: "You are already collaborating ✅" });
      }
    }

    const collab = await Collaboration.create({
      requester: requesterId,
      receiver: receiverId,
      status: "Pending",
    });

    return res.status(201).json({
      message: "Collaboration request sent successfully ✅",
      collab,
    });
  } catch (error) {
    console.error("Send request error:", error);
    res.status(500).json({ message: "Failed to send request ❌" });
  }
};

// ✅ Respond to collaboration request (accept/decline)
const respondRequest = async (req, res) => {
  try {
    const { requestId, action } = req.body;

    if (!["Accepted", "Declined"].includes(action)) {
      return res.status(400).json({ message: "Invalid action ❌" });
    }

    const collab = await Collaboration.findOne({
      _id: requestId,
      receiver: req.user._id,
    });

    if (!collab) {
      return res.status(404).json({ message: "Request not found ❌" });
    }

    collab.status = action;
    await collab.save();

    return res.json({ message: `Request ${action.toLowerCase()} ✅`, collab });
  } catch (error) {
    console.error("Respond request error:", error);
    res.status(500).json({ message: "Failed to update request ❌" });
  }
};

// ✅ NEW: Collaboration Stats (for Dashboard)
const getCollaborationStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const active = await Collaboration.countDocuments({
      $or: [{ requester: userId }, { receiver: userId }],
      status: "Accepted",
    });

    const pending = await Collaboration.countDocuments({
      receiver: userId,
      status: "Pending",
    });

    const total = await Collaboration.countDocuments({
      $or: [{ requester: userId }, { receiver: userId }],
    });

    res.json({ active, pending, total });
  } catch (error) {
    console.error("Stats error:", error);
    res.status(500).json({ message: "Failed to fetch collaboration stats ❌" });
  }
};

module.exports = {
  getMyCollabs,
  getRequests,
  getPotential,
  sendRequest,
  respondRequest,
  getCollaborationStats,
};
