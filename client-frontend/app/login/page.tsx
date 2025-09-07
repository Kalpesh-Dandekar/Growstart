"use client";

import { useEffect, useState } from "react";
// For App Router in Next.js 13+, use useRouter from "next/navigation"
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
        // ✅ Save token and user data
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
    <main className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-sky-50 flex items-center justify-center pt-20 font-poppins relative overflow-hidden">
      <div className="absolute top-[-80px] left-[-80px] w-64 h-64 bg-yellow-200 rounded-full opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-orange-200 rounded-full opacity-20 animate-pulse"></div>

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
            disabled={loading}
            className="w-full bg-orange-400 hover:bg-orange-500 text-white font-semibold py-3 rounded-xl shadow-md transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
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
