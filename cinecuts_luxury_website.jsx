import React from "react";
import { motion } from "framer-motion";

export default function CinecutsWebsite() {
  return (
    <div className="bg-black text-white min-h-screen font-sans">
      {/* Navbar */}
      <div className="flex justify-between items-center px-8 py-6">
        <h1 className="text-xl tracking-widest">CINECUTS</h1>
        <button className="border border-white px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          Contact
        </button>
      </div>

      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center text-center mt-32 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-light leading-tight"
        >
          Luxury Aerial Cinematics
        </motion.h1>

        <p className="mt-6 text-gray-400 max-w-xl">
          We create cinematic visuals that elevate properties, weddings, and
          premium brands.
        </p>

        <button className="mt-8 bg-white text-black px-6 py-3 rounded-full text-sm hover:scale-105 transition">
          View Work
        </button>
      </div>

      {/* Services */}
      <div className="mt-40 grid md:grid-cols-3 gap-8 px-8">
        {[
          "Luxury Real Estate",
          "Wedding Cinematics",
          "Drone Video Production",
        ].map((item, index) => (
          <div
            key={index}
            className="border border-gray-800 p-8 rounded-2xl hover:border-white transition"
          >
            <h2 className="text-xl mb-4">{item}</h2>
            <p className="text-gray-400 text-sm">
              Premium cinematic visuals crafted to create desire and impact.
            </p>
          </div>
        ))}
      </div>

      {/* Portfolio */}
      <div className="mt-40 px-8">
        <h2 className="text-3xl mb-10">Selected Work</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="h-60 bg-gray-900 rounded-2xl flex items-center justify-center"
            >
              <span className="text-gray-600">Project {item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="mt-40 text-center px-6">
        <h2 className="text-3xl">Let’s create something iconic</h2>
        <button className="mt-6 border border-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
          Get in Touch
        </button>
      </div>

      {/* Footer */}
      <div className="mt-40 text-center text-gray-500 text-sm pb-10">
        © 2026 Cinecuts. All rights reserved.
      </div>
    </div>
  );
}
