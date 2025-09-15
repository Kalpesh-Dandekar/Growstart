// server.js
const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

dotenv.config();
connectDB();

const app = express();

// parse JSON
app.use(express.json());
// cors (restrict in prod)
app.use(cors({ origin: "*" }));

// try to require morgan but don't crash if not installed
let morgan;
try {
  morgan = require("morgan");
} catch (e) {
  morgan = null;
}
if (morgan && process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// route imports
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");
const settingsRoutes = require("./routes/settingsRoutes");
const collaborationRoutes = require("./routes/collaborationRoutes");

// mount
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/settings", settingsRoutes);
app.use("/api/collaboration", collaborationRoutes);

// default
app.get("/", (req, res) => res.send("🚀 API is running..."));

// error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(res.statusCode === 200 ? 500 : res.statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
