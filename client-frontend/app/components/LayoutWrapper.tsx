"use client";

import { ReactNode } from "react";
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

  return (
    <>
      {showNavbar ? (
        <>
          <Navbar />
          {/* Public pages (Landing, Login, Register) */}
          <main className="pt-16 bg-gray-900 text-white min-h-screen">
            {children}
          </main>
        </>
      ) : (
        /* Private pages (Dashboard + others) */
        <div className="flex bg-gray-900 text-white min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-72 p-8">{children}</main>
        </div>
      )}
    </>
  );
}
