const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors({ origin: "*" }));

let morgan;
try {
  morgan = require("morgan");
} catch (e) {
  morgan = null;
}
if (morgan && process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const collaborationRoutes = require("./routes/collaborationRoutes");
const chatRoutes = require("./routes/chatRoutes");
const talentRoutes = require("./routes/talentRoutes");
const marketingRoutes = require("./routes/marketingRoutes");
const pathwayRoutes = require("./routes/pathwayRoutes");
const aiAdvisorRoutes = require("./routes/aiAdvisor");

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/collaboration", collaborationRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/talent", talentRoutes);
app.use("/api/marketing", marketingRoutes);
app.use("/api/pathway", pathwayRoutes);
app.use("/api/ai", aiAdvisorRoutes);

app.get("/", (req, res) => res.send("GrowStart API is running..."));

app.use((err, req, res, next) => {
  console.error("Global Error:", err.stack);
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
