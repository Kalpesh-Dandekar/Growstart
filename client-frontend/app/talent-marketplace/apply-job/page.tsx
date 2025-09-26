"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import axios from "axios";
import { Briefcase, MapPin, Building, Send } from "lucide-react";

const API_BASE = "http://localhost:5000/api/talent";

export default function ApplyJobPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const jobId = searchParams.get("jobId");

  const [job, setJob] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolio: "",
    expectedSalary: "",
    experience: "",
    coverLetter: "",
    resume: null as File | null,
  });

  useEffect(() => {
    if (jobId) fetchJob();
  }, [jobId]);

  const fetchJob = async () => {
    try {
      const res = await axios.get(`${API_BASE}/jobs/${jobId}`);
      setJob(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch job details", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, resume: e.target.files?.[0] || null }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = new FormData();
    Object.entries(formData).forEach(([key, val]) => {
      if (val) data.append(key, val as any);
    });
    data.append("jobId", jobId || "");

    try {
      await axios.post(`${API_BASE}/apply`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Application submitted successfully!");
      router.push("/talent-marketplace");
    } catch (err) {
      console.error("❌ Failed to submit application", err);
      alert("Failed to submit. Try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        Loading job details...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white py-12 px-6 font-poppins">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-gray-800/80 border border-gray-700 rounded-3xl shadow-2xl p-10"
      >
        {/* ✅ Job Summary Card */}
        {job && (
          <div className="bg-gray-900/50 border border-gray-700 p-6 rounded-2xl mb-10">
            <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-gray-300 text-sm">
              <p className="flex items-center gap-2">
                <Building className="w-4 h-4 text-orange-400" /> {job.company}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-400" /> {job.location}
              </p>
              <p className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-green-400" /> {job.type}
              </p>
            </div>
          </div>
        )}

        {/* 📝 Application Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <InputField
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
            />
            <InputField
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
            <InputField
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
            <InputField
              label="Portfolio / LinkedIn / GitHub"
              name="portfolio"
              value={formData.portfolio}
              onChange={handleChange}
            />
            <InputField
              label="Expected Salary"
              name="expectedSalary"
              value={formData.expectedSalary}
              onChange={handleChange}
            />
            <InputField
              label="Experience (in years)"
              name="experience"
              value={formData.experience}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm mb-2 font-semibold">Cover Letter / Why You’re a Good Fit</label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200 min-h-[120px] focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="Write a short cover letter..."
            ></textarea>
          </div>

          <div>
            <label className="block text-sm mb-2 font-semibold">Upload Resume (PDF / DOC)</label>
            <input
              type="file"
              onChange={handleFileChange}
              className="w-full p-2 bg-gray-900 border border-gray-700 rounded-xl text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-pink-500 file:to-orange-400 file:text-white hover:file:opacity-90"
            />
          </div>

          <div className="flex justify-center pt-6">
            <button
              type="submit"
              className="px-10 py-4 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold text-lg hover:opacity-90 transition flex items-center gap-2"
            >
              <Send className="w-5 h-5" /> Submit Application
            </button>
          </div>
        </form>
      </motion.div>
    </main>
  );
}

function InputField({ label, name, value, onChange, type = "text" }: any) {
  return (
    <div>
      <label className="block text-sm mb-2 font-semibold">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200 focus:ring-2 focus:ring-pink-500 outline-none"
        placeholder={`Enter ${label.toLowerCase()}`}
        required
      />
    </div>
  );
}
