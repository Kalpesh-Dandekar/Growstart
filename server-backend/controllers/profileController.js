const Profile = require("../models/Profile");

// 📤 Get logged-in user's profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) return res.status(200).json({});
    res.json(profile);
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 📥 Create or update profile
exports.saveProfile = async (req, res) => {
  try {
    console.log("Incoming profile body:", req.body);

    const {
      username,
      founderName,
      contactEmail,
      contactPhone,
      startupName,
      description,
      website,
      socialLinks,
      logo,
      industry,
      location,
      foundedYear,
      teamSize,
      stage,
      milestones,
    } = req.body;

    const profileData = {
      username,
      founderName,
      contactEmail,
      contactPhone,
      startupName,
      description,
      website,
      socialLinks: socialLinks || {},
      logo,
      industry,
      location,
      foundedYear,
      teamSize,
      stage: stage && stage.trim() !== "" ? stage : "Idea", // ✅ FIXED
      milestones: Array.isArray(milestones) ? milestones : [],
    };

    let profile = await Profile.findOne({ user: req.user._id });

    if (!profile) {
      profile = new Profile({ ...profileData, user: req.user._id });
    } else {
      Object.assign(profile, profileData);
    }

    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error("Save profile error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
