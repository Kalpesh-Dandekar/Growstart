"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import toast, { Toaster } from "react-hot-toast";

const LoginPage = () => {
  const router = useRouter();

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<"freelancer" | "startup">("freelancer");
  const [email, setEmail] = useState("");
  const [startupName, setStartupName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password || (role === "startup" && !startupName)) {
      toast.error("Please fill in all required fields!");
      return;
    }

    try {
      setLoading(true);

      const payload =
        role === "startup"
          ? { email, startupName, password }
          : { email, password };

      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.message || "Login failed ❌");
      } else {
        toast.success("Login successful ✅");
        localStorage.setItem("token", data.token);

        // ✅ Ensure role is always stored correctly
        const userWithRole = {
          ...data.user,
          role: data?.user?.role || role, // fallback to selected toggle if backend doesn’t send role
        };

        localStorage.setItem("user", JSON.stringify(userWithRole));

        // ✅ Redirect based on role
        const userRole = userWithRole.role;

        if (userRole === "startup") {
          router.push("/dashboard");
        } else if (userRole === "freelancer" || userRole === "user") {
          router.push("/talent-marketplace/available-jobs");
        } else {
          router.push("/");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Something went wrong ⚠️");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 flex items-center justify-center pt-20 font-poppins relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-[-80px] left-[-80px] w-64 h-64 bg-pink-500 rounded-full opacity-30 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-80 h-80 bg-purple-600 rounded-full opacity-20 blur-3xl animate-pulse"></div>

      <Toaster position="top-right" />

      {/* Login Card */}
      <div
        className="w-full max-w-3xl bg-gray-800/70 border border-gray-700 rounded-3xl shadow-2xl p-12 relative z-10 hover:border-pink-500/50 transition"
        data-aos="fade-up"
      >
        <h2 className="text-4xl font-extrabold mb-10 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-center">
          Welcome Back
        </h2>

        {/* Role Toggle */}
        <div className="flex gap-4 justify-center mb-8">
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

        {/* Form */}
        <form className="space-y-6" onSubmit={handleLogin}>
          {/* Email */}
          <div>
            <label className="block mb-2 text-gray-300 font-medium">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl bg-gray-900 border border-gray-700 px-6 py-3 placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {/* Startup Name (only if startup) */}
          {role === "startup" && (
            <div>
              <label className="block mb-2 text-gray-300 font-medium">Startup Name</label>
              <input
                type="text"
                placeholder="Enter your startup name"
                className="w-full rounded-xl bg-gray-900 border border-gray-700 px-6 py-3 placeholder-gray-500 text-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
                required={role === "startup"}
                value={startupName}
                onChange={(e) => setStartupName(e.target.value)}
              />
            </div>
          )}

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

          {/* Submit */}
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
