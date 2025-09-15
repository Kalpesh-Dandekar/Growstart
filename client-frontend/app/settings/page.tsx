"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { HiOutlineMail, HiOutlineKey, HiOutlineBell } from "react-icons/hi";

const SETTINGS_API = "http://localhost:5000/api/settings";

const SettingsPage = () => {
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState(true);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) return;
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEmail(res.data.user.email);
      } catch (err) {
        console.error("Error fetching user:", err);
      }
    };
    fetchUser();
  }, [token]);

  // ✅ Update Email
  const handleUpdateEmail = async () => {
    if (!email) return alert("Email cannot be empty!");
    try {
      setLoading(true);
      const res = await axios.put(
        `${SETTINGS_API}/email`,
        { email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Email updated ✅");
    } catch (err: any) {
      console.error("Update email error:", err?.response?.data || err.message);
      alert(err?.response?.data?.message || "Failed to update email ❌");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Update Password
  const handleUpdatePassword = async () => {
    if (!currentPassword || !newPassword)
      return alert("Fill both password fields!");
    try {
      setLoading(true);
      const res = await axios.put(
        `${SETTINGS_API}/password`,
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(res.data.message || "Password updated ✅");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err: any) {
      console.error(
        "Update password error:",
        err?.response?.data || err.message
      );
      alert(
        err?.response?.data?.message || "Failed to update password ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto space-y-10"
      >
        {/* Account Settings */}
        <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-8 hover:border-pink-500/50 transition">
          <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600">
            Account Settings
          </h2>

          <div className="space-y-6">
            {/* Email */}
            <div className="flex flex-col md:flex-row md:items-center md:gap-6">
              <div className="flex items-center gap-2 text-gray-300 font-medium mb-2 md:mb-0 w-full md:w-1/4">
                <HiOutlineMail className="text-pink-400 text-xl" />
                <span>Email</span>
              </div>
              <div className="flex flex-col md:flex-row md:gap-4 w-full md:w-3/4">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none"
                  placeholder="Enter your email"
                />
                <button
                  onClick={handleUpdateEmail}
                  disabled={loading}
                  className="mt-2 md:mt-0 px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white font-medium hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? "Updating..." : "Update Email"}
                </button>
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col md:flex-row md:items-center md:gap-6">
              <div className="flex items-center gap-2 text-gray-300 font-medium mb-2 md:mb-0 w-full md:w-1/4">
                <HiOutlineKey className="text-orange-400 text-xl" />
                <span>Password</span>
              </div>
              <div className="flex flex-col md:flex-row md:gap-4 w-full md:w-3/4">
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none mb-2 md:mb-0"
                  placeholder="Current password"
                />
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500 focus:outline-none mb-2 md:mb-0"
                  placeholder="New password"
                />
                <button
                  onClick={handleUpdatePassword}
                  disabled={loading}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-400 to-teal-500 text-white font-medium hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? "Updating..." : "Update Password"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 flex items-center justify-between hover:border-pink-500/50 transition">
          <div className="flex items-center gap-2 text-gray-300 font-medium">
            <HiOutlineBell className="text-green-400 text-xl" />
            Notifications
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={notification}
              onChange={() => setNotification(!notification)}
              className="sr-only peer"
            />
            <div className="w-14 h-7 bg-gray-700 rounded-full peer peer-checked:bg-pink-500 peer-focus:ring-2 peer-focus:ring-pink-400 transition"></div>
            <div className="absolute left-1 top-1 w-5 h-5 bg-white rounded-full peer-checked:translate-x-7 transition shadow"></div>
          </label>
        </div>

        {/* About App */}
        <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
          <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600">
            About GrowStart
          </h2>
          <p className="text-gray-300 leading-relaxed">
            GrowStart is a smart startup growth ecosystem designed to help
            entrepreneurs accelerate their growth. Build professional profiles,
            find partners, hire talent, and run marketing campaigns effectively.
            <br />
            <br />
            <strong className="text-pink-400">Credits:</strong> Project Lead:
            Kalpesh K. Dandekar, Team Members: Aryan Dalvi, Atharva Bhopi,
            Khushi Chennuri
          </p>
        </div>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
          }}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 text-white font-bold hover:opacity-90 transition"
        >
          Logout
        </button>
      </motion.div>
    </main>
  );
};

export default SettingsPage;
