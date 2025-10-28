// seed.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Models (assumes seed.js is in project root)
const User = require("./models/user");
const Profile = require("./models/Profile");
const Collaboration = require("./models/Collaboration");
const Job = require("./models/Job");
const { PostModel, CampaignModel, SpotlightModel } = require("./models/Marketing");
const Pathway = require("./models/Pathway");

// Try to load defaultPathway from your project (fallback provided)
let defaultPathway;
try {
  defaultPathway = require("./data/defaultPathway");
} catch (e) {
  defaultPathway = [
    {
      name: "Discovery",
      steps: [
        { id: 1, title: "Set Up Profile", desc: "Add details & services", action: "Go to Profile Setup", status: "Pending" },
        { id: 2, title: "Define Value Proposition", desc: "Mission & Vision", action: "Add Mission", status: "Pending" },
        { id: 3, title: "Connect Socials", desc: "Link LinkedIn, Twitter, Instagram", action: "Link Accounts", status: "Pending" },
      ],
    },
    {
      name: "Validation",
      steps: [
        { id: 4, title: "Make First Post", desc: "Announce launch", action: "Create Post", status: "Pending" },
        { id: 5, title: "Launch Campaign", desc: "Run first campaign", action: "Go to Campaigns", status: "Pending" },
        { id: 6, title: "Track Engagement", desc: "Reach 500 impressions", action: "Check Analytics", status: "Pending" },
      ],
    },
    {
      name: "Efficiency",
      steps: [
        { id: 7, title: "Hire First Team", desc: "Post job opening", action: "Go to Talent", status: "Pending" },
        { id: 8, title: "Schedule 3+ Posts", desc: "Consistency is key", action: "Open Scheduler", status: "Pending" },
        { id: 9, title: "Form Collaboration", desc: "Partner with startups", action: "Browse Collaborations", status: "Pending" },
      ],
    },
    {
      name: "Scale",
      steps: [
        { id: 10, title: "Apply for Spotlight", desc: "Boost visibility", action: "Apply Now", status: "Pending" },
        { id: 11, title: "Reach Milestone", desc: "1k followers / 1k users", action: "Check Analytics", status: "Pending" },
        { id: 12, title: "Prepare for Fundraising", desc: "Investor-ready deck", action: "Start Prep", status: "Pending" },
      ],
    },
  ];
}

// ---------- Data (Startups + Freelancers) ----------
const STARTUPS = [
  // Tech / AI
  {
    username: "NovaHealth",
    email: "nova@novahealth.in",
    startupName: "NovaHealth",
    startupField: "Healthcare AI",
    location: "Bengaluru",
    founderName: "Aarav Mehta",
    industry: "Healthcare",
    stage: "Growth", // valid enum
    collaborationInterest: "Medical Data Partnerships",
    rawMaterials: ["Medical Data", "Clinical APIs"],
    goals: ["Improve early diagnostics", "Hospital partnerships"],
  },
  {
    username: "CodeBridge",
    email: "hello@codebridge.dev",
    startupName: "CodeBridge",
    startupField: "Developer Tools",
    location: "Pune",
    founderName: "Aditi Mehra",
    industry: "Technology",
    stage: "Scaling",
    collaborationInterest: "Product Integrations",
    rawMaterials: ["SDKs", "APIs"],
    goals: ["Dev tooling", "enterprise adoption"],
  },
  {
    username: "DataNest",
    email: "support@datanest.io",
    startupName: "DataNest",
    startupField: "Analytics",
    location: "Delhi",
    founderName: "Sneha Iyer",
    industry: "Analytics",
    stage: "Growth",
    collaborationInterest: "Data Sharing",
    rawMaterials: ["Dashboards", "Data Sets"],
    goals: ["Predictive Models", "Client Dashboards"],
  },
  {
    username: "EdgeOps",
    email: "team@edgeops.io",
    startupName: "EdgeOps",
    startupField: "DevOps",
    location: "Hyderabad",
    founderName: "Rahul Desai",
    industry: "IT Services",
    stage: "MVP",
    collaborationInterest: "DevOps Partnerships",
    rawMaterials: ["Docker Images", "CI Templates"],
    goals: ["CI/CD products", "managed services"],
  },

  // Healthcare
  {
    username: "HealSync",
    email: "info@healsync.in",
    startupName: "HealSync",
    startupField: "HealthTech",
    location: "Mumbai",
    founderName: "Arjun Menon",
    industry: "Healthcare",
    stage: "Scaling",
    collaborationInterest: "AI Diagnostics",
    rawMaterials: ["Medical Datasets", "AI Models"],
    goals: ["Telehealth", "Remote Diagnostics"],
  },
  {
    username: "MediLink",
    email: "hello@medilink.co",
    startupName: "MediLink",
    startupField: "Healthcare IT",
    location: "Ahmedabad",
    founderName: "Riya Shah",
    industry: "Healthcare",
    stage: "Growth",
    collaborationInterest: "Tech Integration",
    rawMaterials: ["APIs", "Health Data"],
    goals: ["Paperless Healthcare", "Hospital SaaS"],
  },
  {
    username: "WellMind",
    email: "team@wellmind.ai",
    startupName: "WellMind",
    startupField: "Mental Wellness",
    location: "Chennai",
    founderName: "Priya Rao",
    industry: "Healthcare",
    stage: "Growth",
    collaborationInterest: "App Integration",
    rawMaterials: ["User Data", "Mobile APIs"],
    goals: ["Therapist Onboarding", "AI Mood Insights"],
  },
  {
    username: "BioVerse",
    email: "contact@bioverse.in",
    startupName: "BioVerse",
    startupField: "Biotech",
    location: "Bengaluru",
    founderName: "Nikhil Tiwari",
    industry: "Biotech",
    stage: "Idea",
    collaborationInterest: "Research Collaboration",
    rawMaterials: ["Genome Data", "ML Models"],
    goals: ["Drug Trials", "Pharma Partnerships"],
  },

  // Fintech
  {
    username: "Finverse",
    email: "team@finverse.io",
    startupName: "Finverse",
    startupField: "FinTech",
    location: "Bengaluru",
    founderName: "Kunal Shah",
    industry: "Finance",
    stage: "Growth",
    collaborationInterest: "Data Partnerships",
    rawMaterials: ["Financial APIs", "Data Feeds"],
    goals: ["SME Loans", "Accounting AI"],
  },
  {
    username: "PayMind",
    email: "team@paymind.io",
    startupName: "PayMind",
    startupField: "Payments",
    location: "Bengaluru",
    founderName: "Amit Jain",
    industry: "Finance",
    stage: "Growth",
    collaborationInterest: "Fintech APIs",
    rawMaterials: ["Payment APIs", "Fraud Data"],
    goals: ["expand merchants", "reduce friction"],
  },
  {
    username: "LedgerIQ",
    email: "hello@ledgeriq.com",
    startupName: "LedgerIQ",
    startupField: "Accounting Tech",
    location: "Pune",
    founderName: "Deepak Verma",
    industry: "Finance",
    stage: "MVP",
    collaborationInterest: "Data Analytics",
    rawMaterials: ["Transaction Data", "APIs"],
    goals: ["Smart Reports", "Tax Analytics"],
  },
  {
    username: "SafeInvest",
    email: "contact@safeinvest.in",
    startupName: "SafeInvest",
    startupField: "Investment",
    location: "Mumbai",
    founderName: "Rohit Mehta",
    industry: "Finance",
    stage: "Growth",
    collaborationInterest: "Wealth Advisory",
    rawMaterials: ["Market Feeds", "Models"],
    goals: ["Smart Portfolios", "B2B Advisory"],
  },

  // Sustainability & Agri
  {
    username: "AgroSphere",
    email: "hello@agrosphere.in",
    startupName: "AgroSphere",
    startupField: "AgriTech",
    location: "Nashik",
    founderName: "Sanjay Jadhav",
    industry: "Agriculture",
    stage: "Scaling",
    collaborationInterest: "Supply Chain",
    rawMaterials: ["Farm Sensors", "Fertilizer Data"],
    goals: ["Smart Irrigation", "Agri Insights"],
  },
  {
    username: "EcoHive",
    email: "contact@ecohive.in",
    startupName: "EcoHive",
    startupField: "Sustainability",
    location: "Indore",
    founderName: "Tanya Kapoor",
    industry: "Environment",
    stage: "Growth",
    collaborationInterest: "Green Partnerships",
    rawMaterials: ["Recycled Materials", "Logistics Data"],
    goals: ["Zero Waste", "Green Supply Chains"],
  },
  {
    username: "Solarify",
    email: "team@solarify.in",
    startupName: "Solarify",
    startupField: "Renewable Energy",
    location: "Jaipur",
    founderName: "Manav Deshmukh",
    industry: "Energy",
    stage: "Growth",
    collaborationInterest: "Energy Sharing",
    rawMaterials: ["Solar Panels", "IoT Data"],
    goals: ["Green Grid", "Energy Efficiency"],
  },
  {
    username: "ReFarm",
    email: "hello@refarm.co",
    startupName: "ReFarm",
    startupField: "Agri Sustainability",
    location: "Kolkata",
    founderName: "Aarav Ghosh",
    industry: "Agriculture",
    stage: "Idea",
    collaborationInterest: "Sustainable Inputs",
    rawMaterials: ["Organic Seeds", "Compost"],
    goals: ["Eco Farming", "Rural Employment"],
  },

  // Extras to make it 20
  {
    username: "BuildWise",
    email: "team@buildwise.io",
    startupName: "BuildWise",
    startupField: "ConstructionTech",
    location: "Chennai",
    founderName: "Arjun Kumar",
    industry: "Construction",
    stage: "Scaling",
    collaborationInterest: "Supplier Network",
    rawMaterials: ["Eco Concrete", "Modular Components"],
    goals: ["Faster construction", "sustainable materials"],
  },
  {
    username: "ShopPilot",
    email: "team@shoppilot.com",
    startupName: "ShopPilot",
    startupField: "E-commerce",
    location: "Mumbai",
    founderName: "Rhea Desai",
    industry: "E-commerce",
    stage: "Scaling",
    collaborationInterest: "Logistics & Payments",
    rawMaterials: ["Product Catalogs", "Fulfillment"],
    goals: ["scale sellers", "integrate payments"],
  },
];

// Freelancers
const FREELANCERS = [
  { username: "arjun.singh", email: "arjun.singh@freelance.in", skills: ["React", "Node.js", "MongoDB"], experience: "3 years", rate: "₹800/hr" },
  { username: "riya.patel", email: "riya.patel@freelance.in", skills: ["Python", "ML"], experience: "2 years", rate: "₹1000/hr" },
  { username: "kabir.shah", email: "kabir.shah@freelance.in", skills: ["UI/UX", "Figma"], experience: "4 years", rate: "₹1200/hr" },
  { username: "neha.verma", email: "neha.verma@freelance.in", skills: ["SEO", "Content"], experience: "5 years", rate: "₹600/hr" },
  { username: "aditi.joshi", email: "aditi.joshi@freelance.in", skills: ["Flutter", "Firebase"], experience: "2 years", rate: "₹700/hr" },
  { username: "raj.mehta", email: "raj.mehta@freelance.in", skills: ["DevOps", "AWS"], experience: "6 years", rate: "₹1500/hr" },
  { username: "sneha.iyer", email: "sneha.iyer@freelance.in", skills: ["Data Analysis", "Power BI"], experience: "3 years", rate: "₹900/hr" },
  { username: "kunal.rao", email: "kunal.rao@freelance.in", skills: ["Next.js", "Express"], experience: "4 years", rate: "₹1100/hr" },
  { username: "priya.nair", email: "priya.nair@freelance.in", skills: ["Digital Marketing"], experience: "3 years", rate: "₹700/hr" },
  { username: "tanmay.das", email: "tanmay.das@freelance.in", skills: ["QA", "Automation"], experience: "5 years", rate: "₹950/hr" },
];

// Demo credentials collector
const DEMO_CREDENTIALS = [];

// ---------- Helpers ----------
const randPhone = () => `9${Math.floor(100000000 + Math.random() * 899999999)}`;
const findCreated = (arr, name) => arr.find((x) => x.profile && x.profile.startupName === name);

// ---------- Main seeding ----------
(async function seed() {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      console.error("MONGO_URI not set in .env — aborting.");
      process.exit(1);
    }
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("✅ Connected to MongoDB");

    // ---------- CLEANUP ----------
    // Remove only relevant data to avoid touching unrelated collections
    await Promise.all([
      Collaboration.deleteMany({}),
      Profile.deleteMany({}),
      Job.deleteMany({}),
      PostModel.deleteMany({}),
      CampaignModel.deleteMany({}),
      SpotlightModel.deleteMany({}),
      Pathway.deleteMany({}),
      User.deleteMany({ role: { $in: ["startup", "freelancer"] } }),
    ]);
    console.log("🧹 Cleared existing startup/freelancer related data");

    // ---------- CREATE STARTUP USERS & PROFILES ----------
    const created = []; // { user, profile }
    for (const s of STARTUPS) {
      const hashed = await bcrypt.hash("123456", 10);
      const user = await User.create({
        username: s.username,
        email: s.email,
        password: hashed,
        role: "startup",
        startupName: s.startupName,
        startupField: s.startupField,
        location: s.location,
      });

      const profile = await Profile.create({
        user: user._id,
        username: s.username,
        founderName: s.founderName,
        contactEmail: s.email,
        contactPhone: randPhone(),
        startupName: s.startupName,
        description: `${s.startupName} builds ${s.startupField.toLowerCase()} solutions focused on ${s.goals[0]}`,
        website: `https://${s.startupName.toLowerCase().replace(/\s+/g, "")}.com`,
        industry: s.industry,
        location: s.location,
        foundedYear: `${2016 + Math.floor(Math.random() * 7)}`,
        teamSize: `${5 + Math.floor(Math.random() * 45)}`,
        stage: s.stage,
        rawMaterials: s.rawMaterials,
        goals: s.goals,
        collaborationInterest: s.collaborationInterest,
        milestones: [],
      });

      created.push({ user, profile });
      DEMO_CREDENTIALS.push({ startup: s.startupName, email: s.email, password: "123456" });
      console.log(`✅ Created startup: ${s.startupName}`);
    }

    // ---------- CREATE FREELANCERS ----------
    const createdFreelancers = [];
    for (const f of FREELANCERS) {
      const hashed = await bcrypt.hash("123456", 10);
      const user = await User.create({
        username: f.username,
        email: f.email,
        password: hashed,
        role: "freelancer",
        skills: f.skills,
        experience: f.experience,
        rate: f.rate,
      });
      createdFreelancers.push(user);
      DEMO_CREDENTIALS.push({ freelancer: f.username, email: f.email, password: "123456" });
      console.log(`👩‍💻 Created freelancer: ${f.username}`);
    }

    // ---------- COLLABORATIONS ----------
    // a few accepted and pending pairings (check existence)
    const lookup = (name) => created.find((c) => c.profile.startupName === name);
    // Accepted pairs
    const acceptedPairs = [
      ["NovaHealth", "MediLink"],
      ["Finverse", "PayMind"],
      ["AgroSphere", "FarmBuddy"], // FarmBuddy will be created as job poster (we used different name earlier; ensure exist)
      ["EcoHive", "RecyCore"], // RecyCore might not exist in this set — safe-check below
    ];
    // Pending pairs
    const pendingPairs = [
      ["EdgeOps", "DataNest"],
      ["WellMind", "BioVerse"],
      ["BuildWise", "GreenHive"],
    ];

    for (const [a, b] of acceptedPairs) {
      const A = lookup(a), B = lookup(b);
      if (A && B) {
        // safe create (unique index will prevent duplicates)
        try {
          await Collaboration.create({ requester: A.user._id, receiver: B.user._id, status: "Accepted" });
          A.profile.goals.push(`Collab with ${b}`);
          B.profile.goals.push(`Collab with ${a}`);
          await A.profile.save();
          await B.profile.save();
          console.log(`🤝 Accepted: ${a} ↔ ${b}`);
        } catch (e) {
          // ignore duplicates
        }
      }
    }

    for (const [a, b] of pendingPairs) {
      const A = lookup(a), B = lookup(b);
      if (A && B) {
        const existing = await Collaboration.findOne({
          $or: [
            { requester: A.user._id, receiver: B.user._id },
            { requester: B.user._id, receiver: A.user._id },
          ],
        });
        if (!existing) {
          await Collaboration.create({ requester: A.user._id, receiver: B.user._id, status: "Pending" });
          console.log(`📩 Pending request: ${a} → ${b}`);
        }
      }
    }

    // ---------- JOBS & APPLICANTS ----------
    // Create jobs for relevant startups (some startups in created list)
    const jobsToCreate = [
      {
        startupName: "Finverse",
        title: "Frontend Developer (React.js)",
        type: "Full-time",
        location: "Bengaluru",
        salary: "₹8–12 LPA",
        deadline: "2025-12-20",
        skills: ["React", "TypeScript", "Node.js"],
      },
      {
        startupName: "NovaHealth",
        title: "Machine Learning Engineer",
        type: "Full-time",
        location: "Bengaluru",
        salary: "₹12–20 LPA",
        deadline: "2025-11-30",
        skills: ["Python", "PyTorch", "Healthcare data"],
      },
      {
        startupName: "AgroSphere",
        title: "IoT Firmware Engineer",
        type: "Full-time",
        location: "Nashik",
        salary: "₹6–10 LPA",
        deadline: "2025-12-10",
        skills: ["C++", "Embedded", "LoRa"],
      },
      {
        startupName: "EdgeOps",
        title: "DevOps Engineer",
        type: "Full-time",
        location: "Hyderabad",
        salary: "₹10–16 LPA",
        deadline: "2025-12-05",
        skills: ["Kubernetes", "CI/CD", "Docker"],
      },
      {
        startupName: "BuildWise",
        title: "Site Engineer (Modular Construction)",
        type: "Full-time",
        location: "Chennai",
        salary: "₹6–9 LPA",
        deadline: "2025-12-05",
        skills: ["Construction Management", "BIM"],
      },
      {
        startupName: "ShopPilot",
        title: "Growth Marketer",
        type: "Full-time",
        location: "Mumbai",
        salary: "₹6–10 LPA",
        deadline: "2025-12-18",
        skills: ["Performance Marketing", "A/B Testing"],
      },
      {
        startupName: "DataNest",
        title: "Data Engineer",
        type: "Full-time",
        location: "Delhi",
        salary: "₹9–14 LPA",
        deadline: "2025-11-25",
        skills: ["ETL", "Spark", "Python"],
      },
      {
        startupName: "WellMind",
        title: "Counselor (Remote)",
        type: "Part-time",
        location: "Remote",
        salary: "₹3–6 LPA",
        deadline: "2025-11-10",
        skills: ["Counseling", "Therapy"],
      },
    ];

    let applicantCount = 0;
    const createdJobs = [];
    for (const j of jobsToCreate) {
      const poster = lookup(j.startupName);
      const job = await Job.create({
        startup: j.startupName,
        title: j.title,
        type: j.type,
        location: j.location,
        salary: j.salary,
        deadline: j.deadline,
        skills: j.skills,
        criteria: "",
        postedBy: poster ? poster.user._id : null,
        applicants: [],
      });

      // add 1-2 dummy applicants
      const dummyApplicants = [
        {
          name: "Riya Sharma",
          email: `riya.${Math.floor(Math.random() * 1000)}@example.com`,
          phone: randPhone(),
          portfolio: "",
          experience: `${1 + Math.floor(Math.random() * 6)} years`,
          expectedSalary: "As per market",
          coverLetter: "Excited to apply...",
          resume: "",
        },
        {
          name: "Arjun Verma",
          email: `arjun.${Math.floor(Math.random() * 1000)}@example.com`,
          phone: randPhone(),
          portfolio: "",
          experience: `${2 + Math.floor(Math.random() * 5)} years`,
          expectedSalary: "As per market",
          coverLetter: "Looking forward to contribute",
          resume: "",
        },
      ];
      const k = 1 + Math.floor(Math.random() * 2); // 1 or 2
      for (let i = 0; i < k; i++) {
        job.applicants.push(dummyApplicants[i]);
        applicantCount++;
      }

      await job.save();
      createdJobs.push(job);
      console.log(`💼 Created job: ${j.title} @ ${j.startupName} (+${k} applicants)`);
    }

    // Let freelancers apply to random jobs (1-2 each)
    const totalJobs = createdJobs.length;
    if (totalJobs > 0 && createdFreelancers.length > 0) {
      for (const f of createdFreelancers) {
        const applyCount = 1 + Math.floor(Math.random() * 2); // 1-2
        for (let a = 0; a < applyCount; a++) {
          const job = createdJobs[Math.floor(Math.random() * totalJobs)];
          await Job.updateOne(
            { _id: job._id },
            {
              $push: {
                applicants: {
                  name: f.username,
                  email: f.email,
                  phone: randPhone(),
                  portfolio: "",
                  experience: f.experience,
                  expectedSalary: f.rate,
                  coverLetter: "Hi — I'm interested and can start soon.",
                  resume: "",
                },
              },
            }
          );
          applicantCount++;
        }
      }
      console.log(`👥 Freelancers applied to jobs (total added applicants: approx ${applicantCount})`);
    }

    // ---------- MARKETING (Posts, Campaigns, Spotlights) ----------
    const marketingOwners = ["NovaHealth", "Finverse", "EdgeOps", "GreenHive", "ShopPilot"];
    let postsCount = 0, campaignsCount = 0, spotlightCount = 0;
    for (const name of marketingOwners) {
      const owner = lookup(name);
      if (!owner) continue;
      const userId = owner.user._id;
      for (let i = 0; i < 3; i++) {
        await PostModel.create({
          title: `${name} update #${i + 1}: ${owner.profile.goals[0] || "progress"}`,
          date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
          platform: i % 3 === 0 ? "LinkedIn" : i % 3 === 1 ? "Twitter" : "Instagram",
          userId,
        });
        postsCount++;
      }
      // add one campaign
      await CampaignModel.create({
        title: `${name} - Launch Campaign`,
        date: new Date(),
        category: "Launch",
        userId,
      });
      campaignsCount++;

      // some spotlights
      if (["NovaHealth", "Finverse", "ShopPilot"].includes(name)) {
        await SpotlightModel.create({
          name,
          tagline: `${name} — boosting product-market fit`,
          userId,
          status: "Pending",
        });
        spotlightCount++;
      }
    }
    console.log(`📣 Marketing seeded: ${postsCount} posts, ${campaignsCount} campaigns, ${spotlightCount} spotlights`);

    // ---------- SMART GROWTH PATHWAYS ----------
    const pathwayOwners = ["NovaHealth", "Finverse", "AgroSphere", "GreenHive", "EdgeOps"];
    let pathwaysCreated = 0;
    for (const name of pathwayOwners) {
      const owner = lookup(name);
      if (!owner) continue;
      // clone pathway & randomize statuses
      const clone = JSON.parse(JSON.stringify(defaultPathway));
      let completed = 0, totalSteps = 0;
      clone.forEach((stage) => {
        stage.steps.forEach((step) => {
          totalSteps++;
          const r = Math.random();
          if (r > 0.75) { step.status = "Completed"; completed++; }
          else if (r > 0.45) { step.status = "In Progress"; }
          else { step.status = "Pending"; }
        });
      });
      const progress = Math.round((completed / totalSteps) * 100);
      await Pathway.create({ userId: owner.user._id.toString(), stages: clone, progress });
      pathwaysCreated++;
      console.log(`🧭 Pathway created for ${name} (progress: ${progress}%)`);
    }

    // ---------- SUMMARY ----------
    const totalStartups = await User.countDocuments({ role: "startup" });
    const totalFreelancers = await User.countDocuments({ role: "freelancer" });
    const totalProfiles = await Profile.countDocuments();
    const totalCollabs = await Collaboration.countDocuments();
    const totalJobsFinal = await Job.countDocuments();
    const totalPostsFinal = await PostModel.countDocuments();
    const totalCampaignsFinal = await CampaignModel.countDocuments();
    const totalSpotlightsFinal = await SpotlightModel.countDocuments();
    const totalPathwaysFinal = await Pathway.countDocuments();

    console.log("\n🎉 SEEDING COMPLETE — Summary:");
    console.log(`- Startups created: ${totalStartups}`);
    console.log(`- Freelancers created: ${totalFreelancers}`);
    console.log(`- Profiles: ${totalProfiles}`);
    console.log(`- Collaborations: ${totalCollabs}`);
    console.log(`- Jobs: ${totalJobsFinal}`);
    console.log(`- Approx applicants added: ${applicantCount}`);
    console.log(`- Marketing posts: ${totalPostsFinal}`);
    console.log(`- Campaigns: ${totalCampaignsFinal}`);
    console.log(`- Spotlights: ${totalSpotlightsFinal}`);
    console.log(`- Pathways: ${totalPathwaysFinal}\n`);

    console.log("🔑 Demo credentials (startups + freelancers):");
    console.table(DEMO_CREDENTIALS);

    console.log("\n👉 Quick demo tips:");
    console.log("- Login as a startup (e.g. NovaHealth / Finverse) with password 123456.");
    console.log("- As a startup: check Collaborations, Jobs (applicants view), Marketing, Pathway.");
    console.log("- As freelancer: use freelancer credentials to log in and apply (if front-end supports).");

    // ---------- CLOSE ----------
    await mongoose.connection.close();
    console.log("🔒 MongoDB connection closed. Done.");
    process.exit(0);

  } catch (err) {
    console.error("❌ Seeding failed:", err);
    try { await mongoose.connection.close(); } catch (e) {}
    process.exit(1);
  }
})();
