require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Profile = require("./models/Profile");
const Collaboration = require("./models/Collaboration");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // 🧹 Cleanup
    await Collaboration.deleteMany({});
    await User.deleteMany({ role: "startup" });
    await Profile.deleteMany({});
    console.log("🧹 Cleaned up old data");

    // 🧩 Seed startup users (passwords hashed)
    const startupsData = [
      {
        username: "HealthNXT",
        email: "contact@healthnxt.com",
        password: "123456",
        role: "startup",
        startupName: "HealthNXT",
        startupField: "Healthcare",
        location: "Pune",
      },
      {
        username: "EcoBuild",
        email: "team@ecobuild.com",
        password: "123456",
        role: "startup",
        startupName: "EcoBuild",
        startupField: "Sustainable Construction",
        location: "Mumbai",
      },
      {
        username: "AgroLink",
        email: "info@agrolink.in",
        password: "123456",
        role: "startup",
        startupName: "AgroLink",
        startupField: "Agritech",
        location: "Nashik",
      },
      {
        username: "MediAI",
        email: "support@mediai.ai",
        password: "123456",
        role: "startup",
        startupName: "MediAI",
        startupField: "AI in Healthcare",
        location: "Bangalore",
      },
    ];

    const startups = [];
    for (const data of startupsData) {
      const hashedPassword = await bcrypt.hash(data.password, 10);
      const newUser = new User({ ...data, password: hashedPassword });
      await newUser.save();
      startups.push(newUser);
    }
    console.log(`✅ Created ${startups.length} startup users with hashed passwords`);

    // 🧱 Profiles
    const profiles = [
      {
        user: startups[0]._id,
        username: "HealthNXT",
        startupName: "HealthNXT",
        founderName: "Anjali Sharma",
        contactEmail: "contact@healthnxt.com",
        contactPhone: "9988776655",
        industry: "Healthcare",
        stage: "Growth",
        location: "Pune",
        collaborationInterest: "AI Integration",
        goals: ["Expand hospitals", "Partner with AI startups"],
        rawMaterials: ["Medical Data"],
      },
      {
        user: startups[1]._id,
        username: "EcoBuild",
        startupName: "EcoBuild",
        founderName: "Karan Patel",
        contactEmail: "team@ecobuild.com",
        contactPhone: "9876543210",
        industry: "Construction",
        stage: "MVP",
        location: "Mumbai",
        collaborationInterest: "Sustainability Tech",
        goals: ["Eco-materials", "Government tenders"],
        rawMaterials: ["Recycled Plastics"],
      },
      {
        user: startups[2]._id,
        username: "AgroLink",
        startupName: "AgroLink",
        founderName: "Priya Deshmukh",
        contactEmail: "info@agrolink.in",
        contactPhone: "9022334455",
        industry: "Agriculture",
        stage: "Established",
        location: "Nashik",
        collaborationInterest: "Supply Chain",
        goals: ["Farmer Network", "Export Market"],
        rawMaterials: ["Fertilizers"],
      },
      {
        user: startups[3]._id,
        username: "MediAI",
        startupName: "MediAI",
        founderName: "Rohit Mehta",
        contactEmail: "support@mediai.ai",
        contactPhone: "9876501234",
        industry: "Healthcare",
        stage: "Idea",
        location: "Bangalore",
        collaborationInterest: "AI Partnerships",
        goals: ["Diagnostics AI", "Hospitals"],
        rawMaterials: ["Health Data"],
      },
    ];

    await Profile.insertMany(profiles);
    console.log("✅ Profiles created for all startups");

    // 🤝 Collaborations
    const collaborations = [
      { requester: startups[0]._id, receiver: startups[3]._id, status: "Accepted" }, // HealthNXT ↔ MediAI
      { requester: startups[1]._id, receiver: startups[2]._id, status: "Pending" },  // EcoBuild → AgroLink
      { requester: startups[2]._id, receiver: startups[0]._id, status: "Accepted" }, // AgroLink ↔ HealthNXT
    ];

    await Collaboration.insertMany(collaborations);
    console.log("✅ Collaborations seeded successfully!");

    console.log("🎯 Seeding complete — ready for login & testing!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
})();
