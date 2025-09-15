const Collaboration = require("../models/Collaboration");
const User = require("../models/user");

// ✅ Send a collaboration request
exports.sendRequest = async (req, res) => {
  try {
    const { collaboratorId } = req.body;
    const requesterId = req.user.id;

    // Prevent sending request to self
    if (requesterId === collaboratorId)
      return res.status(400).json({ message: "Cannot send request to yourself" });

    // Check if request already exists
    const existing = await Collaboration.findOne({
      requester: requesterId,
      collaborator: collaboratorId,
    });

    if (existing) return res.status(400).json({ message: "Request already sent" });

    const collab = await Collaboration.create({
      requester: requesterId,
      collaborator: collaboratorId,
      status: "pending",
    });

    res.status(201).json(collab);
  } catch (err) {
    console.error("Send request error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Accept a collaboration request
exports.acceptRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const collab = await Collaboration.findById(id);
    if (!collab) return res.status(404).json({ message: "Request not found" });

    // Only collaborator can accept
    if (collab.collaborator.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    collab.status = "accepted";
    await collab.save();

    res.json(collab);
  } catch (err) {
    console.error("Accept request error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Decline a collaboration request
exports.declineRequest = async (req, res) => {
  try {
    const { id } = req.params;

    const collab = await Collaboration.findById(id);
    if (!collab) return res.status(404).json({ message: "Request not found" });

    // Only collaborator can decline
    if (collab.collaborator.toString() !== req.user.id)
      return res.status(403).json({ message: "Not authorized" });

    collab.status = "declined";
    await collab.save();

    res.json(collab);
  } catch (err) {
    console.error("Decline request error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get potential collaborators (all users except current)
exports.getPotentialCollaborators = async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user.id } }).select(
      "-password"
    );
    res.json(users);
  } catch (err) {
    console.error("Get potential collaborators error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get my collaborations
exports.getMyCollaborations = async (req, res) => {
  try {
    const collaborations = await Collaboration.find({
      $or: [
        { requester: req.user.id, status: "accepted" },
        { collaborator: req.user.id, status: "accepted" },
      ],
    })
      .populate("requester", "name startupName city field")
      .populate("collaborator", "name startupName city field");

    res.json(collaborations);
  } catch (err) {
    console.error("Get my collaborations error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get collaboration requests for current user
exports.getRequests = async (req, res) => {
  try {
    const requests = await Collaboration.find({
      collaborator: req.user.id,
      status: "pending",
    })
      .populate("requester", "name startupName city field");

    res.json(requests);
  } catch (err) {
    console.error("Get requests error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
