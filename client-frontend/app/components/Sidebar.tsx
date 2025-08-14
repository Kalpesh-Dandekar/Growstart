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

  // Split sections into main and secondary for optional divider
  const mainSections = sections.slice(0, 4);
  const secondarySections = sections.slice(4);

  const renderSection = (href: string, label: string, Icon: any, golden?: boolean) => {
    const isActive = pathname === href;
    const baseClasses = `flex items-center gap-5 px-4 py-3 rounded-xl transition-all duration-200 cursor-pointer`;
    const activeClasses = golden
      ? "bg-yellow-100 text-yellow-600 font-semibold"
      : "bg-sky-100 text-gray-900 font-semibold";
    const inactiveClasses = golden ? "text-yellow-500 hover:bg-yellow-50" : "text-gray-800 hover:bg-gray-100";

    return (
      <Link
        key={href}
        href={href}
        className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
        title={label} // For tooltip on collapse
      >
        <Icon className={`text-2xl ${golden ? "text-yellow-500" : "text-gray-700"}`} />
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <aside className="fixed top-0 left-0 h-screen w-72 bg-white shadow-lg flex flex-col justify-between p-6">
      {/* Brand / Logo */}
      <div className="text-3xl font-bold text-yellow-500 mb-12 select-none cursor-pointer">
        <Link href="/">GrowStart</Link>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-4">
        {mainSections.map((s) => renderSection(s.href, s.label, s.icon, s.golden))}
        <div className="border-t border-gray-200 my-4" /> {/* Divider */}
        {secondarySections.map((s) => renderSection(s.href, s.label, s.icon, s.golden))}
      </nav>

      {/* Optional Footer */}
      <div className="text-gray-400 text-sm mt-auto">
        © 2025 GrowStart
      </div>
    </aside>
  );
}
