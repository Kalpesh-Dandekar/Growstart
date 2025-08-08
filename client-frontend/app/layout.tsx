import './globals.css';
import Navbar from './components/Navbar';

export const metadata = {
  title: 'GrowStart',
  description: 'Smart Startup Growth Ecosystem',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
