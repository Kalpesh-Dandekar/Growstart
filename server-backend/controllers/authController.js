const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

const registerUser = async (req, res) => {
  try {
    const {
      username,
      email,
      password,
      role,
      startupName,
      location,
      startupField,
      skills,
      experience,
      rate,
    } = req.body;

    if (!role || !["freelancer", "startup"].includes(role)) {
      return res.status(400).json({ message: "Role must be freelancer or startup" });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role,
      startupName: role === "startup" ? startupName : undefined,
      location: role === "startup" ? location : undefined,
      startupField: role === "startup" ? startupField : undefined,
      skills: role === "freelancer" ? skills : undefined,
      experience: role === "freelancer" ? experience : undefined,
      rate: role === "freelancer" ? rate : undefined,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      token: generateToken(newUser._id, newUser.role),
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password, startupName } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (user.role === "startup") {
      if (!startupName) {
        return res.status(400).json({ message: "Startup name is required" });
      }
      if (user.startupName?.toLowerCase().trim() !== startupName.toLowerCase().trim()) {
        return res.status(400).json({ message: "Startup name does not match" });
      }
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.status(200).json({
      message: "Login successful",
      token: generateToken(user._id, user.role),
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        startupName: user.startupName,
        startupField: user.startupField,
        skills: user.skills,
        experience: user.experience,
        rate: user.rate,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const updateEmail = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { email } = req.body;
    if (!email) return res.status(400).json({ message: "Email is required" });

    user.email = email;
    await user.save();

    res.status(200).json({ message: "Email updated successfully", email: user.email });
  } catch (error) {
    console.error("Update email error:", error);
    res.status(500).json({ message: "Failed to update email" });
  }
};

const updatePassword = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword)
      return res.status(400).json({ message: "Old and new password required" });

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) return res.status(400).json({ message: "Old password is incorrect" });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(newPassword, salt);

    await user.save();

    res.status(200).json({ message: "Password updated successfully" });
  } catch (error) {
    console.error("Update password error:", error);
    res.status(500).json({ message: "Failed to update password" });
  }
};

module.exports = {
  registerUser,
  loginUser,
  updateEmail,
  updatePassword,
};
