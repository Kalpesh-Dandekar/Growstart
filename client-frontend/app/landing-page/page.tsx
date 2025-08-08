export default function LandingPage() {
  return (
    <main className="bg-sky-300 min-h-screen text-black pt-16">
      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center min-h-[70vh] px-6 text-center max-w-5xl mx-auto">
        <h1 className="text-5xl font-extrabold mb-6 text-yellow-500">
          Accelerate Your Startup Growth with{' '}
          <span className="text-yellow-400">GrowStart</span>
        </h1>
        <p className="text-lg max-w-3xl mx-auto mb-12 text-gray-900">
          All-in-one platform to build your startup’s digital presence, connect with talent, and grow smarter.
        </p>
        <div className="flex justify-center gap-6">
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-10 rounded-lg shadow-md transition">
            Get Started
          </button>
          <button className="border border-orange-500 hover:bg-orange-600 hover:text-white text-orange-500 font-semibold py-3 px-10 rounded-lg transition">
            Learn More
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-16 text-yellow-500">Key Features</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {[
            {
              title: 'Business Profiles',
              desc: 'Create compelling startup profiles to attract partners and investors.',
            },
            {
              title: 'Talent Marketplace',
              desc: 'Find and hire skilled professionals tailored to your startup needs.',
            },
            {
              title: 'Marketing Tools',
              desc: 'Access campaign toolkits, templates, and analytics to boost your reach.',
            },
          ].map(({ title, desc }) => (
            <div
              key={title}
              className="p-8 border border-gray-300 rounded-xl shadow-md hover:shadow-lg transition-shadow bg-white"
            >
              <h3 className="text-2xl font-semibold mb-4 text-yellow-500">{title}</h3>
              <p className="text-gray-800">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center text-gray-900">
        <h2 className="text-4xl font-extrabold mb-16 text-yellow-500">What Startups Say</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              quote: '"GrowStart helped us connect with the right talent and partners quickly. A game changer!"',
              author: 'Sarah M., Founder',
            },
            {
              quote: '"The marketing tools saved us tons of time and boosted our visibility."',
              author: 'Raj P., CEO',
            },
            {
              quote: '"A must-have platform for every early-stage startup."',
              author: 'Lina K., CTO',
            },
          ].map(({ quote, author }) => (
            <div
              key={author}
              className="p-8 border border-gray-300 rounded-xl shadow bg-white"
            >
              <p className="mb-6 italic text-gray-800">{quote}</p>
              <h3 className="font-semibold text-yellow-600">{`— ${author}`}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-yellow-600 font-semibold">
        <p>© 2025 GrowStart. All rights reserved.</p>
      </footer>
    </main>
  );
}
