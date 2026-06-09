"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Pages", href: "#pages" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 bg-[#EBDA26] rounded-sm flex items-center justify-center">
              <span className="text-[#1C1C1C] font-bold text-lg leading-none">
                S
              </span>
            </div>
            <span className="text-[#1C1C1C] font-bold text-xl tracking-tight hidden sm:inline">
              Straighter
            </span>
          </a>

          {/* Center Navigation - Desktop */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[#1C1C1C] font-semibold text-sm tracking-tight hover:text-[#EBDA26] transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#EBDA26] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* Right Actions - Desktop */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="#"
              className="text-[#4A4A4A] font-medium text-sm hover:text-[#1C1C1C] transition-colors"
            >
              More Templates
            </a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-[#EBDA26] text-[#1C1C1C] font-bold text-sm px-5 py-2.5 rounded-sm hover:bg-[#d4c622] transition-colors duration-200"
            >
              Book a Discovery Call
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-[#1C1C1C]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-white border-t border-[#E5E7EB] shadow-lg"
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block text-[#1C1C1C] font-semibold text-base py-2 hover:text-[#EBDA26] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-[#E5E7EB] space-y-3">
              <a
                href="#"
                className="block text-[#4A4A4A] font-medium text-sm py-2"
              >
                More Templates
              </a>
              <a
                href="#contact"
                className="block bg-[#EBDA26] text-[#1C1C1C] font-bold text-sm px-5 py-2.5 rounded-sm text-center"
                onClick={() => setMobileOpen(false)}
              >
                Book a Discovery Call
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
