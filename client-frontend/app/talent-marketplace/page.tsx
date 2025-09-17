"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, Search, Briefcase, UserPlus, Eye, Filter } from "lucide-react";

const API_BASE = "http://localhost:5000/api/talent"; // ✅ switch later

// Dummy applicants
const dummyApplicants = [
  { id: "1", name: "Aarav Mehta", title: "Frontend Dev", skills: ["React", "Next.js"], experience: "3y", rate: "$25/hr", verified: true },
  { id: "2", name: "Priya Sharma", title: "UI/UX Designer", skills: ["Figma", "Sketch"], experience: "2y", rate: "$20/hr", verified: false },
  { id: "3", name: "Rohan Das", title: "Backend Dev", skills: ["Node.js", "MongoDB"], experience: "4y", rate: "$30/hr", verified: true },
];

// Dummy jobs
const dummyJobs = [
  { id: "101", startup: "TechNova", title: "Full Stack Dev", skills: ["React", "Node"], criteria: "3+ yrs exp", salary: "₹8-12 LPA" },
  { id: "102", startup: "HealthPlus", title: "ML Engineer", skills: ["Python", "TensorFlow"], criteria: "MSc/PhD", salary: "₹10-15 LPA" },
];

export default function TalentMarketplacePage() {
  const [activeTab, setActiveTab] = useState<"profiles" | "search" | "jobs">("profiles");
  const [search, setSearch] = useState("");
  const [applicants, setApplicants] = useState<any[]>([]);
  const [jobs, setJobs] = useState<any[]>([]);

  // 🔹 For now, load dummy data. Later replace with fetch(API_BASE/…)
  useEffect(() => {
    // set from dummy
    setApplicants(dummyApplicants);
    setJobs(dummyJobs);

    // Example fetch (commented for now)
    /*
    const fetchData = async () => {
      const [aRes, jRes] = await Promise.all([
        fetch(`${API_BASE}/applicants`),
        fetch(`${API_BASE}/jobs`),
      ]);
      setApplicants(await aRes.json());
      setJobs(await jRes.json());
    };
    fetchData();
    */
  }, []);

  // 🔍 Filter applicants
  const filteredApplicants = applicants.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.skills.some((s: string) => s.toLowerCase().includes(search.toLowerCase()))
  );

  // Applicant Card
  const renderApplicantCard = (a: any) => (
    <motion.div
      key={a.id}
      whileHover={{ scale: 1.02 }}
      className="bg-gray-800/70 border border-gray-700 hover:border-pink-500/50 rounded-2xl p-5 flex flex-col justify-between shadow-lg transition"
    >
      <div>
        <h3 className="font-semibold text-lg text-white flex items-center gap-2">
          {a.name}
          {a.verified && (
            <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full border border-green-400/40">
              ✔ Verified
            </span>
          )}
        </h3>
        <p className="text-gray-300">{a.title}</p>
        <p className="text-gray-400 text-sm">
          {a.experience} • {a.rate}
        </p>
        <div className="flex flex-wrap gap-2 mt-3">
          {a.skills.map((skill: string, idx: number) => (
            <span key={idx} className="px-2 py-1 bg-gray-700/60 text-pink-400 text-xs rounded-full border border-pink-500/30">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <button className="flex-1 px-3 py-2 bg-gray-700 text-gray-200 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-600 transition">
          <Eye className="w-4 h-4" /> View Profile
        </button>
        <button className="flex-1 px-3 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-medium hover:opacity-90 transition">
          <UserPlus className="w-4 h-4" /> Hire
        </button>
      </div>
    </motion.div>
  );

  // Job Card
  const renderJobCard = (j: any) => (
    <motion.div
      key={j.id}
      whileHover={{ scale: 1.02 }}
      className="bg-gray-800/70 border border-gray-700 hover:border-purple-500/50 rounded-2xl p-5 flex flex-col justify-between shadow-lg transition"
    >
      <div>
        <h3 className="font-semibold text-lg text-white">{j.title}</h3>
        <p className="text-gray-300">{j.startup}</p>
        <p className="text-gray-400 text-sm mb-2">{j.criteria}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          {j.skills.map((skill: string, idx: number) => (
            <span key={idx} className="px-2 py-1 bg-gray-700/60 text-sky-400 text-xs rounded-full border border-sky-500/30">
              {skill}
            </span>
          ))}
        </div>
        <p className="text-gray-200 font-medium">{j.salary}</p>
      </div>
      <button className="mt-3 px-3 py-2 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-red-400 text-white font-medium hover:opacity-90 transition">
        Apply
      </button>
    </motion.div>
  );

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {[
            { id: "profiles", label: "Applicant Profiles", icon: <Users className="w-5 h-5" /> },
            { id: "search", label: "Search & Filters", icon: <Search className="w-5 h-5" /> },
            { id: "jobs", label: "Job Listings", icon: <Briefcase className="w-5 h-5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2 rounded-xl font-semibold flex items-center gap-2 transition ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        {activeTab === "profiles" && (
          <input
            type="text"
            placeholder="Search applicants by name or skill..."
            className="w-full p-3 rounded-xl border border-gray-700 focus:ring-2 focus:ring-pink-500 bg-gray-800/80 text-gray-200 placeholder-gray-400 mb-6"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {activeTab === "profiles" && filteredApplicants.map((a) => renderApplicantCard(a))}
          {activeTab === "jobs" && jobs.map((j) => renderJobCard(j))}
          {activeTab === "search" && (
            <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-md p-6 text-gray-300">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-pink-400" /> Filters (coming soon)
              </h2>
              <p>Here you’ll add filters by skills, experience, location, etc.</p>
            </div>
          )}
        </div>
      </motion.div>
    </main>
  );
}
