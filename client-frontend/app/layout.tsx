import "./globals.css";
import { ReactNode } from "react";
import ClientLayoutHandler from "./components/ClientLayoutHandler";
import AIChatbot from "./components/AIChatbot";

export const metadata = {
  title: "GrowStart",
  description: "Smart Startup Growth Ecosystem",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen relative">
        {/* ✅ This now handles sidebar logic based on user role */}
        <ClientLayoutHandler>{children}</ClientLayoutHandler>

        {/* 👇 Global floating AI chatbot */}
        <AIChatbot />
      </body>
    </html>
  );
}
