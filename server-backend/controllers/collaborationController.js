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

// ✅ Get collaboration requests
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

// ✅ Get potential collaborators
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

// ✅ Send request
const sendRequest = async (req, res) => {
  try {
    const { receiverId } = req.body;

    const exists = await Collaboration.findOne({
      requester: req.user._id,
      receiver: receiverId,
    });

    if (exists) return res.status(400).json({ message: "Request already sent ❌" });

    const collab = await Collaboration.create({
      requester: req.user._id,
      receiver: receiverId,
    });

    res.status(201).json(collab);
  } catch (error) {
    console.error("Send request error:", error);
    res.status(500).json({ message: "Failed to send request ❌" });
  }
};

// ✅ Respond to request
const respondRequest = async (req, res) => {
  try {
    const { requestId, action } = req.body;

    const collab = await Collaboration.findOne({
      _id: requestId,
      receiver: req.user._id,
    });

    if (!collab) return res.status(404).json({ message: "Request not found ❌" });

    collab.status = action;
    await collab.save();

    res.json({ message: `Request ${action.toLowerCase()} ✅`, collab });
  } catch (error) {
    console.error("Respond request error:", error);
    res.status(500).json({ message: "Failed to update request ❌" });
  }
};

module.exports = {
  getMyCollabs,
  getRequests,
  getPotential,
  sendRequest,
  respondRequest,
};
