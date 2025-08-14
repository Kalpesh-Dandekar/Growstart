"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const LandingPage: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);

  const handleScroll = () => setOffsetY(window.scrollY);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-gradient-to-b from-sky-100 via-white to-sky-50 min-h-screen text-black pt-16 font-poppins">
      
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row justify-center items-center min-h-[80vh] px-6 md:px-16 max-w-7xl mx-auto gap-10 overflow-hidden">
        
        {/* Parallax Background */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-indigo-200 via-pink-100 to-yellow-100 opacity-30 -z-10"
          style={{
            transform: `translateY(${offsetY * 0.1}px)`,
            transition: "transform 0.1s linear",
          }}
        ></div>

        {/* Left Content */}
        <div
          className="text-center md:text-left flex-1 z-10"
          data-aos="fade-right"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-indigo-700 leading-tight">
            Accelerate Your Startup Growth with{" "}
            <span className="text-orange-500">GrowStart</span>
          </h1>
          <p className="text-lg max-w-xl mb-8 text-gray-700">
            All-in-one platform to build your startup’s digital presence,
            connect with talent, and grow smarter.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg shadow-md transform hover:-translate-y-1 hover:scale-105 transition">
              Get Started
            </button>
            <button className="border border-orange-500 hover:bg-orange-600 hover:text-white text-orange-500 font-semibold py-3 px-8 rounded-lg transform hover:-translate-y-1 hover:scale-105 transition">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Hero Image */}
        <div
          className="flex-1 relative z-10"
          data-aos="fade-left"
          style={{
            transform: `translateY(${offsetY * 0.2}px)`,
            transition: "transform 0.1s linear",
          }}
        >
          <img
            src="/images/Startup.jpg"
            alt="Startup Illustration"
            className="w-full max-w-lg mx-auto drop-shadow-lg rounded-xl"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-16 text-indigo-700">
          Key Features
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          {[
            { icon: "📄", title: "Business Profiles", desc: "Create compelling startup profiles to attract partners and investors." },
            { icon: "🧑‍💼", title: "Talent Marketplace", desc: "Find and hire skilled professionals tailored to your startup needs." },
            { icon: "📊", title: "Marketing Tools", desc: "Access campaign toolkits, templates, and analytics to boost your reach." }
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="p-8 border border-gray-200 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 hover:scale-105 transition bg-white"
              data-aos="zoom-in"
            >
              <div className="text-5xl mb-4">{icon}</div>
              <h3 className="text-2xl font-semibold mb-4 text-indigo-700">{title}</h3>
              <p className="text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-16 text-indigo-700">
          What Startups Say
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {[
            { quote: '"GrowStart helped us connect with the right talent and partners quickly. A game changer!"', author: "Sarah M., Founder" },
            { quote: '"The marketing tools saved us tons of time and boosted our visibility."', author: "Raj P., CEO" },
            { quote: '"A must-have platform for every early-stage startup."', author: "Lina K., CTO" }
          ].map(({ quote, author }) => (
            <div
              key={author}
              className="p-8 border border-gray-200 rounded-xl shadow-lg bg-white hover:-translate-y-2 hover:shadow-xl transition"
              data-aos="fade-up"
            >
              <p className="mb-6 italic text-gray-700">{quote}</p>
              <h3 className="font-semibold text-orange-500">{`— ${author}`}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 font-medium border-t border-gray-200">
        <p>© 2025 GrowStart. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default LandingPage;
