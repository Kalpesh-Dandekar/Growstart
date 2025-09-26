import './globals.css';
import { ReactNode } from 'react';
import LayoutWrapper from './components/LayoutWrapper';
import AIChatbot from './components/AIChatbot'; // 👈 Import the chatbot component

export const metadata = {
  title: 'GrowStart',
  description: 'Smart Startup Growth Ecosystem',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen relative">
        <LayoutWrapper>
          {children}
        </LayoutWrapper>

        {/* 👇 Global floating AI chatbot - appears on every page */}
        <AIChatbot />
      </body>
    </html>
  );
}
