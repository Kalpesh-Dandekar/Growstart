import './globals.css';
import { ReactNode } from 'react';
import LayoutWrapper from './components/LayoutWrapper';

export const metadata = {
  title: 'GrowStart',
  description: 'Smart Startup Growth Ecosystem',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-900 text-white min-h-screen">
        <LayoutWrapper>
          {children}
        </LayoutWrapper>
      </body>
    </html>
  );
}
