"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { UserPlus, MessageCircle, Inbox, Users, Handshake } from "lucide-react";

const API_BASE = "http://localhost:5000/api/collaboration";

export default function CollaborationPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"potential" | "my" | "requests">("potential");
  const [search, setSearch] = useState("");
  const [potential, setPotential] = useState<any[]>([]);
  const [myCollabs, setMyCollabs] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [stats, setStats] = useState({ active: 0, pending: 0, total: 0 });
  const [loading, setLoading] = useState(false);
  const [loadingStats, setLoadingStats] = useState(true);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const headers = { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };

  // ✅ Fetch all collaboration data
  const fetchData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const [potRes, myRes, reqRes] = await Promise.all([
        fetch(`${API_BASE}/potential`, { headers }),
        fetch(`${API_BASE}/my`, { headers }),
        fetch(`${API_BASE}/requests`, { headers }),
      ]);

      const [potData, myData, reqData] = await Promise.all([
        potRes.json(),
        myRes.json(),
        reqRes.json(),
      ]);

      // ✅ Only accepted collabs in "My Collaborations"
      const accepted = myData.filter((c: any) => c.status === "Accepted");
      setPotential(potData);
      setMyCollabs(accepted);
      setRequests(reqData);
    } catch (err) {
      console.error("Collab fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch stats for dashboard
  const fetchStats = async () => {
    if (!token) return;
    try {
      setLoadingStats(true);
      const res = await fetch(`${API_BASE}/stats`, { headers });
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchData();
      fetchStats();
    }
  }, [token]);

  // ✅ Send new collaboration request
  const sendRequest = async (receiverId: string) => {
    try {
      const res = await fetch(`${API_BASE}/send`, {
        method: "POST",
        headers,
        body: JSON.stringify({ receiverId }),
      });

      if (!res.ok) {
        const err = await res.json();
        console.warn("Send request failed:", err.message);
      }
      await fetchData();
      await fetchStats();
    } catch (err) {
      console.error("Send request error:", err);
    }
  };

  // ✅ Accept or decline a request
  const respondRequest = async (requestId: string, action: "Accepted" | "Declined") => {
    try {
      await fetch(`${API_BASE}/respond`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ requestId, action }),
      });
      await fetchData();
      await fetchStats();
    } catch (err) {
      console.error("Respond request error:", err);
    }
  };

  // ✅ Filter potential list by search input
  const filteredPotential = potential.filter(
    (c) =>
      c.username?.toLowerCase().includes(search.toLowerCase()) ||
      c.startupName?.toLowerCase().includes(search.toLowerCase()) ||
      c.startupField?.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Reusable card component
  const renderCard = (c: any, type: "potential" | "my" | "requests") => (
    <motion.div
      key={c._id}
      whileHover={{ scale: 1.03 }}
      className="rounded-2xl p-5 flex flex-col justify-between shadow-lg transition border border-gray-700 bg-gray-800/70"
    >
      <div>
        <h3 className="font-semibold text-lg text-white">{c.username}</h3>
        <p className="text-gray-300">{c.startupName}</p>
        <p className="text-gray-400 text-sm">
          {c.location} | {c.startupField}
        </p>

        {type === "my" && (
          <span className="mt-2 inline-block px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
            Active
          </span>
        )}
        {type === "requests" && (
          <span className="mt-2 inline-block px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
            Pending
          </span>
        )}
      </div>

      <div className="flex gap-2 mt-4">
        {type === "potential" && (
          <>
            <button
              onClick={() => sendRequest(c._id)}
              className="flex-1 px-3 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-medium hover:opacity-90 transition"
            >
              <UserPlus className="w-4 h-4" /> Request
            </button>
            <button
              onClick={() => router.push(`/chats?userId=${c._id}`)}
              className="flex-1 px-3 py-2 bg-gray-700 text-gray-200 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-600 transition"
            >
              <MessageCircle className="w-4 h-4" /> Message
            </button>
          </>
        )}

        {type === "requests" && (
          <>
            <button
              onClick={() => respondRequest(c._id, "Accepted")}
              className="flex-1 px-3 py-2 rounded-xl bg-gradient-to-r from-green-400 to-teal-400 text-white font-medium hover:opacity-90 transition"
            >
              Accept
            </button>
            <button
              onClick={() => respondRequest(c._id, "Declined")}
              className="flex-1 px-3 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium hover:opacity-90 transition"
            >
              Decline
            </button>
          </>
        )}

        {type === "my" && (
          <button
            onClick={() => router.push(`/chats?userId=${c._id}`)}
            className="flex-1 px-3 py-2 bg-gray-700 text-gray-200 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-600 transition"
          >
            <MessageCircle className="w-4 h-4" /> Chat
          </button>
        )}
      </div>
    </motion.div>
  );

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* ✅ Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard label="Active Collaborations" value={stats.active} color="text-green-400" loading={loadingStats} />
          <StatCard label="Pending Requests" value={stats.pending} color="text-yellow-400" loading={loadingStats} />
          <StatCard label="Total Collaborations" value={stats.total} color="text-pink-400" loading={loadingStats} />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {[
            { id: "potential", label: "Potential Collaborators", icon: <Users className="w-5 h-5" /> },
            { id: "my", label: "My Collaborations", icon: <Handshake className="w-5 h-5" /> },
            { id: "requests", label: "Collaboration Requests", icon: <Inbox className="w-5 h-5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2 rounded-xl font-semibold flex items-center gap-2 transition ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white shadow-lg"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Search */}
        {activeTab === "potential" && (
          <input
            type="text"
            placeholder="Search by name, startup, field..."
            className="w-full p-3 rounded-xl border border-gray-700 focus:ring-2 focus:ring-pink-500 bg-gray-800/80 text-gray-200 placeholder-gray-400 mb-6"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}

        {/* Content */}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {activeTab === "potential" && filteredPotential.map((c) => renderCard(c, "potential"))}
            {activeTab === "my" && myCollabs.map((c) => renderCard(c, "my"))}
            {activeTab === "requests" && requests.map((c) => renderCard(c, "requests"))}
          </div>
        )}
      </motion.div>
    </main>
  );
}

// ✅ Small Stat Card Component
function StatCard({
  label,
  value,
  color,
  loading,
}: {
  label: string;
  value: number;
  color: string;
  loading: boolean;
}) {
  return (
    <div className="bg-gray-800/70 p-4 rounded-2xl shadow-md border border-gray-700 text-center">
      <h3 className="text-lg text-gray-300">{label}</h3>
      <p className={`text-3xl font-bold ${color}`}>{loading ? "..." : value}</p>
    </div>
  );
}
