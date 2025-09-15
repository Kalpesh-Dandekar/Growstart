"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { motion } from "framer-motion";
import Image from "next/image";

const LandingPage: React.FC = () => {
  const [offsetY, setOffsetY] = useState(0);

  const handleScroll = () => setOffsetY(window.scrollY);

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-gray-900 text-white font-poppins min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row justify-center items-center min-h-[90vh] px-6 md:px-16 max-w-7xl mx-auto gap-10 overflow-hidden">
        
        {/* Parallax Background */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-purple-700 via-pink-600 to-orange-500 opacity-20 -z-10 animate-pulse"
          style={{
            transform: `translateY(${offsetY * 0.05}px)`,
            transition: "transform 0.1s linear",
          }}
        ></div>

        {/* Left Content */}
        <div
          className="text-center md:text-left flex-1 z-10"
          data-aos="fade-right"
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400 leading-tight">
            Accelerate Your Startup Growth with GrowStart
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mb-8">
            All-in-one platform to build your startup’s digital presence,
            connect with talent, and grow smarter.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <button className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:scale-105 transform text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all duration-300">
              Get Started
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 border border-gray-500 text-white font-semibold py-3 px-8 rounded-xl shadow transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Hero Image */}
        <motion.div
          className="flex-1 relative z-10"
          style={{ transform: `translateY(${offsetY * 0.15}px)` }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <Image
            src="/images/Startup.jpg"
            alt="3D Startup Illustration"
            width={600}
            height={400}
            className="rounded-xl drop-shadow-2xl mx-auto"
          />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400">
          Key Features
        </h2>
        <div className="grid gap-12 md:grid-cols-3">
          {[
            { icon: "📄", title: "Business Profiles", desc: "Create compelling startup profiles to attract partners and investors." },
            { icon: "🧑‍💼", title: "Talent Marketplace", desc: "Find and hire skilled professionals tailored to your startup needs." },
            { icon: "📊", title: "Marketing Tools", desc: "Access campaign toolkits, templates, and analytics to boost your reach." }
          ].map(({ icon, title, desc }) => (
            <motion.div
              key={title}
              className="p-8 rounded-2xl shadow-2xl text-gray-50"
              style={{ background: "linear-gradient(135deg, #8B5CF6, #EC4899, #F59E0B)" }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className="text-5xl mb-4">{icon}</div>
              <h3 className="text-2xl font-semibold mb-4">{title}</h3>
              <p>{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold mb-16 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400">
          What Startups Say
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {[
            { quote: '"GrowStart helped us connect with the right talent and partners quickly. A game changer!"', author: "Sarah M., Founder" },
            { quote: '"The marketing tools saved us tons of time and boosted our visibility."', author: "Raj P., CEO" },
            { quote: '"A must-have platform for every early-stage startup."', author: "Lina K., CTO" }
          ].map(({ quote, author }) => (
            <motion.div
              key={author}
              className="p-8 rounded-2xl shadow-2xl text-gray-50"
              style={{ background: "linear-gradient(135deg, #8B5CF6, #EC4899, #F59E0B)" }}
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <p className="mb-6 italic">{quote}</p>
              <h3 className="font-semibold">{`— ${author}`}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 font-medium border-t border-gray-700">
        <p>© 2025 GrowStart. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default LandingPage;
