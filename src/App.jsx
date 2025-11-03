import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";

export default function AxisContractingSite() {
  return (
    <div className="min-h-screen bg-black text-white antialiased">
      <header className="max-w-6xl mx-auto px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img src="/Axis.ca-circularlogo.png" alt="Axis Contracting" className="w-14 h-14 rounded-full border border-white/20" />
          <div>
            <div className="text-xl font-semibold tracking-wide">Axis Contracting</div>
            <div className="text-xs opacity-80" style={{ fontFamily: 'cursive' }}>Y&amp;R</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-8 items-center text-sm">
          <a href="#services" className="hover:underline">Services</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#about" className="hover:underline">About</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto px-6 py-16 text-center">
        <motion.h1 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} className="text-4xl font-bold">
          Reliable Contracting for California Projects
        </motion.h1>
        <p className="mt-4 text-gray-300">Axis Contracting delivers dependable construction and remodeling services across California.</p>
      </main>
      <footer className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Axis Contracting — All rights reserved.
      </footer>
    </div>
  );
}
