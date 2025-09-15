"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  ChartBar,
  Bell,
  UserCheck,
  PlusCircle,
} from "lucide-react";

export default function DashboardPage() {
  const [search, setSearch] = useState("");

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

  const recentActivities = [
    {
      id: 1,
      text: "Collaboration request accepted",
      time: "2h ago",
      type: "active",
      user: "Aarav M.",
    },
    {
      id: 2,
      text: "Job posted for UX Designer",
      time: "5h ago",
      type: "pending",
      user: "Priya S.",
    },
    {
      id: 3,
      text: "Marketing campaign launched",
      time: "1d ago",
      type: "completed",
      user: "Rohan D.",
    },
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
          <p className="text-gray-400 text-lg">
            Here's a quick overview of your ecosystem today.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Bell className="w-6 h-6 text-gray-300" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1.5 rounded-full">
              3
            </span>
          </div>
          <div className="flex items-center gap-2 bg-gray-800/70 rounded-2xl px-4 py-2 shadow-md">
            <UserCheck className="w-5 h-5 text-green-400" />
            <span className="text-gray-200 font-medium">Profile</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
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

      {/* Quick Actions */}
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

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search applicants, jobs, campaigns..."
          className="w-full p-3 rounded-3xl border border-gray-700 focus:ring-2 focus:ring-pink-500 focus:outline-none mb-6 bg-gray-800/80 text-gray-200 placeholder-gray-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Recent Activities */}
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
                <div
                  className={`px-2 py-1 rounded-full text-xs font-medium ${getBadgeColor(
                    activity.type
                  )}`}
                >
                  {activity.type.toUpperCase()}
                </div>
                <span className="text-gray-200 font-medium">
                  {activity.text}
                </span>
                <span className="text-gray-500">- {activity.user}</span>
              </div>
              <span className="text-gray-400 text-sm">{activity.time}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold mb-4">Applications This Week</h3>
          <div className="w-full h-32 bg-gray-900/60 rounded-xl flex items-center justify-center text-gray-500">
            [Sparkline Chart Placeholder]
          </div>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gray-800/70 rounded-2xl shadow-lg p-6 border border-gray-700"
        >
          <h3 className="text-lg font-semibold mb-4">Collaborations Overview</h3>
          <div className="w-full h-32 bg-gray-900/60 rounded-xl flex items-center justify-center text-gray-500">
            [Bar Chart Placeholder]
          </div>
        </motion.div>
      </div>
    </main>
  );
}
