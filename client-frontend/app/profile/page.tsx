"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  HiOutlineUser,
  HiOutlineOfficeBuilding,
  HiOutlineGlobeAlt,
} from "react-icons/hi";
import { FaLinkedin, FaTwitter, FaInstagram, FaFacebook } from "react-icons/fa";

interface SocialLinks {
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
}

interface Profile {
  username: string;
  startupName: string;
  description: string;
  website?: string;
  socialLinks?: SocialLinks;
  logo?: string;
}

const socialIcons: Record<keyof SocialLinks, JSX.Element> = {
  linkedin: <FaLinkedin className="w-4 h-4" />,
  twitter: <FaTwitter className="w-4 h-4" />,
  instagram: <FaInstagram className="w-4 h-4" />,
  facebook: <FaFacebook className="w-4 h-4" />,
};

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

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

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
        setFormData({
          username: data.username || "",
          startupName: data.startupName || "",
          description: data.description || "",
          website: data.website || "",
          socialLinks: {
            linkedin: data.socialLinks?.linkedin || "",
            twitter: data.socialLinks?.twitter || "",
            instagram: data.socialLinks?.instagram || "",
            facebook: data.socialLinks?.facebook || "",
          },
          logo: data.logo || "",
        });
        setProfile(data);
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
      setFormData({
        username: data.username || "",
        startupName: data.startupName || "",
        description: data.description || "",
        website: data.website || "",
        socialLinks: {
          linkedin: data.socialLinks?.linkedin || "",
          twitter: data.socialLinks?.twitter || "",
          instagram: data.socialLinks?.instagram || "",
          facebook: data.socialLinks?.facebook || "",
        },
        logo: data.logo || "",
      });
      setProfile(data);
      setEditing(false);
      alert("Profile updated ✅");
    } catch (err) {
      console.error("Save profile error:", err);
      alert("Failed to save profile ❌");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-lg font-semibold text-gray-300">
        Loading Profile...
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 p-8 font-poppins text-white">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-5xl mx-auto"
      >
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 mb-2">
            {profile ? "My Profile" : "Create Your Profile"}
          </h1>
          <p className="text-gray-400 text-lg">
            Manage your startup information and keep it up to date.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Username */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
            <div className="flex items-center gap-3 mb-2">
              <HiOutlineUser className="text-pink-400 text-2xl" />
              <h3 className="text-xl font-semibold">Username</h3>
            </div>
            {editing ? (
              <input
                name="username"
                value={formData.username || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-pink-500"
                placeholder="Enter your username"
              />
            ) : (
              <p className="text-gray-400">{profile?.username || "Not set"}</p>
            )}
          </div>

          {/* Startup Name */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
            <div className="flex items-center gap-3 mb-2">
              <HiOutlineOfficeBuilding className="text-orange-400 text-2xl" />
              <h3 className="text-xl font-semibold">Startup Name</h3>
            </div>
            {editing ? (
              <input
                name="startupName"
                value={formData.startupName || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500"
                placeholder="Enter your startup name"
              />
            ) : (
              <p className="text-gray-400">{profile?.startupName || "Not set"}</p>
            )}
          </div>

          {/* Description */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition md:col-span-2">
            <h3 className="text-xl font-semibold mb-2">Description</h3>
            {editing ? (
              <textarea
                name="description"
                value={formData.description || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500 min-h-[120px]"
                placeholder="Write something about your startup..."
              />
            ) : (
              <p className="text-gray-400">
                {profile?.description || "No description provided"}
              </p>
            )}
          </div>

          {/* Website */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
            <div className="flex items-center gap-3 mb-2">
              <HiOutlineGlobeAlt className="text-green-400 text-2xl" />
              <h3 className="text-xl font-semibold">Website</h3>
            </div>
            {editing ? (
              <input
                name="website"
                value={formData.website || ""}
                onChange={handleChange}
                className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500"
                placeholder="https://yourstartup.com"
              />
            ) : (
              <p className="text-gray-400">{profile?.website || "Not set"}</p>
            )}
          </div>

          {/* Social Links */}
          <div className="md:col-span-2 bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
            <h3 className="text-xl font-semibold mb-2">Social Links</h3>
            <div className="flex flex-wrap gap-4">
              {(["linkedin", "twitter", "instagram", "facebook"] as (keyof SocialLinks)[]).map((key) =>
                editing ? (
                  <input
                    key={key}
                    name={`socialLinks.${key}`}
                    value={formData.socialLinks?.[key] || ""}
                    onChange={handleChange}
                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                    className="w-full md:w-[220px] p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500"
                  />
                ) : profile?.socialLinks?.[key] ? (
                  <a
                    key={key}
                    href={profile.socialLinks[key] || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white text-sm font-medium hover:opacity-90 transition"
                  >
                    {socialIcons[key]} {key.charAt(0).toUpperCase() + key.slice(1)}
                  </a>
                ) : null
              )}
            </div>
          </div>

          {/* Logo */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
            <h3 className="text-xl font-semibold mb-2">Logo</h3>
            {editing ? (
              <input
                type="text"
                name="logo"
                value={formData.logo || ""}
                onChange={handleChange}
                placeholder="Enter logo URL"
                className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500"
              />
            ) : formData.logo ? (
              <img
                src={formData.logo}
                alt="Logo"
                className="h-20 rounded-xl border border-gray-700 object-contain p-2 bg-gray-900"
              />
            ) : (
              <p className="text-gray-400">No logo uploaded</p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4">
          {editing ? (
            <>
              <button
                onClick={handleSave}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white font-medium hover:opacity-90 transition"
              >
                Save Changes
              </button>
              <button
                onClick={() => {
                  setEditing(false);
                  setFormData(profile || formData);
                }}
                className="px-6 py-3 rounded-xl border border-gray-700 text-gray-300 hover:bg-gray-800 transition"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditing(true)}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-green-400 to-teal-500 text-white font-medium hover:opacity-90 transition"
            >
              Edit Profile
            </button>
          )}
        </div>
      </motion.div>
    </main>
  );
}
