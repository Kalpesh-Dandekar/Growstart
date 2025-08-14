"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  // Track scroll to add shadow on navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/login", label: "Login" },
    { href: "/register", label: "Register" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "bg-white/80 shadow-lg" : "bg-white/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-4xl font-bold text-orange-500 cursor-pointer select-none transform transition hover:scale-105">
          <Link href="/">GrowStart</Link>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-10">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-xl font-semibold px-5 py-2 rounded-md transition transform duration-200 hover:-translate-y-1 hover:text-orange-500 hover:underline
                ${pathname === href ? "text-orange-500 underline" : "text-black"}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
