"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  UserPlus,
  MessageCircle,
  Inbox,
  Users,
  Handshake,
} from "lucide-react";

// Dummy current user
const currentUser = {
  id: "user1",
  city: "Mumbai",
  field: "Tech",
};

// Dummy data
const dummyPotential = [
  { id: "1", name: "Rohit Patel", startupName: "TechNova", city: "Mumbai", field: "Tech" },
  { id: "2", name: "Krish Mehta", startupName: "HealthPlus", city: "Pune", field: "Health" },
  { id: "3", name: "Raj Joshi", startupName: "EduSmart", city: "Bangalore", field: "Education" },
  { id: "4", name: "Rhea Kapoor", startupName: "FinGrow", city: "Delhi", field: "Finance" },
  { id: "5", name: "Vivaan Shah", startupName: "AgriTech", city: "Mumbai", field: "Tech" },
  { id: "6", name: "Ishita Reddy", startupName: "GreenEnergy", city: "Hyderabad", field: "Energy" },
  { id: "7", name: "Karan Singh", startupName: "BuildSmart", city: "Mumbai", field: "Construction" },
];

const dummyMyCollabs = [
  { id: "8", name: "Riya Sharma", startupName: "FinGrow", city: "Delhi", field: "Finance", status: "Active" },
  { id: "9", name: "Aarav Desai", startupName: "HealthWave", city: "Pune", field: "Health", status: "Active" },
];

const dummyRequests = [
  { id: "10", name: "Vikram Singh", startupName: "AgriTech", city: "Mumbai", field: "Tech", status: "Pending" },
  { id: "11", name: "Tanya Joshi", startupName: "EduPlus", city: "Bangalore", field: "Education", status: "Pending" },
];

const CollaborationPage = () => {
  const [activeTab, setActiveTab] = useState<"potential" | "my" | "requests">("potential");
  const [search, setSearch] = useState("");

  const filteredPotential = dummyPotential.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.startupName.toLowerCase().includes(search.toLowerCase()) ||
      c.field.toLowerCase().includes(search.toLowerCase())
  );

  const renderCard = (c: any, type: "potential" | "my" | "requests") => {
    const highlight = c.city === currentUser.city || c.field === currentUser.field;

    return (
      <motion.div
        key={c.id}
        whileHover={{ scale: 1.03 }}
        className={`rounded-2xl p-5 flex flex-col justify-between shadow-lg transition border ${
          highlight
            ? "border-pink-500/60 shadow-pink-500/30"
            : "border-gray-700/50"
        } bg-gray-800/70`}
      >
        <div>
          <h3 className="font-semibold text-lg text-white">{c.name}</h3>
          <p className="text-gray-300">{c.startupName}</p>
          <p className="text-gray-400 text-sm">{c.city} | {c.field}</p>

          {type === "my" && (
            <span className="mt-2 inline-block px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-sm">
              {c.status || "Accepted"}
            </span>
          )}
          {type === "requests" && (
            <span className="mt-2 inline-block px-2 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm">
              {c.status || "Pending"}
            </span>
          )}
        </div>

        <div className="flex gap-2 mt-4">
          {type === "potential" && (
            <>
              <button className="flex-1 px-3 py-2 rounded-xl flex items-center justify-center gap-1 bg-gradient-to-r from-pink-500 via-orange-400 to-yellow-400 text-white font-medium hover:opacity-90 transition">
                <UserPlus className="w-4 h-4" /> Request
              </button>
              <button className="flex-1 px-3 py-2 bg-gray-700 text-gray-200 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-600 transition">
                <MessageCircle className="w-4 h-4" /> Message
              </button>
            </>
          )}
          {type === "requests" && (
            <>
              <button className="flex-1 px-3 py-2 rounded-xl bg-gradient-to-r from-green-400 to-teal-400 text-white font-medium hover:opacity-90 transition">
                Accept
              </button>
              <button className="flex-1 px-3 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-500 text-white font-medium hover:opacity-90 transition">
                Decline
              </button>
            </>
          )}
          {type === "my" && (
            <button className="flex-1 px-3 py-2 bg-gray-700 text-gray-200 rounded-xl flex items-center justify-center gap-1 hover:bg-gray-600 transition">
              <MessageCircle className="w-4 h-4" /> Chat
            </button>
          )}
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
        <div className="grid md:grid-cols-2 gap-6">
          {activeTab === "potential" && filteredPotential.map((c) => renderCard(c, "potential"))}
          {activeTab === "my" && dummyMyCollabs.map((c) => renderCard(c, "my"))}
          {activeTab === "requests" && dummyRequests.map((c) => renderCard(c, "requests"))}
        </div>
      </motion.div>
    </main>
  );
};

export default CollaborationPage;
