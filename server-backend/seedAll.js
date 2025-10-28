require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Profile = require("./models/Profile");
const Collaboration = require("./models/Collaboration");

// 🔹 Helper arrays for dummy data
const industries = [
  "AI & ML",
  "Healthcare",
  "FinTech",
  "EdTech",
  "AgriTech",
  "CleanEnergy",
  "SaaS",
  "CyberSecurity",
  "E-Commerce",
  "Logistics",
];
const stages = ["Idea", "MVP", "Growth", "Scaling", "Established"];
const locations = ["Mumbai", "Bangalore", "Delhi", "Hyderabad", "Pune", "Chennai"];
const interests = [
  "Tech Collaboration",
  "Funding Support",
  "Data Partnerships",
  "Market Expansion",
  "Research Collaboration",
];
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB\n");

    // 🧹 Step 1: Clear old data
    await Collaboration.deleteMany({});
    await Profile.deleteMany({});
    await User.deleteMany({});
    console.log("🧹 Cleared Users, Profiles, and Collaborations\n");

    // 🌟 Step 2: Create main test startup (GrowStartHQ)
    const hashedPassword = await bcrypt.hash("123456", 10);
    const mainUser = await User.create({
      username: "GrowStartHQ",
      email: "growstart@test.com",
      password: hashedPassword,
      role: "startup",
      startupName: "GrowStart HQ",
      startupField: "AI & ML",
      location: "Mumbai",
    });

    await Profile.create({
      user: mainUser._id,
      username: "GrowStartHQ",
      founderName: "Demo Founder",
      contactEmail: "growstart@test.com",
      contactPhone: "9998887770",
      startupName: "GrowStart HQ",
      description: "Accelerating startup growth through intelligent collaboration.",
      industry: "AI & ML",
      location: "Mumbai",
      foundedYear: "2024",
      teamSize: "15",
      stage: "Growth",
      collaborationInterest: "Tech Collaboration",
      rawMaterials: ["APIs", "AI Models"],
      goals: ["Smart Growth", "Innovation", "Networking"],
    });
    console.log("🌟 Main startup created: GrowStartHQ\n");

    // 👥 Step 3: Create 20 potential collaborators
    const potentialUsers = [];
    for (let i = 1; i <= 20; i++) {
      const name = `Startup_${i}`;
      const email = `startup${i}@demo.com`;
      const industry = randomItem(industries);
      const location = randomItem(locations);
      const stage = randomItem(stages);
      const interest = randomItem(interests);

      const user = await User.create({
        username: name,
        email,
        password: await bcrypt.hash("123456", 10),
        role: "startup",
        startupName: name,
        startupField: industry,
        location,
      });

      await Profile.create({
        user: user._id,
        username: name,
        startupName: name,
        founderName: `Founder_${i}`,
        contactEmail: email,
        contactPhone: `90000000${i.toString().padStart(2, "0")}`,
        description: `An innovative ${industry} startup building scalable solutions.`,
        website: `https://${name.toLowerCase()}.demo.com`,
        industry,
        location,
        foundedYear: `202${Math.floor(Math.random() * 4) + 1}`,
        teamSize: `${Math.floor(Math.random() * 40) + 5}`,
        stage,
        collaborationInterest: interest,
        rawMaterials: ["Tech Tools", "APIs"],
        goals: ["Growth", "Expansion", "Innovation"],
      });

      potentialUsers.push(user);
    }
    console.log("👥 20 potential collaborators created\n");

    // 💡 Step 4: Create 12 recommended collaborators (matches GrowStartHQ)
    const recommendedUsers = [];
    for (let i = 1; i <= 12; i++) {
      const name = `Reco_${i}`;
      const email = `reco${i}@demo.com`;

      const user = await User.create({
        username: name,
        email,
        password: await bcrypt.hash("123456", 10),
        role: "startup",
        startupName: name,
        startupField: "AI & ML", // match GrowStartHQ
        location: "Mumbai", // match GrowStartHQ
      });

      await Profile.create({
        user: user._id,
        username: name,
        startupName: name,
        founderName: `Founder_${i}`,
        contactEmail: email,
        contactPhone: `91110000${i}`,
        description: "Recommended AI & ML startup with matching interest.",
        website: `https://${name.toLowerCase()}.demo.ai`,
        industry: "AI & ML",
        location: "Mumbai",
        foundedYear: "2023",
        teamSize: `${Math.floor(Math.random() * 25) + 10}`,
        stage: "Growth",
        collaborationInterest: "Tech Collaboration",
        rawMaterials: ["AI Systems", "Data Pipelines"],
        goals: ["AI Innovation", "Synergy", "Collaboration"],
      });

      recommendedUsers.push(user);
    }
    console.log("🤖 12 recommended collaborators created\n");

    // 🤝 Step 5: Create 6 collaborations (some accepted, some pending)
    const collabTargets = potentialUsers.slice(0, 6);
    for (let i = 0; i < collabTargets.length; i++) {
      await Collaboration.create({
        requester: mainUser._id,
        receiver: collabTargets[i]._id,
        status: i % 2 === 0 ? "Accepted" : "Pending",
      });
    }
    console.log("🤝 6 sample collaborations created\n");

    // 📩 Step 6: Add 3 incoming collaboration requests (receiver = GrowStartHQ)
    for (let i = 0; i < 3; i++) {
      await Collaboration.create({
        requester: potentialUsers[10 + i]._id,
        receiver: mainUser._id,
        status: "Pending",
      });
    }
    console.log("📩 3 incoming collaboration requests created\n");

    // ✅ Step 7: Summary
    console.log(`
🎯 DATABASE SEEDING COMPLETE
-------------------------------------------
🌟 Main Startup: GrowStartHQ
👥 Potential Collaborators: ${potentialUsers.length}
💡 Recommended Collaborators: ${recommendedUsers.length}
🤝 My Collaborations: 6 (mixed statuses)
📩 Incoming Requests: 3
-------------------------------------------
Login with:
Email: growstart@test.com
Password: 123456
-------------------------------------------
    `);

    await mongoose.connection.close();
    console.log("🔒 MongoDB connection closed ✅");
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    mongoose.connection.close();
  }
})();
