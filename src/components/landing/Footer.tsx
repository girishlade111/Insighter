"use client";

import { motion } from "framer-motion";
import {
  Instagram,
  Linkedin,
  Github,
  Codepen,
  ArrowUpRight,
} from "lucide-react";


const footerNav = {
  pages: [
    { label: "Home", href: "#" },
    { label: "Services", href: "#" },
    { label: "Contact", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Careers", href: "#" },
  ],
  company: [
    { label: "Case Studies", href: "#" },
    { label: "Meet the Team", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "How We Work", href: "#" },
    { label: "Routine", href: "#" },
  ],
  legal: [
    { label: "Terms & Conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Cookie Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

const socialLinks = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/girish_lade_/",
    label: "Instagram",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/girish-lade-075bba201/",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/girishlade111",
    label: "GitHub",
  },
  {
    icon: Codepen,
    href: "https://codepen.io/Girish-Lade-the-looper",
    label: "Codepen",
  },
];



export default function Footer() {

  return (
    <footer className="bg-[#1C1C1C] pt-16 lg:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section - Logo + tagline */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="pb-12 border-b border-[#333]"
        >
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            <div className="flex items-center gap-3 shrink-0">
              <div className="w-12 h-12 bg-[#EBDA26] rounded-sm flex items-center justify-center">
                <span className="text-[#1C1C1C] font-bold text-2xl leading-none">
                  S
                </span>
              </div>
            </div>
            <p className="text-base text-[#999] max-w-md leading-relaxed">
              A sleek, top-tier template crafted for Consulting Firms and
              Business Strategists. Build your next website with confidence.
            </p>
          </div>
        </motion.div>

        {/* Main navigation - 4 columns */}
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"
        >
          {/* Column 1 - Pages */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Pages
            </h4>
            <ul className="space-y-3">
              {footerNav.pages.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#999] text-sm hover:text-[#EBDA26] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 - Company */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Company
            </h4>
            <ul className="space-y-3">
              {footerNav.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#999] text-sm hover:text-[#EBDA26] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Legal */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Legal
            </h4>
            <ul className="space-y-3">
              {footerNav.legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#999] text-sm hover:text-[#EBDA26] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact & Social */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-3 mb-6">
              <li>
                <a
                  href="mailto:admin@ladestack.in"
                  className="text-[#999] text-sm hover:text-[#EBDA26] transition-colors"
                >
                  admin@ladestack.in
                </a>
              </li>
              <li>
                <a
                  href="https://ladestack.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#999] text-sm hover:text-[#EBDA26] transition-colors flex items-center gap-1"
                >
                  <span>ladestack.in</span>
                  <ArrowUpRight size={14} className="opacity-70" />
                </a>
              </li>
            </ul>

            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-sm bg-[#262626] flex items-center justify-center text-[#999] hover:bg-[#EBDA26] hover:text-[#1C1C1C] transition-all duration-200"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Bottom row */}
        <div className="py-6 border-t border-[#333] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#666] text-xs">
            Designed by{" "}
            <span className="text-[#EBDA26] font-semibold">Straighter</span>
          </p>
          <p className="text-[#666] text-xs">
            &copy; 2026 Straighter. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
