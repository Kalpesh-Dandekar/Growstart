const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Helper: Generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @desc    Register User
const registerUser = async (req, res) => {
  try {
    const { username, email, password, startupName, location, startupField } = req.body;

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      startupName,
      location,
      startupField,
    });

    await newUser.save();

    res.status(201).json({ message: "User registered successfully ✅" });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error ⚠️" });
  }
};

// @desc    Login User
const loginUser = async (req, res) => {
  try {
    const { username, startupName, password } = req.body;

    const user = await User.findOne({ username, startupName });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials ❌" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials ❌" });
    }

    res.status(200).json({
      message: "Login successful ✅",
      token: generateToken(user._id),
      user: {
        id: user._id,
        username: user.username,
        startupName: user.startupName,
        email: user.email,
        location: user.location,
        startupField: user.startupField,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error ⚠️" });
  }
};

// @desc    Update Email
const updateEmail = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found ❌" });

    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required ❌" });

    user.email = email;
    await user.save();

    res.status(200).json({ message: "Email updated successfully ✅", email: user.email });
  } catch (error) {
    console.error("Update email error:", error);
    res.status(500).json({ message: "Failed to update email ❌" });
  }
};

// @desc    Update Password
const updatePassword = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found ❌" });

    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword)
      return res.status(400).json({ message: "Old and new password required ❌" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect ❌" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.status(200).json({ message: "Password updated successfully ✅" });
  } catch (error) {
    console.error("Update password error:", error);
    res.status(500).json({ message: "Failed to update password ❌" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  updateEmail,
  updatePassword,
};
