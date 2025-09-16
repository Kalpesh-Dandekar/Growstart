const Collaboration = require("../models/Collaboration");
const User = require("../models/user");

// @desc Get potential collaborators (exclude myself + existing collabs/requests)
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
      "username startupName location startupField"
    );

    res.json(potential);
  } catch (error) {
    console.error("Potential error:", error);
    res.status(500).json({ message: "Failed to fetch potential collaborators ❌" });
  }
};

// @desc Get my collaborations (Accepted)
const getMyCollabs = async (req, res) => {
  try {
    const collabs = await Collaboration.find({
      $or: [{ requester: req.user._id }, { receiver: req.user._id }],
      status: "Accepted",
    })
      .populate("requester", "username startupName location startupField")
      .populate("receiver", "username startupName location startupField");

    res.json(collabs);
  } catch (error) {
    console.error("My collabs error:", error);
    res.status(500).json({ message: "Failed to fetch collaborations ❌" });
  }
};

// @desc Get collaboration requests (Pending, where I am receiver)
const getRequests = async (req, res) => {
  try {
    const requests = await Collaboration.find({
      receiver: req.user._id,
      status: "Pending",
    }).populate("requester", "username startupName location startupField");

    res.json(requests);
  } catch (error) {
    console.error("Requests error:", error);
    res.status(500).json({ message: "Failed to fetch requests ❌" });
  }
};

// @desc Send collaboration request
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

// @desc Accept or Decline a request
const respondRequest = async (req, res) => {
  try {
    const { requestId, action } = req.body; // action = "Accepted" or "Declined"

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
  getPotential,
  getMyCollabs,
  getRequests,
  sendRequest,
  respondRequest, // ✅ consistent export
};
