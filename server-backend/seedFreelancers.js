// seedFreelancers.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/user");
const Job = require("./models/Job");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // 🧹 Optional cleanup (comment if you don’t want to remove old freelancers)
    await User.deleteMany({ role: "freelancer" });
    console.log("🧹 Old freelancers removed");

    // 👩‍💻 Freelancer seed data
    const FREELANCERS = [
      {
        username: "Arjun Singh",
        email: "arjun.singh@freelance.in",
        skills: ["React", "Node.js", "MongoDB"],
        experience: "3 years",
        rate: "₹800/hr",
      },
      {
        username: "Riya Patel",
        email: "riya.patel@freelance.in",
        skills: ["Python", "Machine Learning"],
        experience: "2 years",
        rate: "₹1000/hr",
      },
      {
        username: "Kabir Shah",
        email: "kabir.shah@freelance.in",
        skills: ["UI/UX Design", "Figma"],
        experience: "4 years",
        rate: "₹1200/hr",
      },
      {
        username: "Neha Verma",
        email: "neha.verma@freelance.in",
        skills: ["SEO", "Content Writing"],
        experience: "5 years",
        rate: "₹600/hr",
      },
      {
        username: "Aditi Joshi",
        email: "aditi.joshi@freelance.in",
        skills: ["Flutter", "Firebase"],
        experience: "2 years",
        rate: "₹700/hr",
      },
      {
        username: "Raj Mehta",
        email: "raj.mehta@freelance.in",
        skills: ["DevOps", "AWS", "Docker"],
        experience: "6 years",
        rate: "₹1500/hr",
      },
      {
        username: "Sneha Iyer",
        email: "sneha.iyer@freelance.in",
        skills: ["Data Analysis", "Power BI"],
        experience: "3 years",
        rate: "₹900/hr",
      },
      {
        username: "Kunal Rao",
        email: "kunal.rao@freelance.in",
        skills: ["Next.js", "Express"],
        experience: "4 years",
        rate: "₹1100/hr",
      },
      {
        username: "Priya Nair",
        email: "priya.nair@freelance.in",
        skills: ["Digital Marketing", "Canva"],
        experience: "3 years",
        rate: "₹700/hr",
      },
      {
        username: "Tanmay Das",
        email: "tanmay.das@freelance.in",
        skills: ["Testing", "Automation", "Selenium"],
        experience: "5 years",
        rate: "₹950/hr",
      },
    ];

    // 🧩 Create freelancers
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
      console.log(`✅ Created freelancer: ${f.username}`);
    }

    // 🪄 Apply freelancers to random jobs
    const totalJobs = await Job.countDocuments();
    if (totalJobs > 0) {
      console.log(`📦 Found ${totalJobs} jobs — linking freelancers...`);
      for (const freelancer of createdFreelancers) {
        const jobCount = 1 + Math.floor(Math.random() * 2); // 1 or 2 jobs
        const jobs = await Job.aggregate([{ $sample: { size: jobCount } }]);
        for (const job of jobs) {
          await Job.updateOne(
            { _id: job._id },
            {
              $push: {
                applicants: {
                  name: freelancer.username,
                  email: freelancer.email,
                  phone: `9${Math.floor(100000000 + Math.random() * 899999999)}`,
                  experience: freelancer.experience,
                  expectedSalary: freelancer.rate,
                  coverLetter: "Excited to join your mission!",
                },
              },
            }
          );
        }
      }
      console.log("📄 Freelancers applied to random jobs successfully");
    } else {
      console.log("⚠️ No jobs found — skipping job applications");
    }

    console.log("\n🎯 Freelancer seeding complete!");
    console.table(
      FREELANCERS.map((f) => ({
        Freelancer: f.username,
        Email: f.email,
        Password: "123456",
      }))
    );

    await mongoose.connection.close();
    console.log("🔒 MongoDB connection closed. Done.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding freelancers failed:", err);
    try {
      await mongoose.connection.close();
    } catch {}
    process.exit(1);
  }
})();
