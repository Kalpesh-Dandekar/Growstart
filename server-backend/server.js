// server.js
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(express.json()); // parse JSON
app.use(cors({ origin: "*" })); // ⚠️ In production, restrict origin

// Try to require morgan but don't crash if not installed
let morgan;
try {
  morgan = require("morgan");
} catch (e) {
  morgan = null;
}
if (morgan && process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// Route imports
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const collaborationRoutes = require("./routes/collaborationRoutes");
const chatRoutes = require("./routes/chatRoutes");
const talentRoutes = require("./routes/talentRoutes");
const marketingRoutes = require("./routes/marketingRoutes");

// ⭐ New: Pathway Routes
const pathwayRoutes = require("./routes/pathwayRoutes");

// ⭐ New: AI Advisor Route
const aiAdvisorRoutes = require("./routes/aiAdvisor"); // <--- ADD THIS

// Mount routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/collaboration", collaborationRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/talent", talentRoutes);
app.use("/api/marketing", marketingRoutes);

// ⭐ Mount Pathway
app.use("/api/pathway", pathwayRoutes);

// ⭐ Mount AI Advisor
app.use("/api/ai", aiAdvisorRoutes); // <--- ADD THIS

// Default route
app.get("/", (req, res) => res.send("🚀 API is running..."));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Server running on port ${PORT}`)
);
