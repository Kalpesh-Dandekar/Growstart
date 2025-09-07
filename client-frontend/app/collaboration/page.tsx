"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/collaboration";

interface Collaborator {
  _id: string;
  name: string;
  startupName: string;
  location: string;
  field: string;
  status?: string; // For requests
}

const CollaborationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState("potential");
  const [potentialCollaborators, setPotentialCollaborators] = useState<Collaborator[]>([]);
  const [myCollaborations, setMyCollaborations] = useState<Collaborator[]>([]);
  const [requests, setRequests] = useState<Collaborator[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch potential collaborators
  useEffect(() => {
    const fetchPotential = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE}/potential`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setPotentialCollaborators(res.data.collaborators || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchPotential();
  }, [token]);

  // Fetch my collaborations
  useEffect(() => {
    const fetchMine = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE}/mine`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMyCollaborations(res.data.collaborations || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchMine();
  }, [token]);

  // Fetch collaboration requests
  useEffect(() => {
    const fetchRequests = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE}/requests`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setRequests(res.data.requests || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchRequests();
  }, [token]);

  // Request collaboration
  const handleRequestCollab = async (id: string) => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.post(
        `${API_BASE}/request/${id}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Request sent ✅");
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to send request ❌");
    } finally {
      setLoading(false);
    }
  };

  // Accept/Decline request
  const handleRespondRequest = async (id: string, action: "accept" | "decline") => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await axios.put(
        `${API_BASE}/respond/${id}`,
        { action },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Response updated ✅");
      // Refresh requests
      setRequests((prev) => prev.filter((r) => r._id !== id));
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to respond ❌");
    } finally {
      setLoading(false);
    }
  };

  const filteredPotential = potentialCollaborators.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.startupName.toLowerCase().includes(search.toLowerCase()) ||
      c.field.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-sky-50 p-6 font-poppins">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {["potential", "my", "requests"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl font-semibold transition ${
                activeTab === tab ? "bg-sky-600 text-white" : "bg-white shadow hover:shadow-md"
              }`}
            >
              {tab === "potential" ? "Potential Collaborators" : tab === "my" ? "My Collaborations" : "Collaboration Requests"}
            </button>
          ))}
        </div>

        {/* Search */}
        {activeTab === "potential" && (
          <input
            type="text"
            placeholder="Search by name, startup, field..."
            className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-sky-400 focus:outline-none mb-6 text-gray-900 placeholder-gray-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}

        {/* Tab Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {activeTab === "potential" &&
            filteredPotential.map((c) => (
              <div key={c._id} className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition">
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">{c.name}</h3>
                  <p className="text-gray-600">{c.startupName}</p>
                  <p className="text-gray-500 text-sm">{c.location} | {c.field}</p>
                </div>
                <button
                  onClick={() => handleRequestCollab(c._id)}
                  disabled={loading}
                  className="mt-3 px-4 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition disabled:opacity-50"
                >
                  {loading ? "Sending..." : "Request Collaboration"}
                </button>
              </div>
            ))}

          {activeTab === "my" &&
            myCollaborations.map((c) => (
              <div key={c._id} className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
                <h3 className="font-semibold text-lg text-gray-800">{c.name}</h3>
                <p className="text-gray-600">{c.startupName}</p>
                <p className="text-gray-500 text-sm">{c.location} | {c.field}</p>
                <span className="mt-2 inline-block px-2 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  {c.status || "Accepted"}
                </span>
              </div>
            ))}

          {activeTab === "requests" &&
            requests.map((c) => (
              <div key={c._id} className="bg-white rounded-2xl shadow-md p-4 flex flex-col justify-between hover:shadow-lg transition">
                <div>
                  <h3 className="font-semibold text-lg text-gray-800">{c.name}</h3>
                  <p className="text-gray-600">{c.startupName}</p>
                  <p className="text-gray-500 text-sm">{c.location} | {c.field}</p>
                  <span className="mt-2 inline-block px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                    {c.status || "Pending"}
                  </span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button
                    onClick={() => handleRespondRequest(c._id, "accept")}
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition disabled:opacity-50"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => handleRespondRequest(c._id, "decline")}
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600 transition disabled:opacity-50"
                  >
                    Decline
                  </button>
                </div>
              </div>
            ))}
        </div>
      </motion.div>
    </main>
  );
};

export default CollaborationPage;
