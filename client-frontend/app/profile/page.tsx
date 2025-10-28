"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import {
  HiOutlineUser,
  HiOutlineOfficeBuilding,
  HiOutlineGlobeAlt,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineBriefcase,
  HiOutlineCalendar,
  HiOutlineUsers,
  HiOutlineLightBulb,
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
  founderName?: string;
  contactEmail?: string;
  contactPhone?: string;
  startupName: string;
  description: string;
  website?: string;
  socialLinks?: SocialLinks;
  logo?: string;
  industry?: string;
  location?: string;
  foundedYear?: string;
  teamSize?: string;
  stage?: string;
  milestones?: string[];
  rawMaterials?: string[];
  goals?: string[];
  collaborationInterest?: string;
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
    founderName: "",
    contactEmail: "",
    contactPhone: "",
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
    industry: "",
    location: "",
    foundedYear: "",
    teamSize: "",
    stage: "Idea",
    milestones: [],
    rawMaterials: [],
    goals: [],
    collaborationInterest: "",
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
          ...formData,
          ...data,
          stage: data.stage || "Idea",
          milestones: data.milestones || [],
          rawMaterials: data.rawMaterials || [],
          goals: data.goals || [],
          collaborationInterest: data.collaborationInterest || "",
          socialLinks: {
            linkedin: data.socialLinks?.linkedin || "",
            twitter: data.socialLinks?.twitter || "",
            instagram: data.socialLinks?.instagram || "",
            facebook: data.socialLinks?.facebook || "",
          },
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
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

  const handleArrayChange = (field: "milestones" | "rawMaterials" | "goals", index: number, value: string) => {
    const updated = [...(formData[field] || [])];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, [field]: updated }));
  };

  const addArrayItem = (field: "milestones" | "rawMaterials" | "goals") => {
    setFormData((prev) => ({
      ...prev,
      [field]: [...(prev[field] || []), ""],
    }));
  };

  const removeArrayItem = (field: "milestones" | "rawMaterials" | "goals", index: number) => {
    const updated = [...(formData[field] || [])];
    updated.splice(index, 1);
    setFormData((prev) => ({ ...prev, [field]: updated }));
  };

  const handleSave = async () => {
    if (!token) {
      alert("Not authorized");
      return;
    }
    if (!formData.username.trim() || !formData.startupName.trim()) {
      alert("Username and Startup Name are required");
      return;
    }
    const payload = { ...formData, stage: formData.stage || "Idea" };
    try {
      const res = await axios.post(API_BASE, payload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = res.data.profile || res.data;
      setProfile(data);
      setEditing(false);
      alert("Profile updated");
    } catch (err) {
      console.error("Save profile error:", err);
      alert("Failed to save profile");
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
        className="max-w-6xl mx-auto"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
          {profile ? "My Profile" : "Create Your Profile"}
        </h1>
        <p className="text-gray-400 mb-8">Build your startup’s growth identity</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField icon={<HiOutlineUser />} label="Username" name="username" value={formData.username} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlineOfficeBuilding />} label="Startup Name" name="startupName" value={formData.startupName} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlineMail />} label="Contact Email" name="contactEmail" value={formData.contactEmail} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlinePhone />} label="Contact Phone" name="contactPhone" value={formData.contactPhone} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlineBriefcase />} label="Industry" name="industry" value={formData.industry} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlineLocationMarker />} label="Location" name="location" value={formData.location} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlineCalendar />} label="Founded Year" name="foundedYear" value={formData.foundedYear} editing={editing} handleChange={handleChange} />
          <InputField icon={<HiOutlineUsers />} label="Team Size" name="teamSize" value={formData.teamSize} editing={editing} handleChange={handleChange} />
        </div>
        <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 mt-6">
          <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
            <HiOutlineLightBulb /> Collaboration Interest
          </h3>
          {editing ? (
            <input
              name="collaborationInterest"
              value={formData.collaborationInterest || ""}
              onChange={handleChange}
              placeholder="e.g., Marketing, Product Development"
              className="w-full p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
            />
          ) : (
            <p className="text-gray-400">{formData.collaborationInterest || "Not specified"}</p>
          )}
        </div>
        {["rawMaterials", "goals", "milestones"].map((field) => (
          <div key={field} className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 mt-6">
            <h3 className="text-xl font-semibold mb-3 capitalize">{field.replace(/([A-Z])/g, " $1")}</h3>
            {editing ? (
              <>
                {(formData as any)[field]?.map((item: string, i: number) => (
                  <div key={i} className="flex gap-3 mb-3">
                    <input
                      type="text"
                      value={item}
                      onChange={(e) => handleArrayChange(field as any, i, e.target.value)}
                      className="flex-1 p-3 rounded-xl bg-gray-900 border border-gray-700 text-gray-200"
                      placeholder={`Enter ${field.slice(0, -1)} ${i + 1}`}
                    />
                    <button
                      onClick={() => removeArrayItem(field as any, i)}
                      className="px-3 py-2 bg-red-600 rounded-lg text-white hover:bg-red-500"
                    >
                      ✖
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addArrayItem(field as any)}
                  className="mt-2 px-4 py-2 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 rounded-xl text-white font-medium"
                >
                  + Add {field.slice(0, -1)}
                </button>
              </>
            ) : (
              <ul className="list-disc pl-6 text-gray-300">
                {(formData as any)[field]?.length
                  ? (formData as any)[field].map((m: string, i: number) => <li key={i}>{m}</li>)
                  : "No entries added yet"}
              </ul>
            )}
          </div>
        ))}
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

function InputField({ icon, label, name, value, editing, handleChange }: any) {
  return (
    <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 hover:border-pink-500/50 transition">
      <div className="flex items-center gap-3 mb-2">
        {icon}
        <h3 className="text-xl font-semibold">{label}</h3>
      </div>
      {editing ? (
        <input
          name={name}
          value={value || ""}
          onChange={handleChange}
          className="w-full p-3 rounded-xl border border-gray-700 bg-gray-900 text-gray-200 placeholder-gray-500 focus:ring-2 focus:ring-pink-500"
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      ) : (
        <p className="text-gray-400">{value || "Not set"}</p>
      )}
    </div>
  );
}
