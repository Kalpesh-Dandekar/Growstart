const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

// Route imports
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const collaborationRoutes = require("./routes/collaborationRoutes");

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json()); // Parse JSON requests
app.use(cors({ origin: "*" })); // Allow all origins. Restrict in production

// Routes
app.use("/api/auth", authRoutes); // Auth routes (register, login, update email/password)
app.use("/api/profile", profileRoutes); // Profile routes (get/update profile)
app.use("/api/settings", settingsRoutes); // Settings routes (notifications, preferences)
app.use("/api/collaboration", collaborationRoutes); // Collaboration routes (potential, mine, requests)

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
