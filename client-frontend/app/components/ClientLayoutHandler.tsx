"use client";

import { ReactNode, useEffect, useState } from "react";
import LayoutWrapper from "./LayoutWrapper";

export default function ClientLayoutHandler({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        const parsed = JSON.parse(userData);
        setRole(parsed.role || null);
      } catch (err) {
        console.error("Failed to parse user data:", err);
      }
    }
  }, []);

  // ✅ Pass role into LayoutWrapper
  return <LayoutWrapper role={role}>{children}</LayoutWrapper>;
}
