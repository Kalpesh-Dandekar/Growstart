"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiOutlineHome,
  HiOutlineUserGroup,
  HiOutlineBriefcase,
  HiOutlineChartBar,
  HiOutlineLightningBolt,
  HiOutlineCog,
  HiOutlineUserCircle,
  HiOutlineLogout,
} from "react-icons/hi";

const sections = [
  { href: "/dashboard", label: "Dashboard", icon: HiOutlineHome },
  { href: "/collaboration", label: "Collaboration", icon: HiOutlineUserGroup },
  { href: "/talent-marketplace", label: "Talent Marketplace", icon: HiOutlineBriefcase },
  { href: "/marketing-tools", label: "Marketing Tools", icon: HiOutlineChartBar },
  { href: "/smart-growth", label: "Smart Growth Pathway", icon: HiOutlineLightningBolt, golden: true },
  { href: "/settings", label: "Settings", icon: HiOutlineCog },
  { href: "/profile", label: "Profile", icon: HiOutlineUserCircle },
];

export default function Sidebar() {
  const pathname = usePathname();

  const mainSections = sections.slice(0, 4);
  const secondarySections = sections.slice(4);

  const renderSection = (href: string, label: string, Icon: any, golden?: boolean) => {
    const isActive = pathname === href;
    const baseClasses =
      "flex items-center gap-5 px-4 py-3 rounded-xl transition-all duration-300 cursor-pointer";
    const activeClasses = golden
      ? "bg-yellow-500/20 text-yellow-400 font-semibold border border-yellow-400/40 shadow-yellow-400/40"
      : "bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 text-white font-semibold shadow-md";
    const inactiveClasses = golden
      ? "text-yellow-400 hover:bg-yellow-500/10 hover:text-yellow-300"
      : "text-gray-400 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500";

    return (
      <Link
        key={href}
        href={href}
        className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
        title={label}
      >
        <Icon className={`text-2xl ${golden ? "text-yellow-400" : "text-gray-500"}`} />
        <span>{label}</span>
      </Link>
    );
  };

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/";
    }
  };

  return (
    <aside className="fixed top-0 left-0 h-screen w-72 bg-gray-900 border-r border-gray-800 flex flex-col justify-between p-6 shadow-xl">
      {/* Brand / Logo */}
      <div className="text-3xl font-bold cursor-pointer select-none mb-12">
        <Link
          href="/"
          className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 drop-shadow-lg"
        >
          GrowStart
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-3">
        {mainSections.map((s) => renderSection(s.href, s.label, s.icon, s.golden))}
        <div className="border-t border-gray-800 my-4" />
        {secondarySections.map((s) => renderSection(s.href, s.label, s.icon, s.golden))}
      </nav>

      {/* Footer with Logout */}
      <div className="mt-auto pt-6 border-t border-gray-800 flex flex-col gap-4">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-300 font-semibold"
        >
          <HiOutlineLogout className="text-2xl" />
          <span>Logout</span>
        </button>
        <div className="text-gray-500 text-sm">© 2025 GrowStart</div>
      </div>
    </aside>
  );
}
