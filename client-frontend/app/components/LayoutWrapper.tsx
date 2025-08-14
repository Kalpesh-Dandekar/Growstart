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
          <main className="pt-16 bg-sky-50 min-h-screen">{children}</main>
        </>
      ) : (
        <div className="flex bg-sky-50 min-h-screen">
          <Sidebar />
          <main className="flex-1 ml-72 p-8">{children}</main>
        </div>
      )}
    </>
  );
}
