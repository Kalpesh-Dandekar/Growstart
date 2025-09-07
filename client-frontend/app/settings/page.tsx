"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";

const API_BASE = "http://localhost:5000/api/auth";

const SettingsPage = () => {
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(true);

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch user info
  useEffect(() => {
    const fetchUser = async () => {
      if (!token) return;
      try {
        const res = await axios.get(`${API_BASE}/me`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEmail(res.data.user.email);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    fetchUser();
  }, [token]);

  // Update email
  const handleUpdateEmail = async () => {
    if (!email) return alert("Email cannot be empty!");
    try {
      setLoading(true);
      const res = await axios.put(
        `${API_BASE}/update-email`,
        { email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Email updated ✅");
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update email ❌");
    } finally {
      setLoading(false);
    }
  };

  // Update password
  const handleUpdatePassword = async () => {
    if (!currentPassword || !newPassword) return alert("Fill both password fields!");
    try {
      setLoading(true);
      const res = await axios.put(
        `${API_BASE}/update-password`,
        { oldPassword: currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Password updated ✅");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err: any) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update password ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-sky-50 p-8 font-poppins">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto space-y-8"
      >
        {/* Account Settings */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Account Settings</h2>

          <div className="space-y-4">
            {/* Email */}
            <div>
              <label className="block mb-1 text-gray-800 font-medium">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-sky-400 focus:outline-none text-gray-900 placeholder-gray-400"
                placeholder="Enter your email"
              />
              <button
                onClick={handleUpdateEmail}
                disabled={loading}
                className="mt-2 px-5 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 transition disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Email"}
              </button>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 text-gray-800 font-medium">Current Password</label>
              <input
                type="password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-sky-400 focus:outline-none text-gray-900 placeholder-gray-400"
                placeholder="Enter current password"
              />
              <label className="block mb-1 mt-2 text-gray-800 font-medium">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-sky-400 focus:outline-none text-gray-900 placeholder-gray-400"
                placeholder="Enter new password"
              />
              <button
                onClick={handleUpdatePassword}
                disabled={loading}
                className="mt-2 px-5 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition disabled:opacity-50"
              >
                {loading ? "Updating..." : "Update Password"}
              </button>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition">
          <span className="text-gray-800 font-medium">Notifications</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notification}
              onChange={() => setNotification(!notification)}
              className="sr-only peer"
            />
            <div className="w-12 h-6 bg-gray-300 rounded-full peer peer-checked:bg-sky-600 peer-focus:ring-2 peer-focus:ring-sky-400 transition"></div>
            <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full peer-checked:translate-x-6 transition shadow"></div>
          </label>
        </div>

        {/* About App */}
        <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">About GrowStart</h2>
          <p className="text-gray-700 leading-relaxed">
            GrowStart is a smart startup growth ecosystem designed to help entrepreneurs accelerate their growth.
            Build professional profiles, find partners, hire talent, and run marketing campaigns effectively.
            <br /><br />
            <strong>Credits:</strong> Project Lead: Kalpesh K. Dandekar, Team Members: Aryan Dalvi, Atharva Bhopi, Khushi Chennuri
          </p>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
          className="w-full bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition"
        >
          Logout
        </button>
      </motion.div>
    </main>
  );
};

export default SettingsPage;
