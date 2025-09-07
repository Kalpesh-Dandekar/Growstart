"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  HiOutlineUser,
  HiOutlineOfficeBuilding,
  HiOutlineGlobeAlt,
} from "react-icons/hi";

interface Profile {
  username: string;
  startupName: string;
  description: string;
  website?: string;
  socialLinks?: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    facebook?: string;
  };
  logo?: string;
}

const API_BASE = "http://localhost:5000/api/profile";

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState<Profile>({
    username: "",
    startupName: "",
    description: "",
    website: "",
    socialLinks: {
      linkedin: "",
      twitter: "",
      instagram: "",
      facebook: "",
    },
    logo: "",
  });

  // ✅ Get token from localStorage (set by login)
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // Fetch profile
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get(API_BASE, {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = res.data.profile || res.data;

        setProfile(data);
        setFormData(data);
      } catch (err) {
        console.error("Fetch profile error:", err);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    if (name.startsWith("socialLinks.")) {
      const key = name.split(".")[1];
      setFormData((prev) => ({
        ...prev,
        socialLinks: { ...prev.socialLinks, [key]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = async () => {
    if (!token) {
      alert("Not authorized ❌");
      return;
    }

    try {
      const res = await axios.post(API_BASE, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = res.data.profile || res.data;

      setProfile(data);
      setFormData(data);
      setEditing(false);
      alert("Profile updated ✅");
    } catch (err) {
      console.error("Save profile error:", err);
      alert("Failed to save profile ❌");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold text-gray-600">
        Loading Profile...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-sky-50 p-8 font-poppins">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {profile ? "My Profile" : "Create Your Profile"}
          </h1>
          <p className="text-gray-600 text-lg">
            Manage your startup information and keep it up to date.
          </p>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Username */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <HiOutlineUser className="text-sky-500 text-2xl" />
              <h3 className="text-xl font-semibold text-gray-800">Username</h3>
            </div>
            {editing ? (
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Enter your username"
              />
            ) : (
              <p className="text-gray-600">{profile?.username || "Not set"}</p>
            )}
          </div>

          {/* Startup Name */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <HiOutlineOfficeBuilding className="text-orange-500 text-2xl" />
              <h3 className="text-xl font-semibold text-gray-800">Startup Name</h3>
            </div>
            {editing ? (
              <input
                name="startupName"
                value={formData.startupName}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="Enter your startup name"
              />
            ) : (
              <p className="text-gray-600">{profile?.startupName || "Not set"}</p>
            )}
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition md:col-span-2">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Description</h3>
            {editing ? (
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 min-h-[120px]"
                placeholder="Write something about your startup..."
              />
            ) : (
              <p className="text-gray-600">
                {profile?.description || "No description provided"}
              </p>
            )}
          </div>

          {/* Website */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <div className="flex items-center gap-3 mb-2">
              <HiOutlineGlobeAlt className="text-green-500 text-2xl" />
              <h3 className="text-xl font-semibold text-gray-800">Website</h3>
            </div>
            {editing ? (
              <input
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                placeholder="https://yourstartup.com"
              />
            ) : (
              <p className="text-gray-600">{profile?.website || "Not set"}</p>
            )}
          </div>

          {/* Social Links */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Social Links</h3>
            {editing ? (
              <div className="space-y-2">
                {["linkedin", "twitter", "instagram", "facebook"].map((key) => (
                  <input
                    key={key}
                    name={`socialLinks.${key}`}
                    value={formData.socialLinks?.[key as keyof typeof formData.socialLinks] || ""}
                    onChange={handleChange}
                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                    className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
                  />
                ))}
              </div>
            ) : (
              <ul className="space-y-1 text-gray-600">
                {Object.entries(profile?.socialLinks || {}).map(
                  ([key, value]) =>
                    value && (
                      <li key={key}>
                        <span className="capitalize">{key}:</span> {value}
                      </li>
                    )
                )}
              </ul>
            )}
          </div>

          {/* Logo */}
          <div className="bg-white rounded-2xl shadow-md p-6 hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Logo</h3>
            {editing ? (
              <input
                type="text"
                name="logo"
                value={formData.logo}
                onChange={handleChange}
                placeholder="Enter logo URL"
                className="w-full p-3 rounded-xl border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            ) : formData.logo ? (
              <img src={formData.logo} alt="Logo" className="h-20 rounded-xl object-contain" />
            ) : (
              <p className="text-gray-600">No logo uploaded</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          {editing ? (
            <>
              <button
                onClick={handleSave}
                className="px-6 py-3 rounded-xl bg-sky-600 text-white font-medium hover:bg-sky-700 transition"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  setFormData(profile || formData);
                }}
                className="px-6 py-3 rounded-xl border border-gray-400 text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </motion.div>
    </main>
  );
}
