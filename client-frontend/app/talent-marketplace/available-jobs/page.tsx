"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import axios from "axios";
import { MapPin, Briefcase, Clock, Building2, ArrowRight } from "lucide-react";

const API_BASE = "http://localhost:5000/api/talent";

interface Job {
  _id: string;
  title: string;
  company?: string;
  startup: string;
  location: string;
  type: string;
  salary?: string;
  deadline: string;
  vacancies?: number;
  skills: string[];
}

export default function AvailableJobsPage() {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Fetch jobs from backend
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await axios.get(`${API_BASE}/jobs`);
        setJobs(res.data || []);
      } catch (err) {
        console.error("❌ Failed to fetch jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // 🔍 Search filter
  const filteredJobs = jobs.filter(
    (job) =>
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.startup?.toLowerCase().includes(search.toLowerCase()) ||
      job.company?.toLowerCase().includes(search.toLowerCase()) ||
      job.skills?.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <main className="min-h-screen bg-gray-900 text-white py-12 px-6 font-poppins">
      <div className="max-w-6xl mx-auto">
        {/* 🔝 Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              💼 Available Jobs
            </h1>
            <p className="text-gray-400 text-lg mt-2">
              Explore exciting opportunities and apply with a single click 🚀
            </p>
          </div>
        </div>

        {/* 🔎 Search */}
        <div className="mb-10">
          <input
            type="text"
            placeholder="Search jobs by title, company, or skill..."
            className="w-full p-4 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* 📄 Jobs List */}
        {loading ? (
          <div className="text-center text-gray-400 text-lg mt-20">⏳ Loading jobs...</div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <motion.div
                key={job._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="p-6 bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg hover:border-pink-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-semibold mb-2">{job.title}</h2>
                  <p className="text-gray-300 text-sm mb-3 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-orange-400" />{" "}
                    {job.company || job.startup}
                  </p>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <MapPin className="w-4 h-4" /> {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Briefcase className="w-4 h-4" /> {job.type}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <Clock className="w-4 h-4" /> Apply by{" "}
                    <span className="text-pink-400">{job.deadline}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-2">
                    {job.skills?.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-700/50 text-pink-400 text-xs rounded-full border border-pink-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 📩 Bottom Section */}
                <div className="mt-5 flex justify-between items-center">
                  <p className="text-gray-300 text-sm">
                    🧑‍💼 Vacancies:{" "}
                    <span className="text-white font-semibold">
                      {job.vacancies || "N/A"}
                    </span>
                  </p>
                  <button
                    onClick={() =>
                      router.push(
                        `/talent-marketplace/job-details?jobId=${job._id}`
                      )
                    }
                    className="px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-medium flex items-center gap-2 hover:opacity-90 transition"
                  >
                    View Details <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-gray-400 text-center text-lg mt-20">
            ❌ No jobs found. Try a different keyword.
          </div>
        )}
      </div>
    </main>
  );
}
