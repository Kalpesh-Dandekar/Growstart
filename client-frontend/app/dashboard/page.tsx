"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  ChartBar,
  Bell,
  UserCheck,
  PlusCircle,
  TrendingUp,
  Percent,
  Activity,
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

export default function DashboardPage() {
  const [search, setSearch] = useState("");

  // ===== Dummy analytics (weekly) =====
  const weeklyData = useMemo(
    () => [
      { week: "W1", applications: 8, collaborations: 3, campaigns: 1 },
      { week: "W2", applications: 12, collaborations: 4, campaigns: 2 },
      { week: "W3", applications: 10, collaborations: 5, campaigns: 2 },
      { week: "W4", applications: 16, collaborations: 6, campaigns: 3 },
      { week: "W5", applications: 22, collaborations: 7, campaigns: 4 },
    ],
    []
  );

  // compute insights
  const last = weeklyData[weeklyData.length - 1];
  const prev = weeklyData[weeklyData.length - 2];
  const pct = (curr: number, prev: number) =>
    prev === 0 ? 100 : Math.round(((curr - prev) / prev) * 100);

  const insights = [
    {
      id: 1,
      label: "Applications (WoW)",
      value: `+${pct(last.applications, prev.applications)}%`,
      icon: <TrendingUp className="w-5 h-5" />,
      gradient: "from-green-400 via-teal-400 to-blue-500",
    },
    {
      id: 2,
      label: "Collaborations (WoW)",
      value: `+${pct(last.collaborations, prev.collaborations)}%`,
      icon: <Activity className="w-5 h-5" />,
      gradient: "from-purple-500 via-pink-500 to-rose-500",
    },
    {
      id: 3,
      label: "Campaigns (WoW)",
      value: `+${pct(last.campaigns, prev.campaigns)}%`,
      icon: <Percent className="w-5 h-5" />,
      gradient: "from-orange-400 via-amber-400 to-yellow-400",
    },
  ];

  // pathway completion (dummy)
  const pathwayCompletion = 78; // %

  const stats = [
    {
      id: 1,
      title: "Collaborations",
      value: "12 Active",
      icon: <Users className="w-6 h-6 text-yellow-400" />,
      progress: 0.75,
      gradient: "from-yellow-400 to-pink-400",
    },
    {
      id: 2,
      title: "Open Jobs",
      value: "8 Positions",
      icon: <Briefcase className="w-6 h-6 text-orange-400" />,
      progress: 0.6,
      gradient: "from-orange-400 to-purple-500",
    },
    {
      id: 3,
      title: "Campaigns",
      value: "5 Active",
      icon: <ChartBar className="w-6 h-6 text-sky-400" />,
      progress: 0.4,
      gradient: "from-sky-400 to-indigo-500",
    },
  ];

  const quickActions = [
    { id: 1, label: "Post Job", icon: <PlusCircle className="w-6 h-6" />, gradient: "from-pink-500 via-orange-400 to-yellow-400" },
    { id: 2, label: "View Applicants", icon: <Users className="w-6 h-6" />, gradient: "from-green-400 via-teal-400 to-blue-400" },
    { id: 3, label: "Launch Campaign", icon: <Briefcase className="w-6 h-6" />, gradient: "from-purple-500 via-pink-500 to-red-400" },
    { id: 4, label: "Analytics", icon: <ChartBar className="w-6 h-6" />, gradient: "from-orange-400 via-pink-500 to-purple-600" },
  ];

  const recentActivities = [
    { id: 1, text: "Collaboration request accepted", time: "2h ago", type: "active", user: "Aarav M." },
    { id: 2, text: "Job posted for UX Designer", time: "5h ago", type: "pending", user: "Priya S." },
    { id: 3, text: "Marketing campaign launched", time: "1d ago", type: "completed", user: "Rohan D." },
  ];

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "active":
        return "bg-green-500/20 text-green-400";
      case "pending":
        return "bg-yellow-500/20 text-yellow-400";
      case "completed":
        return "bg-sky-500/20 text-sky-400";
      default:
        return "bg-gray-500/20 text-gray-300";
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      {/* Greeting + Notifications */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-5xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 drop-shadow-lg">
            Welcome Back, Startup 🚀
          </h1>
          <p className="text-gray-400 text-lg">Here's a quick overview of your ecosystem today.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-300" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">3</span>
          </div>
          <div className="flex items-center gap-2 bg-gray-800/70 rounded-2xl px-4 py-2 shadow-md">
            <UserCheck className="w-5 h-5 text-green-400" />
            <span className="text-gray-200 font-medium">Profile</span>
          </div>
        </div>
      </div>

      {/* ===== Top Stats + Pathway Progress ===== */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {stats.map((s) => (
          <motion.div
            key={s.id}
            whileHover={{ scale: 1.05 }}
            className="bg-gray-800/70 rounded-2xl shadow-lg p-6 flex flex-col gap-4 border border-gray-700 hover:border-pink-500/50 transition"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full bg-gradient-to-br ${s.gradient} flex items-center justify-center`}>{s.icon}</div>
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

        {/* Pathway completion card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 rounded-2xl shadow-lg p-6 flex items-center justify-between border border-gray-700 hover:border-pink-500/50 transition"
        >
          <div>
            <h3 className="text-xl font-semibold">Pathway Completion</h3>
            <p className="text-gray-400">Steps 1–12 progress</p>
          </div>
          <CircularProgress value={pathwayCompletion} size={84} strokeWidth={10} />
        </motion.div>
      </div>

      {/* ===== Growth Insights ===== */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {insights.map((i) => (
          <motion.div
            key={i.id}
            whileHover={{ scale: 1.04 }}
            className={`p-5 rounded-2xl bg-gradient-to-r ${i.gradient} text-white shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm opacity-90">{i.label}</span>
              {i.icon}
            </div>
            <div className="mt-3 text-3xl font-extrabold">{i.value}</div>
            <div className="text-sm mt-1 opacity-90">vs previous week</div>
          </motion.div>
        ))}
      </div>

      {/* ===== Quick Actions ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        {quickActions.map((action) => (
          <motion.button
            key={action.id}
            whileHover={{ scale: 1.05, rotate: 1 }}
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
        <ul className="space-y-3">
          {recentActivities.map((activity) => (
            <motion.li
              key={activity.id}
              whileHover={{ scale: 1.02 }}
              className="p-3 rounded-xl flex justify-between items-center bg-gray-900/40 hover:bg-gray-800 transition border border-gray-700/50"
            >
              <div className="flex items-center gap-3">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(activity.type)}`}>
                  {activity.type.toUpperCase()}
                </div>
                <span className="text-gray-200 font-medium">{activity.text}</span>
                <span className="text-gray-500">- {activity.user}</span>
              </div>
              <span className="text-gray-400 text-sm">{activity.time}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* ===== Analytics (Charts) ===== */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Applications Line Chart */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Applications This Week</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151" }} labelStyle={{ color: "#E5E7EB" }} />
                <Legend />
                <Line type="monotone" dataKey="applications" stroke="#F472B6" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Collaborations Bar Chart */}
        <motion.div whileHover={{ scale: 1.02 }} className="bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Collaborations Overview</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151" }} labelStyle={{ color: "#E5E7EB" }} />
                <Legend />
                <Bar dataKey="collaborations" fill="#60A5FA" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Campaigns Area Chart (full width on md) */}
        <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-2 bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700">
          <h3 className="text-lg font-semibold mb-4">Campaigns Launched</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCampaigns" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="week" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip contentStyle={{ background: "#111827", border: "1px solid #374151" }} labelStyle={{ color: "#E5E7EB" }} />
                <Area type="monotone" dataKey="campaigns" stroke="#F59E0B" fillOpacity={1} fill="url(#colorCampaigns)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

function CircularProgress({ value, size = 88, strokeWidth = 10 }: { value: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#374151" strokeWidth={strokeWidth} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#EC4899"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">{value}%</div>
    </div>
  );
}
