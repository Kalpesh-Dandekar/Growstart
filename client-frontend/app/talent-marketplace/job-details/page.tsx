"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import axios from "axios";
import {
  MapPin,
  Briefcase,
  Calendar,
  DollarSign,
  GraduationCap,
  Clock,
  ArrowRight,
  Users,
} from "lucide-react";

interface Job {
  _id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  deadline: string;
  vacancies: number;
  description: string;
  skills: string[];
  qualification: string;
  experience: string;
}

const API_BASE = "http://localhost:5000/api/talent";

export default function JobDetailsPage() {
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const searchParams = useSearchParams();
  const router = useRouter();
  const jobId = searchParams.get("jobId");

  useEffect(() => {
    if (jobId) fetchJobDetails();
  }, [jobId]);

  const fetchJobDetails = async () => {
    try {
      const res = await axios.get(`${API_BASE}/jobs/${jobId}`);
      setJob(res.data);
    } catch (err) {
      console.error("❌ Failed to fetch job details", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-white text-lg">
        Loading job details...
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-gray-400 text-lg">
        ❌ Job not found.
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
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-700 pb-6 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">{job.title}</h1>
            <p className="text-gray-300 text-lg">{job.company}</p>
          </div>
          <button
            onClick={() =>
              router.push(`/talent-marketplace/apply-job?jobId=${job._id}`)
            }
            className="mt-4 md:mt-0 px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold hover:opacity-90 transition flex items-center gap-2"
          >
            Apply Now <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Job Meta Info */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <InfoRow icon={<MapPin />} label="Location" value={job.location} />
          <InfoRow icon={<Briefcase />} label="Job Type" value={job.type} />
          <InfoRow icon={<DollarSign />} label="Salary" value={job.salary} />
          <InfoRow icon={<Calendar />} label="Deadline" value={job.deadline} />
          <InfoRow
            icon={<Users />}
            label="Vacancies"
            value={`${job.vacancies} Openings`}
          />
          <InfoRow
            icon={<GraduationCap />}
            label="Qualification"
            value={job.qualification}
          />
          <InfoRow
            icon={<Clock />}
            label="Experience Required"
            value={job.experience}
          />
        </div>

        {/* Description */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">📄 Job Description</h2>
          <p className="text-gray-300 leading-relaxed">{job.description}</p>
        </section>

        {/* Required Skills */}
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">🛠️ Required Skills</h2>
          <div className="flex flex-wrap gap-2">
            {job.skills?.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-gray-700/70 text-pink-400 text-sm rounded-full border border-pink-500/40"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <div className="flex justify-center mt-10">
          <button
            onClick={() =>
              router.push(`/talent-marketplace/apply-job?jobId=${job._id}`)
            }
            className="px-10 py-4 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold text-lg hover:opacity-90 transition flex items-center gap-3"
          >
            🚀 Apply for this Job <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </motion.div>
    </main>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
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
