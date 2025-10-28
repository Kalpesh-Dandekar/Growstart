const jwt = require("jsonwebtoken");
const User = require("../models/user");

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id).select("-password");

      if (!user) {
        return res.status(401).json({ message: "User not found" });
      }

      req.user = {
        _id: user._id,
        email: user.email,
        role: user.role,
        username: user.username || "UnnamedUser",
        startupName: user.startupName || "Untitled Startup",
        startupField: user.startupField || "",
        location: user.location || "",
        skills: user.skills || [],
        experience: user.experience || "",
      };

      if (req.originalUrl.includes("/profile") || req.originalUrl.includes("/collaboration")) {
        if (user.role !== "startup") {
          return res.status(403).json({ message: "Access denied — startups only" });
        }
      }

      next();
    } catch (error) {
      console.error("Auth error:", error.message);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

module.exports = protect;
