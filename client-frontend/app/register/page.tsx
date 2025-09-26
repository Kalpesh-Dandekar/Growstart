"use client";

import { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import toast, { Toaster } from "react-hot-toast";

export default function RegisterPage() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const [step, setStep] = useState(1);
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"freelancer" | "startup">("freelancer");

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "freelancer",
    // startup
    startupName: "",
    location: "",
    startupField: "",
    // freelancer
    skills: "",
    experience: "",
    rate: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const payload = {
        ...formData,
        role,
        skills: formData.skills ? formData.skills.split(",").map((s) => s.trim()) : [],
      };

      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Account created successfully! 🚀");
        setStep(1);
        setFormData({
          username: "",
          email: "",
          password: "",
          role: "freelancer",
          startupName: "",
          location: "",
          startupField: "",
          skills: "",
          experience: "",
          rate: "",
        });
      } else {
        toast.error(data.message || "Something went wrong ❌");
      }
    } catch (err) {
      toast.error("Server error. Please try again later.");
      console.error(err);
    }
  };

  return (
    <main className="relative min-h-screen flex items-start justify-center font-poppins overflow-hidden bg-gray-900 pt-28 px-4">
      {/* Glowing background blobs */}
      <div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-pink-500 rounded-full opacity-30 blur-3xl animate-slowSpin"></div>
      <div className="absolute bottom-[-60px] right-[-60px] w-96 h-96 bg-purple-600 rounded-full opacity-30 blur-3xl animate-slowSpinReverse"></div>

      <Toaster position="top-right" reverseOrder={false} />

      {/* Card */}
      <div
        className="w-full max-w-2xl md:max-w-3xl bg-gray-800/70 border border-gray-700 rounded-3xl shadow-2xl p-10 md:p-16 flex flex-col items-center z-10 hover:border-pink-500/50 transition"
        data-aos="fade-up"
      >
        {/* Role Toggle */}
        <div className="flex gap-4 mb-6">
          <button
            type="button"
            onClick={() => setRole("freelancer")}
            className={`px-6 py-2 rounded-xl font-semibold ${
              role === "freelancer"
                ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Freelancer
          </button>
          <button
            type="button"
            onClick={() => setRole("startup")}
            className={`px-6 py-2 rounded-xl font-semibold ${
              role === "startup"
                ? "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white shadow-lg"
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
          >
            Startup
          </button>
        </div>

        {/* Step Labels */}
        <div className="flex justify-between w-full mb-2 text-gray-400 text-sm md:text-base font-medium">
          <span
            className={
              step >= 1
                ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 font-semibold"
                : ""
            }
          >
            Account Info
          </span>
          <span
            className={
              step >= 2
                ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 font-semibold"
                : ""
            }
          >
            {role === "freelancer" ? "Profile Info" : "Startup Info"}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
          <div
            className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 h-2 rounded-full transition-all duration-500"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-center">
          Join GrowStart
        </h1>
        <p className="text-gray-400 mb-6 text-center text-sm md:text-base">
          {step === 1
            ? "Create your account and start your journey."
            : role === "freelancer"
            ? "Tell us about your skills."
            : "Tell us about your startup."}
        </p>

        <form className="w-full space-y-4" onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              <InputField
                id="username"
                label="Username"
                type="text"
                placeholder="Enter your username"
                value={formData.username}
                onChange={handleChange}
              />
              <InputField
                id="email"
                label="Email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
              />
              <div className="relative">
                <InputField
                  id="password"
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter a strong password"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute top-10 right-3 text-gray-400 hover:text-pink-400"
                >
                  {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
                </button>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="w-full bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:opacity-90 text-white font-bold py-3 rounded-2xl shadow-md transition duration-200 mt-2"
              >
                Next
              </button>
            </>
          ) : role === "startup" ? (
            <>
              <InputField
                id="startupName"
                label="Startup Name"
                type="text"
                placeholder="Enter your startup name"
                value={formData.startupName}
                onChange={handleChange}
              />
              <InputField
                id="location"
                label="Location"
                type="text"
                placeholder="Enter your location"
                value={formData.location}
                onChange={handleChange}
              />
              <InputField
                id="startupField"
                label="Startup Field"
                type="text"
                placeholder="Enter your startup's field"
                value={formData.startupField}
                onChange={handleChange}
              />
              <div className="flex justify-between mt-2">
                <button
                  type="button"
                  onClick={handleBack}
                  className="bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-3 px-6 rounded-2xl shadow transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:opacity-90 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition"
                >
                  Register
                </button>
              </div>
            </>
          ) : (
            <>
              <InputField
                id="skills"
                label="Skills"
                type="text"
                placeholder="e.g. React, Node.js, Figma"
                value={formData.skills}
                onChange={handleChange}
              />
              <InputField
                id="experience"
                label="Experience"
                type="text"
                placeholder="e.g. 3 years"
                value={formData.experience}
                onChange={handleChange}
              />
              <InputField
                id="rate"
                label="Rate"
                type="text"
                placeholder="e.g. $25/hr"
                value={formData.rate}
                onChange={handleChange}
              />
              <div className="flex justify-between mt-2">
                <button
                  type="button"
                  onClick={handleBack}
                  className="bg-gray-700 hover:bg-gray-600 text-gray-300 font-semibold py-3 px-6 rounded-2xl shadow transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:opacity-90 text-white font-bold py-3 px-6 rounded-2xl shadow-md transition"
                >
                  Register
                </button>
              </div>
            </>
          )}
        </form>

        <p className="text-gray-400 mt-6 text-sm text-center">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:underline font-semibold"
          >
            Login
          </a>
        </p>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes slowSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes slowSpinReverse {
          0% {
            transform: rotate(360deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        .animate-slowSpin {
          animation: slowSpin 60s linear infinite;
        }
        .animate-slowSpinReverse {
          animation: slowSpinReverse 60s linear infinite;
        }
      `}</style>
    </main>
  );
}

// Reusable Input Component
const InputField = ({ id, label, type, placeholder, value, onChange }: any) => (
  <div className="flex flex-col mb-4 w-full">
    <label htmlFor={id} className="mb-1 font-medium text-gray-300 text-base">
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-5 py-3 border border-gray-700 bg-gray-900 rounded-2xl focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 text-gray-200 placeholder-gray-500 transition duration-200 shadow-sm text-base"
      required
    />
  </div>
);
