const Collaboration = require("../models/Collaboration");
const User = require("../models/user");
const Profile = require("../models/Profile");

const enrichStartupData = async (userId) => {
  if (!userId) return null;

  const user = await User.findById(userId).select(
    "username email startupName startupField location"
  );

  if (!user)
    return {
      _id: userId,
      username: "Unknown User",
      email: "N/A",
      startupName: "Unknown Startup",
      startupField: "Unknown Field",
      location: "Unknown Location",
    };

  const profile = await Profile.findOne({ user: userId });

  return {
    _id: user._id,
    username: user.username,
    email: user.email,
    startupName:
      profile?.startupName || user.startupName || user.username || "Unnamed Startup",
    startupField: profile?.industry || user.startupField || "General Industry",
    location: profile?.location || user.location || "Unknown Location",
  };
};

const getMyCollabs = async (req, res) => {
  try {
    const myId = req.user._id;
    const collabs = await Collaboration.find({
      $or: [{ requester: myId }, { receiver: myId }],
      status: { $in: ["Accepted", "Pending"] },
    }).lean();

    const enriched = await Promise.all(
      collabs.map(async (c) => {
        const otherId =
          c.requester.toString() === myId.toString() ? c.receiver : c.requester;
        const data = await enrichStartupData(otherId);
        return { ...data, status: c.status, requestId: c._id };
      })
    );

    res.setHeader("Cache-Control", "no-store");
    res.json(enriched);
  } catch (error) {
    console.error("My collabs error:", error);
    res.status(500).json({ message: "Failed to fetch collaborations" });
  }
};

const getRequests = async (req, res) => {
  try {
    const myId = req.user._id.toString();
    const allPending = await Collaboration.find({ status: "Pending" }).lean();
    const requests = allPending.filter((r) => r.receiver.toString() === myId);

    if (!requests.length) {
      res.setHeader("Cache-Control", "no-store");
      return res.json([]);
    }

    const enriched = await Promise.all(
      requests.map(async (r) => {
        const requesterData = await enrichStartupData(r.requester);
        return {
          ...requesterData,
          status: r.status,
          requestId: r._id,
          sentAt: r.createdAt,
        };
      })
    );

    res.setHeader("Cache-Control", "no-store");
    res.json(enriched);
  } catch (error) {
    console.error("Requests fetch error:", error);
    res.status(500).json({ message: "Failed to fetch requests" });
  }
};

const getPotential = async (req, res) => {
  try {
    const collabs = await Collaboration.find({
      $or: [{ requester: req.user._id }, { receiver: req.user._id }],
    }).select("requester receiver");

    const excludedIds = new Set([req.user._id.toString()]);
    collabs.forEach((c) => {
      excludedIds.add(c.requester.toString());
      excludedIds.add(c.receiver.toString());
    });

    const users = await User.find({
      _id: { $nin: [...excludedIds] },
      role: "startup",
    });

    const enriched = await Promise.all(
      users.map(async (u) => await enrichStartupData(u._id))
    );

    res.json(enriched);
  } catch (error) {
    console.error("Potential error:", error);
    res.status(500).json({ message: "Failed to fetch potential collaborators" });
  }
};

const sendRequest = async (req, res) => {
  try {
    const { receiverId } = req.body;
    const requesterId = req.user._id;

    if (!receiverId)
      return res.status(400).json({ message: "Receiver ID is required" });
    if (receiverId.toString() === requesterId.toString())
      return res
        .status(400)
        .json({ message: "You cannot send a request to yourself" });

    const existing = await Collaboration.findOne({
      $or: [
        { requester: requesterId, receiver: receiverId },
        { requester: receiverId, receiver: requesterId },
      ],
    });

    if (existing)
      return res.status(200).json({
        message:
          existing.status === "Accepted"
            ? "Already collaborating"
            : "Request already pending",
        alreadyExists: true,
      });

    const collab = await Collaboration.create({
      requester: requesterId,
      receiver: receiverId,
      status: "Pending",
    });

    res.status(201).json({
      message: "Request sent successfully",
      success: true,
      collab,
    });
  } catch (error) {
    console.error("Send request error:", error);
    res.status(500).json({ message: "Failed to send request" });
  }
};

const respondRequest = async (req, res) => {
  try {
    const { requestId, action } = req.body;

    if (!["Accepted", "Declined"].includes(action))
      return res.status(400).json({ message: "Invalid action" });

    const collab = await Collaboration.findOne({
      _id: requestId,
      receiver: req.user._id,
    });

    if (!collab) return res.status(404).json({ message: "Request not found" });

    collab.status = action;
    await collab.save();

    res.json({ message: `Request ${action.toLowerCase()}`, collab });
  } catch (error) {
    console.error("Respond request error:", error);
    res.status(500).json({ message: "Failed to update request" });
  }
};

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
    res.status(500).json({ message: "Failed to fetch stats" });
  }
};

const getRecommendedCollaborations = async (req, res) => {
  try {
    const { startupId } = req.params;
    const startup = await Profile.findById(startupId);

    if (!startup)
      return res.status(404).json({ message: "Startup not found" });

    const allProfiles = await Profile.find({ _id: { $ne: startupId } });

    const recommendations = allProfiles
      .map((p) => {
        let score = 0;
        const reasons = [];

        if (p.industry === startup.industry) {
          score += 0.4;
          reasons.push("Same Industry");
        }
        if (p.stage === startup.stage) {
          score += 0.3;
          reasons.push("Similar Stage");
        }
        if (p.location === startup.location) {
          score += 0.2;
          reasons.push("Same Location");
        }
        if (
          p.collaborationInterest &&
          p.collaborationInterest === startup.collaborationInterest
        ) {
          score += 0.1;
          reasons.push("Similar Collaboration Interest");
        }

        return {
          _id: p._id,
          profile: p,
          score,
          matchScore: (score * 100).toFixed(0) + "%",
          matchReasons: reasons,
        };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);

    res.json(recommendations);
  } catch (error) {
    console.error("Recommendation error:", error);
    res.status(500).json({ message: "Failed to fetch recommended collaborations" });
  }
};

module.exports = {
  getMyCollabs,
  getRequests,
  getPotential,
  sendRequest,
  respondRequest,
  getCollaborationStats,
  getRecommendedCollaborations,
};
