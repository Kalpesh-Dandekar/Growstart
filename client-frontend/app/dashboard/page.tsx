"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  ChartBar,
  Bell,
  UserCheck,
  PlusCircle,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  AreaChart,
  Area,
} from "recharts";

const API_BASE = "http://localhost:5000/api";

type CollabStats = { active: number; pending: number; total: number };
type MarketingDash = {
  postsCount: number;
  campaignsCount: number;
  spotlightCount: number;
  recentActivity: string[];
};

export default function DashboardPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [collab, setCollab] = useState<CollabStats>({
    active: 0,
    pending: 0,
    total: 0,
  });
  const [openJobs, setOpenJobs] = useState<number>(0);
  const [mkt, setMkt] = useState<MarketingDash>({
    postsCount: 0,
    campaignsCount: 0,
    spotlightCount: 0,
    recentActivity: [],
  });
  const [search, setSearch] = useState("");

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("user") || "null")
      : null;

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const headers: HeadersInit = token ? { Authorization: `Bearer ${token}` } : {};

        const collabReq = fetch(`${API_BASE}/collaboration/stats`, { headers });
        const mktReq = fetch(`${API_BASE}/marketing/dashboard`, { headers });
        const jobsReq = fetch(`${API_BASE}/talent/jobs`, { headers });

        const [collabRes, mktRes, jobsRes] = await Promise.all([
          collabReq,
          mktReq,
          jobsReq,
        ]);

        if (collabRes.ok) {
          const c = (await collabRes.json()) as CollabStats;
          setCollab({
            active: c?.active ?? 0,
            pending: c?.pending ?? 0,
            total: c?.total ?? 0,
          });
        }

        if (mktRes.ok) {
          const m = (await mktRes.json()) as MarketingDash;
          setMkt({
            postsCount: m?.postsCount ?? 0,
            campaignsCount: m?.campaignsCount ?? 0,
            spotlightCount: m?.spotlightCount ?? 0,
            recentActivity: Array.isArray(m?.recentActivity)
              ? m.recentActivity
              : [],
          });
        }

        if (jobsRes.ok) {
          const jobs = await jobsRes.json();
          setOpenJobs(Array.isArray(jobs) ? jobs.length : 0);
        }
      } catch (e) {
        console.error("Dashboard fetch error:", e);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const weeklyData = useMemo(() => {
    const baseApplications = Math.max(0, collab.total);
    const baseCollabs = Math.max(0, collab.active);
    const baseCampaigns = Math.max(0, mkt.campaignsCount);

    const makeSeries = (endValue: number) => {
      const w1 = Math.max(0, Math.round(endValue * 0.45));
      const w2 = Math.max(0, Math.round(endValue * 0.6));
      const w3 = Math.max(0, Math.round(endValue * 0.75));
      const w4 = Math.max(0, Math.round(endValue * 0.9));
      const w5 = endValue;
      return [w1, w2, w3, w4, w5];
    };

    const apps = makeSeries(baseApplications);
    const colls = makeSeries(baseCollabs);
    const camps = makeSeries(baseCampaigns);

    return [
      {
        week: "W1",
        applications: apps[0],
        collaborations: colls[0],
        campaigns: camps[0],
      },
      {
        week: "W2",
        applications: apps[1],
        collaborations: colls[1],
        campaigns: camps[1],
      },
      {
        week: "W3",
        applications: apps[2],
        collaborations: colls[2],
        campaigns: camps[2],
      },
      {
        week: "W4",
        applications: apps[3],
        collaborations: colls[3],
        campaigns: camps[3],
      },
      {
        week: "W5",
        applications: apps[4],
        collaborations: colls[4],
        campaigns: camps[4],
      },
    ];
  }, [collab.total, collab.active, mkt.campaignsCount]);

  const stats = [
    {
      id: 1,
      title: "Collaborations",
      value: `${collab.active} Active`,
      icon: <Users className="w-6 h-6 text-yellow-400" />,
      progress:
        collab.total > 0
          ? Math.min(1, collab.active / Math.max(1, collab.total))
          : 0,
      gradient: "from-yellow-400 to-pink-400",
    },
    {
      id: 2,
      title: "Open Jobs",
      value: `${openJobs} Positions`,
      icon: <Briefcase className="w-6 h-6 text-orange-400" />,
      progress: openJobs > 0 ? Math.min(1, openJobs / 20) : 0,
      gradient: "from-orange-400 to-purple-500",
    },
    {
      id: 3,
      title: "Campaigns",
      value: `${mkt.campaignsCount} Active`,
      icon: <ChartBar className="w-6 h-6 text-sky-400" />,
      progress:
        mkt.campaignsCount > 0 ? Math.min(1, mkt.campaignsCount / 10) : 0,
      gradient: "from-sky-400 to-indigo-500",
    },
  ];

  const quickActions = [
    {
      id: 1,
      label: "Post Job",
      icon: <PlusCircle className="w-6 h-6" />,
      gradient: "from-pink-500 via-orange-400 to-yellow-400",
    },
    {
      id: 2,
      label: "View Applicants",
      icon: <Users className="w-6 h-6" />,
      gradient: "from-green-400 via-teal-400 to-blue-400",
    },
    {
      id: 3,
      label: "Launch Campaign",
      icon: <Briefcase className="w-6 h-6" />,
      gradient: "from-purple-500 via-pink-500 to-red-400",
    },
    {
      id: 4,
      label: "Analytics",
      icon: <ChartBar className="w-6 h-6" />,
      gradient: "from-orange-400 via-pink-500 to-purple-600",
    },
  ];

  const handleQuickAction = (id: number) => {
    switch (id) {
      case 1:
      case 2:
        router.push("/talent-marketplace");
        break;
      case 3:
        router.push("/marketing");
        break;
      default:
        break;
    }
  };

  const recentActivities =
    (mkt.recentActivity || []).map((txt, idx) => ({
      id: idx + 1,
      text: txt,
      time: idx === 0 ? "just now" : `${(idx + 1) * 2}h ago`,
      type: idx === 0 ? "active" : idx % 2 === 0 ? "completed" : "pending",
      user: "—",
    })) || [];

  if (loading) {
    return (
      <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white flex items-center justify-center text-lg">
        Loading your dashboard…
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      {/* Greeting + Notifications */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 drop-shadow-lg">
            Welcome Back, Startup 🚀
          </h1>
          <p className="text-gray-400 text-lg">
            Here's a quick overview of your ecosystem today.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-300" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
              {Math.min(9, collab.pending || 0)}
            </span>
          </div>
          <div className="flex items-center gap-2 bg-gray-800/70 rounded-2xl px-4 py-2 shadow-md">
            <UserCheck className="w-5 h-5 text-green-400" />
            <span className="text-gray-200 font-medium">Profile</span>
          </div>
        </div>
      </div>

      {/* ===== Top Stats ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((s) => (
          <motion.div
            key={s.id}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/70 rounded-2xl shadow-lg p-6 flex flex-col gap-4 border border-gray-700 hover:border-pink-500/50 transition"
          >
            <div className="flex items-center gap-4">
              <div
                className={`p-3 rounded-full bg-gradient-to-br ${s.gradient} flex items-center justify-center`}
              >
                {s.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="text-gray-400">{s.value}</p>
              </div>
            </div>
            <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-2 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${s.progress * 100}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* ===== Quick Actions ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {quickActions.map((action) => (
          <motion.button
            key={action.id}
            whileHover={{ scale: 1.05, rotate: 1 }}
            onClick={() => handleQuickAction(action.id)}
            className={`bg-gradient-to-r ${action.gradient} text-white rounded-2xl p-6 flex flex-col items-center justify-center gap-2 shadow-lg hover:shadow-pink-500/50 transition`}
          >
            {action.icon}
            <span className="font-medium">{action.label}</span>
          </motion.button>
        ))}
      </div>

      {/* ===== Search ===== */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search applicants, jobs, campaigns..."
          className="w-full p-3 rounded-3xl border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none mb-6 bg-gray-800/80 text-gray-200 placeholder-gray-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* ===== Recent Activities ===== */}
      <div className="bg-gray-800/70 rounded-2xl shadow-lg p-6 mb-8 border border-gray-700">
        <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500">
          Recent Activities
        </h2>
        {recentActivities.length > 0 ? (
          <ul className="space-y-3">
            {recentActivities.map((activity) => (
              <motion.li
                key={activity.id}
                whileHover={{ scale: 1.02 }}
                className="p-3 rounded-xl flex justify-between items-center bg-gray-900/40 hover:bg-gray-800 transition border border-gray-700/50"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      activity.type === "active"
                        ? "bg-green-500/20 text-green-400"
                        : activity.type === "pending"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-sky-500/20 text-sky-400"
                    }`}
                  >
                    {activity.type.toUpperCase()}
                  </div>
                  <span className="text-gray-200 font-medium">
                    {activity.text}
                  </span>
                  {activity.user && (
                    <span className="text-gray-500">{activity.user}</span>
                  )}
                </div>
                <span className="text-gray-400 text-sm">{activity.time}</span>
              </motion.li>
            ))}
          </ul>
        ) : (
          <div className="text-gray-400">No recent activity yet.</div>
        )}
      </div>

      {/* ===== Analytics (Charts) ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Applications Line Chart */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold mb-4">
            Applications This Week
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={weeklyData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                  }}
                  labelStyle={{ color: "#E5E7EB" }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="applications"
                  stroke="#F472B6"
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Collaborations Bar Chart */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold mb-4">
            Collaborations Overview
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={weeklyData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                  }}
                  labelStyle={{ color: "#E5E7EB" }}
                />
                <Legend />
                <Bar
                  dataKey="collaborations"
                  fill="#60A5FA"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Campaigns Area Chart */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="md:col-span-2 bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold mb-4">Campaigns Launched</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={weeklyData}
                margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorCampaigns" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="#F59E0B"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="#F59E0B"
                      stopOpacity={0}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.1)"
                />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip
                  contentStyle={{
                    background: "#111827",
                    border: "1px solid #374151",
                  }}
                  labelStyle={{ color: "#E5E7EB" }}
                />
                <Area
                  type="monotone"
                  dataKey="campaigns"
                  stroke="#F59E0B"
                  fillOpacity={1}
                  fill="url(#colorCampaigns)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
