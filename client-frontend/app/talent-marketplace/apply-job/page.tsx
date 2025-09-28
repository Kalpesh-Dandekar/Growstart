"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Building, Send, Calendar, DollarSign } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

export default function ApplyJobPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const jobId = searchParams.get("jobId");

  const [job, setJob] = useState<any>(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    portfolio: "",
    expectedSalary: "",
    experience: "",
    coverLetter: "",
  });

  // ✅ Fetch job info (optional, to display summary)
  useEffect(() => {
    if (!jobId) return;

    const fetchJob = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/talent/jobs/${jobId}`);
        const data = await res.json();
        setJob(data);
      } catch (err) {
        console.error("❌ Failed to fetch job:", err);
      }
    };

    fetchJob();
  }, [jobId]);

  // 📤 Handle text input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🚀 Submit application to backend
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!jobId) {
      toast.error("Job ID missing ❌");
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch(`http://localhost:5000/api/talent/jobs/${jobId}/apply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json", // ✅ Very important
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          portfolio: formData.portfolio,
          expectedSalary: formData.expectedSalary,
          experience: formData.experience,
          coverLetter: formData.coverLetter,
        }),
      });

      if (res.ok) {
        toast.success("✅ Application submitted successfully!");
        setTimeout(() => {
          router.push(`/talent-marketplace/job-details?jobId=${jobId}`);
        }, 1500);
      } else {
        const errorData = await res.json();
        toast.error(errorData.message || "❌ Failed to submit application");
      }
    } catch (err) {
      console.error("❌ Application submission failed:", err);
      toast.error("Something went wrong while submitting ⚠️");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-white py-12 px-6 font-poppins">
      <Toaster position="top-right" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-gray-800/80 border border-gray-700 rounded-3xl shadow-2xl p-10"
      >
        {/* 🧾 Job Summary */}
        {job && (
          <div className="bg-gray-900/50 border border-gray-700 p-6 rounded-2xl mb-10">
            <h1 className="text-3xl font-bold mb-2">{job.title}</h1>
            <div className="flex flex-wrap gap-4 text-gray-300 text-sm">
              <p className="flex items-center gap-2">
                <Building className="w-4 h-4 text-orange-400" /> {job.startup || job.company}
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-pink-400" /> {job.location}
              </p>
              <p className="flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-green-400" /> {job.type}
              </p>
              <p className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-yellow-400" /> {job.salary}
              </p>
              <p className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" /> Apply by {job.deadline}
              </p>
            </div>
          </div>
        )}

        {/* 📝 Application Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <InputField label="Full Name" name="fullName" value={formData.fullName} onChange={handleChange} />
            <InputField label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} />
            <InputField label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} />
            <InputField label="Portfolio / LinkedIn / GitHub" name="portfolio" value={formData.portfolio} onChange={handleChange} />
            <InputField label="Expected Salary" name="expectedSalary" value={formData.expectedSalary} onChange={handleChange} />
            <InputField label="Experience (in years)" name="experience" value={formData.experience} onChange={handleChange} />
          </div>

          {/* 🧑‍💼 Cover Letter */}
          <div>
            <label className="block text-sm mb-2 font-semibold">
              Cover Letter / Why You’re a Good Fit
            </label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200 min-h-[120px] focus:ring-2 focus:ring-pink-500 outline-none"
              placeholder="Write a short cover letter..."
            ></textarea>
          </div>

          {/* 🚀 Submit Button */}
          <div className="flex justify-center pt-6">
            <button
              type="submit"
              disabled={submitting}
              className="px-10 py-4 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold text-lg hover:opacity-90 transition flex items-center gap-2"
            >
              <Send className="w-5 h-5" />{" "}
              {submitting ? "Submitting..." : "Submit Application"}
            </button>
          </div>
        </form>
      </motion.div>
    </main>
  );
}

// 📦 Reusable input component
function InputField({
  label,
  name,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  name: string;
  value: string;
  onChange: any;
  type?: string;
}) {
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
