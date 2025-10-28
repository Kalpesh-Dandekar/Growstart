"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  UserPlus,
  MessageCircle,
  Inbox,
  Users,
  Handshake,
  Sparkles,
  Check,
  X,
} from "lucide-react";

const API_BASE = "http://localhost:5000/api/collaboration";
const PROFILE_API = "http://localhost:5000/api/profile";

export default function CollaborationPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"potential" | "my" | "requests">(
    "potential"
  );
  const [search, setSearch] = useState("");
  const [potential, setPotential] = useState<any[]>([]);
  const [recommended, setRecommended] = useState<any[]>([]);
  const [myCollabs, setMyCollabs] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [stats, setStats] = useState({ active: 0, pending: 0, total: 0 });
  const [loading, setLoading] = useState(false);
  const [loadingStats, setLoadingStats] = useState(true);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };

  const fetchData = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const ts = Date.now();
      const [potRes, myRes, reqRes] = await Promise.all([
        fetch(`${API_BASE}/potential?t=${ts}`, { headers }),
        fetch(`${API_BASE}/my?t=${ts}`, { headers }),
        fetch(`${API_BASE}/requests?t=${ts}`, { headers }),
      ]);
      const [potData, myData, reqData] = await Promise.all([
        potRes.json(),
        myRes.json(),
        reqRes.json(),
      ]);
      setPotential(Array.isArray(potData) ? potData : []);
      setMyCollabs(Array.isArray(myData) ? myData : []);
      setRequests(Array.isArray(reqData) ? reqData : []);
    } catch (err) {
      console.error("Collab fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    if (!token) return;
    try {
      setLoadingStats(true);
      const res = await fetch(`${API_BASE}/stats?t=${Date.now()}`, { headers });
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    } finally {
      setLoadingStats(false);
    }
  };

  const fetchRecommended = async () => {
    if (!token) return;
    try {
      const profileRes = await fetch(PROFILE_API, { headers });
      const profileData = await profileRes.json();
      const startupId = profileData._id;
      if (!startupId) return setRecommended([]);
      const recRes = await fetch(
        `${API_BASE}/recommendations/${startupId}?t=${Date.now()}`,
        { headers }
      );
      const recData = await recRes.json();
      setRecommended(Array.isArray(recData) ? recData : []);
    } catch (err) {
      console.error("Recommendation fetch error:", err);
    }
  };

  useEffect(() => {
    if (token) {
      fetchData();
      fetchStats();
      fetchRecommended();
    }
  }, [token]);

  const sendRequest = async (receiverId: string) => {
    try {
      const res = await fetch(`${API_BASE}/send`, {
        method: "POST",
        headers,
        body: JSON.stringify({ receiverId }),
      });
      const data = await res.json();
      if (res.ok) {
        await fetchData();
        await fetchStats();
        setRecommended((prev) =>
          prev.filter((r) => r._id !== receiverId && r.profile?._id !== receiverId)
        );
      } else {
        console.warn("Request send failed:", data.message);
      }
    } catch (err) {
      console.error("Send request error:", err);
    }
  };

  const respondRequest = async (
    requestId: string,
    action: "Accepted" | "Declined"
  ) => {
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

  const filteredPotential = Array.isArray(potential)
    ? potential.filter(
        (c) =>
          c.username?.toLowerCase().includes(search.toLowerCase()) ||
          c.startupName?.toLowerCase().includes(search.toLowerCase()) ||
          c.startupField?.toLowerCase().includes(search.toLowerCase())
      )
    : [];

  const renderCard = (
    c: any,
    type: "potential" | "my" | "requests" | "recommended"
  ) => {
    const name =
      c.profile?.startupName || c.startupName || c.username || "Unnamed Startup";
    const location = c.profile?.location || c.location || "Unknown Location";
    const industry = c.profile?.industry || c.startupField || "General Industry";
    const matchScore = Math.round((c.score || 0) * 100);
    return (
      <motion.div
        key={`${type}-${c._id || c.profile?._id || Math.random()}`}
        whileHover={{ scale: 1.03 }}
        className={`rounded-2xl p-5 flex flex-col justify-between shadow-lg border ${
          type === "recommended"
            ? "border-pink-500/60 bg-gradient-to-r from-gray-800/80 to-gray-900/80"
            : "border-gray-700 bg-gray-800/70"
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg text-white">{name}</h3>
            {type === "recommended" && (
              <div className="flex flex-col items-end">
                <span className="text-pink-400 text-sm font-medium flex items-center gap-1">
                  <Sparkles className="w-4 h-4" /> Recommended
                </span>
                {matchScore > 0 && (
                  <span
                    className={`text-xs font-semibold ${
                      matchScore >= 80
                        ? "text-green-400"
                        : matchScore >= 60
                        ? "text-yellow-400"
                        : "text-gray-400"
                    }`}
                  >
                    Match: {matchScore}%
                  </span>
                )}
              </div>
            )}
            {c.status && (
              <span
                className={`px-2 py-1 text-xs rounded-md font-medium ${
                  c.status === "Accepted"
                    ? "bg-green-700 text-green-200"
                    : "bg-yellow-700 text-yellow-200"
                }`}
              >
                {c.status}
              </span>
            )}
          </div>
          <p className="text-gray-300">{industry}</p>
          <p className="text-gray-400 text-sm">{`${location} | ${industry}`}</p>
        </div>
        <div className="flex gap-2 mt-4">
          {type === "potential" || type === "recommended" ? (
            <>
              <button
                onClick={() => sendRequest(c._id || c.profile?._id)}
                className="flex-1 px-3 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-medium hover:opacity-90 transition"
              >
                <UserPlus className="w-4 h-4" /> Request
              </button>
              <button
                onClick={() =>
                  router.push(`/chats?userId=${c._id || c.profile?._id}`)
                }
                className="flex-1 px-3 py-2 bg-gray-700 text-gray-200 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-600 transition"
              >
                <MessageCircle className="w-4 h-4" /> Message
              </button>
            </>
          ) : type === "requests" ? (
            <>
              <button
                onClick={() => respondRequest(c.requestId, "Accepted")}
                className="flex-1 px-3 py-2 rounded-xl bg-green-600 text-white flex items-center justify-center gap-1 hover:bg-green-700 transition"
              >
                <Check className="w-4 h-4" /> Accept
              </button>
              <button
                onClick={() => respondRequest(c.requestId, "Declined")}
                className="flex-1 px-3 py-2 rounded-xl bg-red-600 text-white flex items-center justify-center gap-1 hover:bg-red-700 transition"
              >
                <X className="w-4 h-4" /> Decline
              </button>
            </>
          ) : null}
        </div>
      </motion.div>
    );
  };

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatCard label="Active Collaborations" value={stats.active} color="text-green-400" loading={loadingStats} />
          <StatCard label="Pending Requests" value={stats.pending} color="text-yellow-400" loading={loadingStats} />
          <StatCard label="Total Collaborations" value={stats.total} color="text-pink-400" loading={loadingStats} />
        </div>
        <div className="flex gap-4 mb-6 flex-wrap">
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
        {activeTab === "potential" && (
          <input
            type="text"
            placeholder="Search by name, startup, field..."
            className="w-full p-3 rounded-xl border border-gray-700 focus:ring-2 focus:ring-pink-500 bg-gray-800/80 text-gray-200 placeholder-gray-400 mb-6"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}
        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {activeTab === "potential" && (
              <>
                {recommended.length > 0 && (
                  <>
                    <h2 className="text-xl font-semibold text-pink-400 col-span-full mb-2">
                      Recommended for You
                    </h2>
                    {recommended.slice(0, 10).map((c) =>
                      renderCard(c, "recommended")
                    )}
                    <hr className="col-span-full my-4 border-gray-700" />
                  </>
                )}
                {filteredPotential.map((c) => renderCard(c, "potential"))}
              </>
            )}
            {activeTab === "my" && myCollabs.map((c) => renderCard(c, "my"))}
            {activeTab === "requests" && requests.map((c) => renderCard(c, "requests"))}
          </div>
        )}
      </motion.div>
    </main>
  );
}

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
