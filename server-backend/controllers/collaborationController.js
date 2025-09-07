const User = require("../models/User");
const Collaboration = require("../models/Collaboration");

// Get potential collaborators
const getPotentialCollaborators = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Find users in the same field but exclude current user
    const collaborators = await User.find({
      _id: { $ne: user._id },
      startupField: user.startupField,
    }).select("username startupName location startupField");

    res.status(200).json({ collaborators });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get my collaborations
const getMyCollaborations = async (req, res) => {
  try {
    const collaborations = await Collaboration.find({
      $or: [{ requester: req.user._id }, { collaborator: req.user._id }],
      status: "accepted",
    })
      .populate("requester", "username startupName location startupField")
      .populate("collaborator", "username startupName location startupField");

    // Map collaborations to show the other collaborator info
    const mapped = collaborations.map((c) => {
      const other =
        c.requester._id.toString() === req.user._id.toString()
          ? c.collaborator
          : c.requester;
      return other;
    });

    res.status(200).json({ collaborations: mapped });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Request collaboration
const requestCollaboration = async (req, res) => {
  try {
    const { collaboratorId } = req.body;
    if (!collaboratorId) return res.status(400).json({ message: "Collaborator ID required" });

    // Prevent duplicate requests
    const existing = await Collaboration.findOne({
      requester: req.user._id,
      collaborator: collaboratorId,
    });
    if (existing) return res.status(400).json({ message: "Request already sent" });

    const collaboration = new Collaboration({
      requester: req.user._id,
      collaborator: collaboratorId,
      status: "pending",
    });
    await collaboration.save();

    res.status(201).json({ message: "Collaboration request sent" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getPotentialCollaborators,
  getMyCollaborations,
  requestCollaboration,
};
