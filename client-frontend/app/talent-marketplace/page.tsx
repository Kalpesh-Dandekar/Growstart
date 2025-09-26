"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { MapPin, Briefcase, Clock, ArrowRight, PlusCircle } from "lucide-react";
import { useRouter } from "next/navigation";

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  skills: string[];
  salary: string;
  deadline: string;
  vacancies: number;
}

const API_BASE = "http://localhost:5000/api/talent";

export default function AvailableJobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const [newJob, setNewJob] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full-time",
    skills: [] as string[],
    skillInput: "",
    salary: "",
    deadline: "",
    vacancies: "",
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

  const handlePostJob = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post(`${API_BASE}/jobs`, newJob);
      alert("✅ Job posted successfully!");
      setShowForm(false);
      setNewJob({
        title: "",
        company: "",
        location: "",
        type: "Full-time",
        skills: [],
        skillInput: "",
        salary: "",
        deadline: "",
        vacancies: "",
      });
      fetchJobs();
    } catch (err) {
      console.error("❌ Failed to post job", err);
      alert("Failed to post job.");
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (newJob.skillInput.trim() && !newJob.skills.includes(newJob.skillInput)) {
      setNewJob({
        ...newJob,
        skills: [...newJob.skills, newJob.skillInput.trim()],
        skillInput: "",
      });
    }
  };

  const removeSkill = (skill: string) => {
    setNewJob({
      ...newJob,
      skills: newJob.skills.filter((s) => s !== skill),
    });
  };

  const filteredJobs = jobs.filter(
    (job) =>
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.company.toLowerCase().includes(search.toLowerCase()) ||
      job.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              💼 Available Jobs
            </h1>
            <p className="text-gray-400 text-lg mt-2">
              Browse or post new opportunities to connect with talent 🚀
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold flex items-center gap-2 hover:opacity-90 transition"
          >
            <PlusCircle className="w-5 h-5" /> Post a New Job
          </button>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search jobs by title, company, or skill..."
            className="w-full p-4 rounded-xl border border-gray-700 bg-gray-800 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Jobs Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <motion.div
                key={job._id}
                whileHover={{ scale: 1.02 }}
                className="p-6 bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg hover:border-pink-500/50 transition flex flex-col justify-between"
              >
                <div>
                  <h2 className="text-2xl font-semibold mb-2">{job.title}</h2>
                  <p className="text-gray-300 text-sm mb-2">{job.company}</p>

                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <MapPin className="w-4 h-4" /> {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Briefcase className="w-4 h-4" /> {job.type}
                  </div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-1">
                    <Clock className="w-4 h-4" /> Apply by{" "}
                    <span className="text-pink-400">{job.deadline}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 mt-3">
                    {job.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-gray-700/50 text-pink-400 text-xs rounded-full border border-pink-500/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex justify-between items-center">
                  <p className="text-gray-300 text-sm">
                    🧑‍💼 Vacancies:{" "}
                    <span className="text-white font-semibold">
                      {job.vacancies}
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

      {/* 📄 Add Job Modal */}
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
              <Input label="Job Title" name="title" value={newJob.title} setValue={setNewJob} />
              <Input label="Company" name="company" value={newJob.company} setValue={setNewJob} />
              <Input label="Location" name="location" value={newJob.location} setValue={setNewJob} />
              <Input label="Type" name="type" value={newJob.type} setValue={setNewJob} />
              <Input label="Salary" name="salary" value={newJob.salary} setValue={setNewJob} />
              <Input label="Deadline" type="date" name="deadline" value={newJob.deadline} setValue={setNewJob} />
              <Input label="Vacancies" name="vacancies" value={newJob.vacancies} setValue={setNewJob} />

              {/* Skills */}
              <div>
                <label className="block text-sm mb-2 font-semibold">Required Skills</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newJob.skillInput}
                    onChange={(e) =>
                      setNewJob({ ...newJob, skillInput: e.target.value })
                    }
                    className="flex-1 p-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200"
                  />
                  <button
                    type="button"
                    onClick={addSkill}
                    className="px-4 py-2 bg-gradient-to-r from-pink-500 to-orange-400 rounded-xl font-semibold hover:opacity-90"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {newJob.skills.map((s, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-gray-700 rounded-full text-sm text-pink-400 flex items-center gap-2"
                    >
                      {s}
                      <button
                        type="button"
                        onClick={() => removeSkill(s)}
                        className="text-red-400 hover:text-red-500"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 py-3 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 rounded-xl text-lg font-semibold hover:opacity-90 transition"
              >
                {loading ? "Posting..." : "Post Job"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

function Input({ label, name, value, setValue, type = "text" }: any) {
  return (
    <div>
      <label className="block text-sm mb-2 font-semibold">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => setValue((prev: any) => ({ ...prev, [name]: e.target.value }))}
        className="w-full p-3 rounded-xl bg-gray-800 border border-gray-700 text-gray-200 outline-none"
        required
      />
    </div>
  );
}
