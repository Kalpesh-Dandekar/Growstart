import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md shadow-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <div className="text-4xl font-bold text-yellow-500 cursor-pointer select-none">
          <Link href="/">GrowStart</Link>
        </div>

        {/* Navigation Links */}
        <div className="flex space-x-10">
          {[
            { href: '/', label: 'Home' },
            { href: '/login', label: 'Login' },
            { href: '/register', label: 'Register' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-xl text-black font-semibold px-5 py-2 rounded-md hover:text-orange-500 hover:underline transition"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
