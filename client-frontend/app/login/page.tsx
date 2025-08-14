"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
// @ts-ignore
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const LoginPage: React.FC = () => {
  const router = useRouter();
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [startupName, setStartupName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // TODO: Replace with actual authentication logic
    if (username && startupName && password) {
      // After successful login, redirect to Dashboard
      router.push("/dashboard");
    } else {
      alert("Please fill in all fields!");
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-sky-50 flex items-center justify-center pt-20 font-poppins relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-[-80px] left-[-80px] w-64 h-64 bg-yellow-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>

      {/* White Card */}
      <div
        className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl p-12 relative z-10"
        data-aos="fade-up"
      >
        <h2 className="text-4xl font-bold mb-10 text-yellow-400 text-center">
          Welcome Back
        </h2>

        <form className="space-y-6 text-black" onSubmit={handleLogin}>
          <div>
            <label className="block mb-2 text-gray-800 font-medium">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full rounded-xl bg-white border border-gray-300 px-6 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 text-gray-800 font-medium">Startup Name</label>
            <input
              type="text"
              placeholder="Enter your startup name"
              className="w-full rounded-xl bg-white border border-gray-300 px-6 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition"
              required
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
            />
          </div>

          <div className="relative">
            <label className="block mb-2 text-gray-800 font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full rounded-xl bg-white border border-gray-300 px-6 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-xl shadow-md transition"
          >
            Login
          </button>

          <p className="text-center text-gray-700">
            Don’t have an account?{" "}
            <a href="/register" className="text-yellow-500 hover:underline font-semibold">
              Register
            </a>
          </p>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
