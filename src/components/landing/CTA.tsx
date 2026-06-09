"use client";

import { motion } from "framer-motion";
import { ArrowRight, Send } from "lucide-react";

export default function CTA() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-[#1C1C1C] relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#EBDA26]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#EBDA26]/3 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Main CTA */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#EBDA26] bg-[#EBDA26]/10 px-3 py-1 rounded-sm mb-6">
              Get Started
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-white mb-6">
              Start building a{" "}
              <span className="text-[#EBDA26]">standout site</span> for your
              Consulting Firm
            </h2>
            <p className="text-base text-[#999] mb-8 max-w-lg">
              Join hundreds of consulting firms that trust Straighter to power
              their online presence. Get started in minutes, not weeks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#EBDA26] text-[#1C1C1C] font-bold text-sm px-8 py-3.5 rounded-sm hover:bg-[#d4c622] transition-colors flex items-center justify-center gap-2"
              >
                Buy Template
                <ArrowRight size={16} />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-transparent text-white font-bold text-sm px-8 py-3.5 rounded-sm border border-[#444] hover:border-[#EBDA26] hover:text-[#EBDA26] transition-colors flex items-center justify-center gap-2"
              >
                Browse All Templates
              </motion.a>
            </div>
          </motion.div>

          {/* Right - Help box */}
          <motion.div
            whileInView={{ opacity: 1, x: 0 }}
            initial={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-[#262626] rounded-lg p-8 lg:p-10 border border-[#333]">
              <div className="w-12 h-12 bg-[#EBDA26]/10 rounded-lg flex items-center justify-center mb-6">
                <Send size={22} className="text-[#EBDA26]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                Need help customizing?
              </h3>
              <p className="text-sm text-[#999] leading-relaxed mb-6">
                Our team of Webflow experts can help you customize this template
                to perfectly match your brand. From color changes to entirely new
                sections, we&apos;ve got you covered.
              </p>
              <motion.a
                href="#"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-[#EBDA26] font-semibold text-sm hover:text-[#d4c622] transition-colors"
              >
                Submit a Customization Request
                <ArrowRight size={16} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
