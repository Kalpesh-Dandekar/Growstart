require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Profile = require("./models/Profile");
const Collaboration = require("./models/Collaboration");
const Job = require("./models/Job");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // 🧹 Cleanup
    await Collaboration.deleteMany({});
    await Profile.deleteMany({});
    await User.deleteMany({});
    await Job.deleteMany({});
    console.log("🧹 Old data removed");

    const hash = async (p) => await bcrypt.hash(p, 10);

    // =====================================================
    // 🚀 1️⃣ STARTUPS (4 Domains × 4 startups = 16)
    // =====================================================
    const startupsData = [
      // -------- TECH & AI --------
      {
        username: "NovaTech",
        email: "team@novatech.ai",
        password: await hash("123456"),
        role: "startup",
        startupName: "NovaTech",
        location: "Bangalore",
        startupField: "AI & SaaS",
        profile: {
          founderName: "Karan Gupta",
          industry: "Technology",
          stage: "Growth",
          collaborationInterest: "AI Partnerships",
          description: "Building scalable AI infrastructure for startups.",
          rawMaterials: ["APIs", "Data Pipelines"],
          goals: ["AI-as-a-Service", "Smart Automation"],
        },
      },
      {
        username: "BitWise Labs",
        email: "info@bitwiselabs.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "BitWise Labs",
        location: "Pune",
        startupField: "Software Development",
        profile: {
          founderName: "Aditi Mehra",
          industry: "Technology",
          stage: "Growth",
          collaborationInterest: "Product Co-Building",
          description: "Custom software development for automation and analytics.",
          rawMaterials: ["Code Repositories", "Cloud Services"],
          goals: ["Enterprise SaaS", "B2B Expansion"],
        },
      },
      {
        username: "CodeNova",
        email: "connect@codenova.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "CodeNova",
        location: "Hyderabad",
        startupField: "DevOps & Cloud",
        profile: {
          founderName: "Rahul Desai",
          industry: "IT Services",
          stage: "MVP",
          collaborationInterest: "DevOps Consulting",
          description: "Cloud-native DevOps automation and CI/CD tools.",
          rawMaterials: ["Cloud APIs", "Docker Images"],
          goals: ["Zero-Downtime Deployments"],
        },
      },
      {
        username: "DataNest",
        email: "support@datanest.io",
        password: await hash("123456"),
        role: "startup",
        startupName: "DataNest",
        location: "Delhi",
        startupField: "Data Analytics",
        profile: {
          founderName: "Sneha Iyer",
          industry: "Analytics",
          stage: "Growth",
          collaborationInterest: "Data Sharing",
          description: "Data analytics startup offering insight automation for businesses.",
          rawMaterials: ["Data Sets", "Dashboards"],
          goals: ["Predictive Models", "Client Dashboards"],
        },
      },

      // -------- HEALTHCARE --------
      {
        username: "HealSync",
        email: "info@healsync.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "HealSync",
        location: "Mumbai",
        startupField: "HealthTech",
        profile: {
          founderName: "Arjun Menon",
          industry: "Healthcare",
          stage: "Scaling",
          collaborationInterest: "AI Diagnostics",
          description: "Bridging doctors and patients with AI-based reports.",
          rawMaterials: ["Medical Datasets", "AI Models"],
          goals: ["Telehealth", "Remote Diagnostics"],
        },
      },
      {
        username: "WellMind",
        email: "team@wellmind.ai",
        password: await hash("123456"),
        role: "startup",
        startupName: "WellMind",
        location: "Chennai",
        startupField: "Mental Wellness",
        profile: {
          founderName: "Priya Rao",
          industry: "Healthcare",
          stage: "Growth",
          collaborationInterest: "App Integration",
          description: "Mental health tracking and therapy matching startup.",
          rawMaterials: ["User Data", "Mobile APIs"],
          goals: ["Therapist Onboarding", "AI Mood Insights"],
        },
      },
      {
        username: "MediLink",
        email: "hello@medilink.co",
        password: await hash("123456"),
        role: "startup",
        startupName: "MediLink",
        location: "Ahmedabad",
        startupField: "Healthcare IT",
        profile: {
          founderName: "Riya Shah",
          industry: "Healthcare",
          stage: "Growth",
          collaborationInterest: "Tech Integration",
          description: "Connecting hospitals with health data software.",
          rawMaterials: ["APIs", "Health Data"],
          goals: ["Paperless Healthcare", "Hospital SaaS"],
        },
      },
      {
        username: "BioVerse",
        email: "contact@bioverse.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "BioVerse",
        location: "Hyderabad",
        startupField: "Biotech",
        profile: {
          founderName: "Nikhil Tiwari",
          industry: "Biotech",
          stage: "Idea",
          collaborationInterest: "Research Collaboration",
          description: "AI-driven drug discovery and simulation models.",
          rawMaterials: ["Genome Data", "ML Models"],
          goals: ["Drug Trials", "Pharma Partnerships"],
        },
      },

      // -------- FINTECH --------
      {
        username: "Finverse",
        email: "team@finverse.io",
        password: await hash("123456"),
        role: "startup",
        startupName: "Finverse",
        location: "Bangalore",
        startupField: "FinTech",
        profile: {
          founderName: "Kunal Shah",
          industry: "Finance",
          stage: "Growth",
          collaborationInterest: "Data Partnerships",
          description: "Smart automation for SME financial workflows.",
          rawMaterials: ["Financial APIs", "Data Feeds"],
          goals: ["SME Loans", "Accounting AI"],
        },
      },
      {
        username: "PayLoop",
        email: "info@payloop.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "PayLoop",
        location: "Delhi",
        startupField: "Payments",
        profile: {
          founderName: "Asha Pillai",
          industry: "Finance",
          stage: "Growth",
          collaborationInterest: "Merchant Integration",
          description: "Simplifying B2B payments with transparent APIs.",
          rawMaterials: ["Payment SDK", "KYC APIs"],
          goals: ["Expand Partners", "Digital Wallets"],
        },
      },
      {
        username: "LedgerIQ",
        email: "hello@ledgeriq.com",
        password: await hash("123456"),
        role: "startup",
        startupName: "LedgerIQ",
        location: "Pune",
        startupField: "Accounting Tech",
        profile: {
          founderName: "Deepak Verma",
          industry: "Finance",
          stage: "MVP",
          collaborationInterest: "Data Analytics",
          description: "Automating ledger insights with AI bookkeeping tools.",
          rawMaterials: ["Transaction Data", "APIs"],
          goals: ["Smart Reports", "Tax Analytics"],
        },
      },
      {
        username: "SafeInvest",
        email: "contact@safeinvest.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "SafeInvest",
        location: "Mumbai",
        startupField: "Investment",
        profile: {
          founderName: "Rohit Mehta",
          industry: "Finance",
          stage: "Growth",
          collaborationInterest: "Wealth Advisory",
          description: "AI-based investment guidance and robo-advisors.",
          rawMaterials: ["Market Feeds", "Models"],
          goals: ["Smart Portfolios", "B2B Advisory"],
        },
      },

      // -------- SUSTAINABILITY & AGRITECH --------
      {
        username: "AgroSphere",
        email: "info@agrosphere.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "AgroSphere",
        location: "Nashik",
        startupField: "AgriTech",
        profile: {
          founderName: "Sanjay Jadhav",
          industry: "Agriculture",
          stage: "Scaling",
          collaborationInterest: "Supply Chain",
          description: "Digitizing agri networks with IoT and analytics.",
          rawMaterials: ["Farm Sensors", "Fertilizer Data"],
          goals: ["Smart Irrigation", "Agri Insights"],
        },
      },
      {
        username: "EcoHive",
        email: "contact@ecohive.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "EcoHive",
        location: "Indore",
        startupField: "Sustainability",
        profile: {
          founderName: "Tanya Kapoor",
          industry: "Environment",
          stage: "Growth",
          collaborationInterest: "Green Partnerships",
          description: "Circular economy solutions for waste management.",
          rawMaterials: ["Recycled Materials", "Logistics Data"],
          goals: ["Zero Waste", "Green Supply Chains"],
        },
      },
      {
        username: "Solarify",
        email: "team@solarify.in",
        password: await hash("123456"),
        role: "startup",
        startupName: "Solarify",
        location: "Jaipur",
        startupField: "Renewable Energy",
        profile: {
          founderName: "Manav Deshmukh",
          industry: "Energy",
          stage: "Growth",
          collaborationInterest: "Energy Sharing",
          description: "Solar tech startup enabling B2B energy sharing.",
          rawMaterials: ["Solar Panels", "IoT Data"],
          goals: ["Green Grid", "Energy Efficiency"],
        },
      },
      {
        username: "ReFarm",
        email: "hello@refarm.co",
        password: await hash("123456"),
        role: "startup",
        startupName: "ReFarm",
        location: "Kolkata",
        startupField: "Agri Sustainability",
        profile: {
          founderName: "Aarav Ghosh",
          industry: "Agriculture",
          stage: "Idea",
          collaborationInterest: "Sustainable Inputs",
          description: "Organic farming startup connecting eco suppliers.",
          rawMaterials: ["Organic Seeds", "Compost"],
          goals: ["Eco Farming", "Rural Employment"],
        },
      },
    ];

    // 🚀 Create users & profiles
    const users = [];
    for (const s of startupsData) {
      const user = await User.create({
        username: s.username,
        email: s.email,
        password: s.password,
        role: "startup",
        startupName: s.startupName,
        location: s.location,
        startupField: s.startupField,
      });

      await Profile.create({
        user: user._id,
        username: s.username,
        startupName: s.startupName,
        founderName: s.profile.founderName,
        industry: s.profile.industry,
        description: s.profile.description,
        location: s.location,
        stage: s.profile.stage,
        collaborationInterest: s.profile.collaborationInterest,
        rawMaterials: s.profile.rawMaterials,
        goals: s.profile.goals,
      });

      users.push(user);
    }

    console.log(`✅ Created ${users.length} startups`);

    // =====================================================
    // 🤝 2️⃣ COLLABORATIONS (4 accepted + 3 pending)
    // =====================================================
    const accepted = [
      [users[0], users[1]],
      [users[4], users[6]],
      [users[8], users[9]],
      [users[12], users[13]],
    ];

    for (const [a, b] of accepted) {
      await Collaboration.create({ requester: a._id, receiver: b._id, status: "Accepted" });
    }

    const pending = [
      [users[2], users[3]],
      [users[5], users[7]],
      [users[10], users[11]],
    ];

    for (const [a, b] of pending) {
      await Collaboration.create({ requester: a._id, receiver: b._id, status: "Pending" });
    }

    console.log("✅ Collaborations seeded (4 accepted, 3 pending)");

    console.log("\n🎯 Focused seeding complete for GrowStart ecosystem!");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    mongoose.connection.close();
  }
})();
