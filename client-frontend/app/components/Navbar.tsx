"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/login", label: "Login" },
    { href: "/register", label: "Register" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent border-b border-transparent">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="text-4xl font-bold cursor-pointer select-none transform transition hover:scale-110">
          <Link
            href="/"
            className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 drop-shadow-lg"
          >
            GrowStart
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-10">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-lg font-semibold px-5 py-2 rounded-md transition duration-300 transform hover:-translate-y-1 ${
                pathname === href
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 underline"
                  : "text-gray-200 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
