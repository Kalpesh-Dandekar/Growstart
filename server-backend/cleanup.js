const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/user");
const Profile = require("./models/Profile");
const Collaboration = require("./models/Collaboration");

dotenv.config();

async function cleanup() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // ✅ Find all startup-like users (with or without 'role')
    const startupUsers = await User.find({
      $or: [
        { role: { $regex: /^startup$/i } },
        { role: { $exists: false } }, // catch early test users without a role
        { username: { $in: ["test", "testuser", "demoUser2", "Root", "rohit", "Kuldeep"] } }, // optional safety net
      ],
    });

    const startupIds = startupUsers.map((u) => u._id);

    // ✅ Delete startup users, profiles, and collaborations
    const deletedUsers = await User.deleteMany({ _id: { $in: startupIds } });
    const deletedProfiles = await Profile.deleteMany({ user: { $in: startupIds } });
    const deletedCollabs = await Collaboration.deleteMany({
      $or: [{ requester: { $in: startupIds } }, { receiver: { $in: startupIds } }],
    });

    console.log(`🧹 Deleted ${deletedUsers.deletedCount} users (startup/test)`);
    console.log(`🧹 Deleted ${deletedProfiles.deletedCount} profiles`);
    console.log(`🧹 Deleted ${deletedCollabs.deletedCount} collaboration records`);
    console.log("🎯 Cleanup complete — all old test/startup data is gone!");

    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Cleanup failed:", err);
    mongoose.connection.close();
  }
}

cleanup();
