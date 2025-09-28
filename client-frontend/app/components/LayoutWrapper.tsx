"use client";

import { ReactNode, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const pathname = usePathname();
  const navbarPages = ["/", "/login", "/register"];
  const showNavbar = navbarPages.includes(pathname);

  const [role, setRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const userData = localStorage.getItem("user");
      if (userData) {
        const parsed = JSON.parse(userData);
        // ✅ If backend didn't send role, fallback to startup if startupName exists
        const detectedRole =
          parsed?.role ||
          (parsed?.startupName ? "startup" : "freelancer");

        setRole(detectedRole);
      }
      setLoading(false);
    }
  }, []);

  if (loading) return null;

  return (
    <>
      {showNavbar ? (
        <>
          <Navbar />
          <main className="pt-16 bg-gray-900 text-white min-h-screen">
            {children}
          </main>
        </>
      ) : (
        <div className="flex bg-gray-900 text-white min-h-screen">
          {/* ✅ Sidebar appears only for startup */}
          {role === "startup" && <Sidebar />}
          <main className={`flex-1 ${role === "startup" ? "ml-72" : ""} p-8`}>
            {children}
          </main>
        </div>
      )}
    </>
  );
}
