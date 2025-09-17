"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { UserPlus, MessageCircle, Inbox, Users, Handshake } from "lucide-react";

const API_BASE = "http://localhost:5000/api/collaboration";

export default function CollaborationPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"potential" | "my" | "requests">(
    "potential"
  );
  const [search, setSearch] = useState("");
  const [potential, setPotential] = useState<any[]>([]);
  const [myCollabs, setMyCollabs] = useState<any[]>([]);
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const fetchData = async () => {
    try {
      setLoading(true);
      const headers = { Authorization: `Bearer ${token}` };

      const [potRes, myRes, reqRes] = await Promise.all([
        fetch(`${API_BASE}/potential`, { headers }),
        fetch(`${API_BASE}/my`, { headers }),
        fetch(`${API_BASE}/requests`, { headers }),
      ]);

      setPotential(await potRes.json());
      setMyCollabs(await myRes.json());
      setRequests(await reqRes.json());
    } catch (err) {
      console.error("Collab fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  const sendRequest = async (receiverId: string) => {
    try {
      await fetch(`${API_BASE}/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ receiverId }),
      });
      fetchData();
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
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ requestId, action }),
      });
      fetchData();
    } catch (err) {
      console.error("Respond request error:", err);
    }
  };

  const filteredPotential = potential.filter(
    (c) =>
      c.username?.toLowerCase().includes(search.toLowerCase()) ||
      c.startupName?.toLowerCase().includes(search.toLowerCase()) ||
      c.startupField?.toLowerCase().includes(search.toLowerCase())
  );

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
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {[
            {
              id: "potential",
              label: "Potential Collaborators",
              icon: <Users className="w-5 h-5" />,
            },
            {
              id: "my",
              label: "My Collaborations",
              icon: <Handshake className="w-5 h-5" />,
            },
            {
              id: "requests",
              label: "Collaboration Requests",
              icon: <Inbox className="w-5 h-5" />,
            },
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
            {activeTab === "potential" &&
              filteredPotential.map((c) => renderCard(c, "potential"))}
            {activeTab === "my" && myCollabs.map((c) => renderCard(c, "my"))}
            {activeTab === "requests" &&
              requests.map((c) => renderCard(c, "requests"))}
          </div>
        )}
      </motion.div>
    </main>
  );
}
