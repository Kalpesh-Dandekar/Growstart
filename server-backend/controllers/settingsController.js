const bcrypt = require("bcryptjs");
const User = require("../models/user");

// Update email
const updateEmail = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    const user = await User.findById(req.user._id);
    user.email = email;
    await user.save();

    res.status(200).json({ message: "Email updated successfully ✅", email: user.email });
  } catch (error) {
    console.error("Update email error:", error);
    res.status(500).json({ message: "Server error ⚠️" });
  }
};

// Update password
const updatePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword)
      return res.status(400).json({ message: "Both passwords are required" });

    const user = await User.findById(req.user._id);

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Current password is incorrect ❌" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);
    await user.save();

    res.status(200).json({ message: "Password updated successfully ✅" });
  } catch (error) {
    console.error("Update password error:", error);
    res.status(500).json({ message: "Server error ⚠️" });
  }
};

module.exports = { updateEmail, updatePassword };
