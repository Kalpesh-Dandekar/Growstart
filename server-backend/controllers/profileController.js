const Profile = require("../models/Profile");

// Get logged-in user's profile
exports.getProfile = async (req, res) => {
  try {
    const profile = await Profile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(200).json({}); // empty object if no profile yet
    }
    res.json(profile);
  } catch (err) {
    console.error("Get profile error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Create or update profile
exports.saveProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user._id });

    if (!profile) {
      // Create new
      profile = new Profile({ ...req.body, user: req.user._id });
    } else {
      // Update existing
      Object.assign(profile, req.body);
    }

    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error("Save profile error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
