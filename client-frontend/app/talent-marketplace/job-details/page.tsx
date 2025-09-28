"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  Briefcase,
  Calendar,
  DollarSign,
  GraduationCap,
  Clock,
  Users,
  Building,
  ArrowRight,
} from "lucide-react";

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  deadline: string;
  vacancies?: number;
  qualification?: string;
  experience?: string;
  postedOn?: string;
  description?: string;
  skills?: string[];
  companyInfo?: string;
  selectionProcess?: string;
  workMode?: string;
  duration?: string;
  perks?: string[];
}

export default function JobDetailsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jobId = searchParams.get("jobId");
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch Job from Backend
  useEffect(() => {
    if (!jobId) {
      setLoading(false);
      return;
    }

    const fetchJob = async () => {
      try {
        console.log("🔍 Fetching job with ID:", jobId);
        const res = await fetch(`http://localhost:5000/api/talent/jobs/${jobId}`);
        if (!res.ok) throw new Error("Job not found");
        const data = await res.json();
        setJob(data);
      } catch (err) {
        console.error("❌ Failed to fetch job details:", err);
        setJob(null);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [jobId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center text-xl">
        ⏳ Loading job details...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center text-xl">
        ❌ Job not found or removed.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white font-poppins py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto bg-gray-800/80 border border-gray-700 rounded-3xl shadow-2xl p-10"
      >
        {/* 🔝 Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">{job.title}</h1>
            <p className="text-gray-300 text-lg flex items-center gap-2">
              <Building className="w-5 h-5 text-orange-400" /> {job.company || "Unknown Company"}
            </p>
          </div>

          {/* ✅ Redirect to apply-job page */}
          <button
            onClick={() => router.push(`/talent-marketplace/apply-job?jobId=${job._id}`)}
            className="mt-4 md:mt-0 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold hover:opacity-90 transition flex items-center gap-2"
          >
            Apply Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* 📍 Meta Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <InfoRow icon={<MapPin />} label="Location" value={job.location || "N/A"} />
          <InfoRow icon={<Briefcase />} label="Job Type" value={job.type || "N/A"} />
          <InfoRow icon={<DollarSign />} label="Salary" value={job.salary || "Not Disclosed"} />
          <InfoRow icon={<Calendar />} label="Deadline" value={job.deadline || "Not specified"} />
          <InfoRow icon={<Users />} label="Vacancies" value={`${job.vacancies || 1} Openings`} />
          <InfoRow icon={<GraduationCap />} label="Qualification" value={job.qualification || "Not required"} />
          <InfoRow icon={<Clock />} label="Experience" value={job.experience || "Not specified"} />
          <InfoRow icon={<Calendar />} label="Posted On" value={job.postedOn || "Not specified"} />
        </div>

        {/* 📜 Job Description */}
        {job.description && (
          <Section title="📄 Job Description">
            <p className="text-gray-300 leading-relaxed">{job.description}</p>
          </Section>
        )}

        {/* 🛠️ Skills */}
        {job.skills && job.skills.length > 0 && (
          <Section title="🛠️ Required Skills">
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gray-700/70 text-pink-400 text-sm rounded-full border border-pink-500/40"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        )}

        {/* 🏢 About Company */}
        {job.companyInfo && (
          <Section title="🏢 About the Company">
            <p className="text-gray-300 leading-relaxed">{job.companyInfo}</p>
          </Section>
        )}

        {/* 📂 Additional Info */}
        {(job.selectionProcess || job.workMode || job.duration || job.perks) && (
          <Section title="ℹ️ Additional Details">
            <ul className="list-disc pl-6 space-y-2 text-gray-300">
              {job.selectionProcess && <li><strong>Selection Process:</strong> {job.selectionProcess}</li>}
              {job.workMode && <li><strong>Work Mode:</strong> {job.workMode}</li>}
              {job.duration && <li><strong>Duration:</strong> {job.duration}</li>}
              {job.perks && <li><strong>Perks:</strong> {job.perks.join(", ")}</li>}
            </ul>
          </Section>
        )}

        {/* 🚀 Call to Action */}
        <div className="flex justify-center mt-12">
          <button
            onClick={() => router.push(`/talent-marketplace/apply-job?jobId=${job._id}`)}
            className="px-12 py-4 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold text-lg hover:opacity-90 transition flex items-center gap-3"
          >
            🚀 Apply for this Job <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </motion.div>
    </main>
  );
}

// 📌 Reusable Info Row
function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 bg-gray-900/50 p-4 rounded-2xl border border-gray-700">
      <div className="text-pink-400 w-6 h-6">{icon}</div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="text-lg font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}

// 📌 Reusable Section Wrapper
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="text-2xl font-semibold mb-3">{title}</h2>
      {children}
    </section>
  );
}
