"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { BarChart3, Calendar, Star, PlusCircle } from "lucide-react";

// Types
interface Post {
  _id: string;
  title: string;
  date: string;
  platform: string;
}
interface Campaign {
  _id: string;
  title: string;
  date: string;
  category: string;
}
interface Spotlight {
  _id: string;
  name: string;
  tagline: string;
  status: string;
}

type EntryType = "Post" | "Campaign";

interface NewEntry {
  type: EntryType;
  title: string;
  date: string;
  platform: string;
  category: string;
}

interface NewSpotlight {
  name: string;
  tagline: string;
}

// API base
const API_BASE = "http://localhost:5000/api/marketing";
const userId = "demo-user"; // replace with real logged-in userId later

export default function MarketingToolPage() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "scheduler" | "spotlight">("dashboard");

  const [posts, setPosts] = useState<Post[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [spotlight, setSpotlight] = useState<Spotlight[]>([]);
  const [dashboard, setDashboard] = useState<any>(null);

  // Modal states
  const [showSchedulerModal, setShowSchedulerModal] = useState(false);
  const [showSpotlightModal, setShowSpotlightModal] = useState(false);

  // Form states
  const [newEntry, setNewEntry] = useState<NewEntry>({
    type: "Post",
    title: "",
    date: "",
    platform: "LinkedIn",
    category: "Launch",
  });
  const [newSpotlight, setNewSpotlight] = useState<NewSpotlight>({
    name: "",
    tagline: "",
  });

  // Scheduler calendar state
  const [currentDate, setCurrentDate] = useState(new Date());

  // Fetch data
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const [p, c, s, d] = await Promise.all([
      axios.get(`${API_BASE}/posts/${userId}`),
      axios.get(`${API_BASE}/campaigns/${userId}`),
      axios.get(`${API_BASE}/spotlight/${userId}`),
      axios.get(`${API_BASE}/dashboard/${userId}`),
    ]);
    setPosts(p.data);
    setCampaigns(c.data);
    setSpotlight(s.data);
    setDashboard(d.data);
  };

  // Add schedule (post/campaign)
  const handleAddEntry = async () => {
    if (newEntry.type === "Post") {
      await axios.post(`${API_BASE}/posts`, { ...newEntry, userId });
    } else {
      await axios.post(`${API_BASE}/campaigns`, { ...newEntry, userId });
    }
    setShowSchedulerModal(false);
    setNewEntry({ type: "Post", title: "", date: "", platform: "LinkedIn", category: "Launch" });
    fetchData();
  };

  // Add spotlight
  const handleAddSpotlight = async () => {
    await axios.post(`${API_BASE}/spotlight`, { ...newSpotlight, userId });
    setShowSpotlightModal(false);
    setNewSpotlight({ name: "", tagline: "" });
    fetchData();
  };

  // Calendar helpers
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();

  const calendarDays: (number | null)[] = [
    ...Array(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  // Colors
  const platformColors: Record<string, string> = {
    LinkedIn: "bg-blue-500/30 text-blue-200",
    Twitter: "bg-sky-500/30 text-sky-200",
    Instagram: "bg-pink-500/30 text-pink-200",
  };
  const campaignColor = "bg-orange-500/30 text-orange-200";

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <div className="max-w-6xl mx-auto">
        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          {[
            { id: "dashboard", label: "Dashboard", icon: <BarChart3 className="w-5 h-5" /> },
            { id: "scheduler", label: "Scheduler", icon: <Calendar className="w-5 h-5" /> },
            { id: "spotlight", label: "Spotlight", icon: <Star className="w-5 h-5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-xl flex items-center gap-2 transition ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <StatCard label="Scheduled Posts" value={dashboard?.postsCount || 0} />
              <StatCard label="Scheduled Campaigns" value={dashboard?.campaignsCount || 0} />
              <StatCard label="Spotlight Apps" value={dashboard?.spotlightCount || 0} />
            </div>

            <div className="bg-gray-800/70 border border-gray-700 p-5 rounded-2xl mb-8">
              <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
              <ul className="space-y-2 text-gray-300">
                {dashboard?.recentActivity?.map((a: string, i: number) => (
                  <li key={i}>• {a}</li>
                ))}
              </ul>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => setShowSchedulerModal(true)}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold flex items-center gap-2"
              >
                <PlusCircle className="w-5 h-5" /> Add Schedule
              </button>
              <button
                onClick={() => setShowSpotlightModal(true)}
                className="px-5 py-3 rounded-xl bg-gray-700 hover:bg-gray-600 text-white font-semibold flex items-center gap-2"
              >
                <Star className="w-5 h-5" /> Apply for Spotlight
              </button>
            </div>
          </motion.div>
        )}

        {/* Scheduler */}
        {activeTab === "scheduler" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
                className="px-3 py-1 bg-gray-700 rounded-lg"
              >
                ◀
              </button>
              <h3 className="text-xl font-semibold">
                {currentDate.toLocaleString("default", { month: "long" })} {year}
              </h3>
              <button
                onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
                className="px-3 py-1 bg-gray-700 rounded-lg"
              >
                ▶
              </button>
            </div>

            {/* Weekday headers */}
            <div className="grid grid-cols-7 gap-2 text-center font-semibold text-gray-400 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-3">
              {calendarDays.map((day, i) => (
                <div
                  key={i}
                  className="min-h-[120px] p-2 border border-gray-700 rounded-lg bg-gray-800/50 flex flex-col"
                >
                  {day && <div className="text-xs text-gray-400 mb-1">Day {day}</div>}
                  <div className="flex flex-col gap-1">
                    {day &&
                      posts
                        .filter(
                          (p) =>
                            new Date(p.date).getDate() === day &&
                            new Date(p.date).getMonth() === month
                        )
                        .map((p) => (
                          <div
                            key={p._id}
                            className={`px-2 py-1 rounded text-xs ${platformColors[p.platform]}`}
                          >
                            {p.platform}: {p.title}
                          </div>
                        ))}
                    {day &&
                      campaigns
                        .filter(
                          (c) =>
                            new Date(c.date).getDate() === day &&
                            new Date(c.date).getMonth() === month
                        )
                        .map((c) => (
                          <div key={c._id} className={`px-2 py-1 rounded text-xs ${campaignColor}`}>
                            Campaign: {c.title}
                          </div>
                        ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Spotlight */}
        {activeTab === "spotlight" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3 className="text-xl font-semibold mb-6 flex items-center justify-between">
              Startup Spotlight
              <button
                onClick={() => setShowSpotlightModal(true)}
                className="px-3 py-2 text-sm rounded-lg bg-pink-500/80 hover:bg-pink-500"
              >
                + Apply
              </button>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {spotlight.map((s) => (
                <div
                  key={s._id}
                  className="p-5 bg-gray-800/70 border border-gray-700 rounded-2xl shadow-md"
                >
                  <h4 className="font-semibold text-lg">{s.name}</h4>
                  <p className="text-gray-400">{s.tagline}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Scheduler Modal */}
        {showSchedulerModal && (
          <Modal title="Add Schedule" onClose={() => setShowSchedulerModal(false)}>
            <select
              value={newEntry.type}
              onChange={(e) => setNewEntry({ ...newEntry, type: e.target.value as EntryType })}
              className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
            >
              <option>Post</option>
              <option>Campaign</option>
            </select>
            <input
              placeholder="Title"
              value={newEntry.title}
              onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
              className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
            />
            <input
              type="date"
              value={newEntry.date}
              onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
              className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
            />
            {newEntry.type === "Post" ? (
              <select
                value={newEntry.platform}
                onChange={(e) => setNewEntry({ ...newEntry, platform: e.target.value })}
                className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
              >
                <option>LinkedIn</option>
                <option>Twitter</option>
                <option>Instagram</option>
              </select>
            ) : (
              <input
                placeholder="Category"
                value={newEntry.category}
                onChange={(e) => setNewEntry({ ...newEntry, category: e.target.value })}
                className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
              />
            )}
            <button
              onClick={handleAddEntry}
              className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold"
            >
              Add
            </button>
          </Modal>
        )}

        {/* Spotlight Modal */}
        {showSpotlightModal && (
          <Modal title="Apply for Spotlight" onClose={() => setShowSpotlightModal(false)}>
            <input
              placeholder="Startup Name"
              value={newSpotlight.name}
              onChange={(e) => setNewSpotlight({ ...newSpotlight, name: e.target.value })}
              className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
            />
            <input
              placeholder="Tagline"
              value={newSpotlight.tagline}
              onChange={(e) => setNewSpotlight({ ...newSpotlight, tagline: e.target.value })}
              className="w-full mb-3 px-3 py-2 rounded-lg bg-gray-800 text-white"
            />
            <button
              onClick={handleAddSpotlight}
              className="w-full px-4 py-2 rounded-lg bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-semibold"
            >
              Submit Application
            </button>
          </Modal>
        )}
      </div>
    </main>
  );
}

// Small Components
function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="p-5 bg-gray-800/70 border border-gray-700 rounded-2xl shadow-md">
      <h3 className="text-gray-400 text-sm">{label}</h3>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  );
}

function Modal({ title, children, onClose }: { title: string; children: React.ReactNode; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-gray-900 border border-gray-700 p-6 rounded-2xl w-full max-w-md relative">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        {children}
        <button onClick={onClose} className="absolute top-2 right-3 text-gray-400 hover:text-white">
          ✕
        </button>
      </div>
    </div>
  );
}
