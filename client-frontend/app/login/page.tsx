"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const LoginPage = () => {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [startupName, setStartupName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username || !startupName || !password) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, startupName, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Login failed ❌");
      } else {
        alert("Login successful ✅");
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong ⚠️");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center pt-20 font-poppins relative overflow-hidden">
      {/* Glowing background blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-64 h-64 bg-pink-500 rounded-full opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-purple-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>

      <div
        className="w-full max-w-3xl bg-gray-800/70 border border-gray-700 rounded-3xl shadow-2xl p-12 relative z-10 hover:border-pink-500/50 transition"
        data-aos="fade-up"
      >
        <h2 className="text-4xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-center">
          Welcome Back
        </h2>

        <form className="space-y-6" onSubmit={handleLogin}>
          {/* Username */}
          <div>
            <label className="block mb-2 text-gray-300 font-medium">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full rounded-xl bg-gray-900 border border-gray-700 px-6 py-3 placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Startup Name */}
          <div>
            <label className="block mb-2 text-gray-300 font-medium">Startup Name</label>
            <input
              type="text"
              placeholder="Enter your startup name"
              className="w-full rounded-xl bg-gray-900 border border-gray-700 px-6 py-3 placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
              value={startupName}
              onChange={(e) => setStartupName(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label className="block mb-2 text-gray-300 font-medium">Password</label>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="w-full rounded-xl bg-gray-900 border border-gray-700 px-6 py-3 placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div
              className="absolute right-4 top-[42px] cursor-pointer text-gray-400 hover:text-pink-400 transition"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:opacity-90 text-white font-semibold py-3 rounded-xl shadow-md transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register Link */}
          <p className="text-center text-gray-400">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 hover:underline font-semibold"
            >
              Register
            </a>
          </p>
        </form>
      </div>
    </main>
  );
};

export default LoginPage;
