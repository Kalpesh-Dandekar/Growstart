"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Briefcase,
  Users,
  PlusCircle,
  Trash,
  Eye,
  MapPin,
  Calendar,
  DollarSign,
} from "lucide-react";

const API_BASE = "http://localhost:5000/api/talent";

export default function TalentDashboard() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showApplicants, setShowApplicants] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    type: "Full-time",
    location: "",
    salary: "",
    deadline: "",
  });

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API_BASE}/jobs`);
      setJobs(res.data || []);
    } catch (err) {
      console.error("❌ Failed to fetch jobs", err);
    }
  };

  const handlePostJob = async (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await axios.post(`${API_BASE}/jobs`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setShowForm(false);
      setFormData({
        title: "",
        type: "Full-time",
        location: "",
        salary: "",
        deadline: "",
      });
      fetchJobs();
      alert("✅ Job posted successfully!");
    } catch (err) {
      console.error("❌ Failed to post job", err);
      alert("Failed to post job ❌");
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (id: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_BASE}/jobs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(jobs.filter((j) => j._id !== id));
      alert("✅ Job deleted");
    } catch (err) {
      console.error("❌ Failed to delete job", err);
      alert("Failed to delete job ❌");
    }
  };

  const viewApplicants = async (jobId: string) => {
    try {
      const res = await axios.get(`${API_BASE}/jobs/${jobId}/applicants`);
      setShowApplicants({ jobId, applicants: res.data });
    } catch (err) {
      console.error("❌ Failed to fetch applicants", err);
      alert("Failed to load applicants ❌");
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white p-10 font-poppins">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            🏢 Startup Talent Dashboard
          </h1>
          <button
            onClick={() => setShowForm(true)}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold flex items-center gap-2 hover:opacity-90"
          >
            <PlusCircle className="w-5 h-5" /> Post New Job
          </button>
        </div>

        {jobs.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <motion.div
                key={job._id}
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gray-800/80 border border-gray-700 rounded-2xl shadow-lg flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-semibold mb-2">{job.title}</h2>
                  <p className="text-gray-400 flex items-center gap-2 mb-2">
                    <Briefcase className="w-4 h-4" /> {job.type}
                  </p>
                  <p className="text-gray-400 flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4" /> {job.location}
                  </p>
                  <p className="text-gray-400 flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4" /> {job.salary}
                  </p>
                  <p className="text-gray-400 flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4" /> Deadline: {job.deadline}
                  </p>
                </div>

                <div className="flex justify-between items-center mt-6">
                  <p className="text-pink-400 font-medium flex items-center gap-1">
                    <Users className="w-5 h-5" /> {job.applicants?.length || 0} Applicants
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => viewApplicants(job._id)}
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center gap-2"
                    >
                      <Eye className="w-4 h-4" /> View
                    </button>
                    <button
                      onClick={() => deleteJob(job._id)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-2"
                    >
                      <Trash className="w-4 h-4" /> Delete
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center text-gray-400 text-lg mt-20">
            ❌ No jobs posted yet. Post your first job above.
          </div>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-2xl border border-gray-700 relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">📝 Post a New Job</h2>

            <form onSubmit={handlePostJob} className="space-y-4">
              {["title", "location", "salary", "deadline"].map((field) => (
                <div key={field}>
                  <label className="block text-sm mb-2 font-semibold capitalize">
                    {field}
                  </label>
                  <input
                    type={field === "deadline" ? "date" : "text"}
                    name={field}
                    value={(formData as any)[field]}
                    onChange={(e) =>
                      setFormData({ ...formData, [field]: e.target.value })
                    }
                    className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200"
                    required
                  />
                </div>
              ))}

              <div>
                <label className="block text-sm mb-2 font-semibold">Job Type</label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200"
                >
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Internship</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 py-3 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 rounded-xl text-lg font-semibold hover:opacity-90 transition"
              >
                {loading ? "Posting..." : "Post Job 🚀"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ✅ FIXED: Safe Applicant Mapping */}
      {showApplicants && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-3xl border border-gray-700 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowApplicants(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold mb-6">👥 Applicants</h2>

            {showApplicants.applicants?.filter(Boolean).length > 0 ? (
              showApplicants.applicants
                ?.filter(Boolean)
                .map((a: any, i: number) => (
                  <div
                    key={i}
                    className="p-4 mb-4 bg-gray-800/70 border border-gray-700 rounded-xl"
                  >
                    <h3 className="text-xl font-semibold">{a?.name || "N/A"}</h3>
                    <p className="text-gray-300">📧 {a?.email || "N/A"}</p>
                    <p className="text-gray-300">💼 Experience: {a?.experience || "N/A"}</p>
                    <p className="text-gray-300">💰 Expected Salary: {a?.expectedSalary || "N/A"}</p>
                    {a?.portfolio && (
                      <a
                        href={a?.portfolio}
                        target="_blank"
                        className="text-pink-400 underline mt-2 inline-block"
                      >
                        🔗 View Portfolio
                      </a>
                    )}
                  </div>
                ))
            ) : (
              <p className="text-gray-400">No applicants yet for this job.</p>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
