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
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    startupName: "",
    location: "",
    startupField: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "Account created successfully! 🚀");
        setStep(1);
        setFormData({
          username: "",
          email: "",
          password: "",
          startupName: "",
          location: "",
          startupField: "",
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
    <main className="relative min-h-screen flex items-start justify-center font-poppins overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-orange-50 pt-28 px-4">
      {/* Floating background shapes */}
      <div className="absolute top-[-50px] left-[-50px] w-72 h-72 bg-orange-200 rounded-full opacity-30 animate-slowSpin"></div>
      <div className="absolute bottom-[-60px] right-[-60px] w-96 h-96 bg-indigo-200 rounded-full opacity-30 animate-slowSpinReverse"></div>

      {/* Toast */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Card */}
      <div
        className="w-full max-w-2xl md:max-w-3xl bg-white rounded-3xl shadow-2xl p-10 md:p-16 flex flex-col items-center z-10"
        data-aos="fade-up"
      >
        {/* Step Labels */}
        <div className="flex justify-between w-full mb-2 text-gray-600 text-sm md:text-base font-medium">
          <span className={step >= 1 ? "text-orange-500 font-semibold" : ""}>
            Account Info
          </span>
          <span className={step >= 2 ? "text-orange-500 font-semibold" : ""}>
            Startup Info
          </span>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
          <div
            className="bg-orange-500 h-2 rounded-full transition-all duration-500"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-indigo-700 mb-2 text-center">
          Join <span className="text-orange-500">GrowStart</span>
        </h1>
        <p className="text-gray-600 mb-6 text-center text-sm md:text-base">
          {step === 1
            ? "Create your account and start your journey."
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
                  className="absolute top-10 right-3 text-gray-500 hover:text-orange-500"
                >
                  {showPassword ? (
                    <AiOutlineEyeInvisible size={20} />
                  ) : (
                    <AiOutlineEye size={20} />
                  )}
                </button>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-2xl shadow-md hover:shadow-lg transition duration-200 mt-2"
              >
                Next
              </button>
            </>
          ) : (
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
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-2xl shadow transition"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-2xl shadow-md hover:shadow-lg transition"
                >
                  Register
                </button>
              </div>
            </>
          )}
        </form>

        <p className="text-gray-600 mt-6 text-sm text-center">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-orange-500 hover:underline font-semibold"
          >
            Login
          </a>
        </p>
      </div>

      {/* Custom Animations */}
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
const InputField = ({
  id,
  label,
  type,
  placeholder,
  value,
  onChange,
}: any) => (
  <div className="flex flex-col mb-4 w-full">
    <label
      htmlFor={id}
      className="mb-1 font-medium text-gray-800 text-base"
    >
      {label}
    </label>
    <input
      type={type}
      id={id}
      name={id}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full px-5 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition duration-200 shadow-sm text-gray-900 text-base"
      required
    />
  </div>
);
