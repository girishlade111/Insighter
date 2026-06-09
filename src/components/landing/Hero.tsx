"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";

function MockupCard({
  title,
  className = "",
  tall = false,
}: {
  title: string;
  className?: string;
  tall?: boolean;
}) {
  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`relative bg-[#1C1C1C] rounded-lg overflow-hidden border border-[#2a2a2a] group cursor-pointer ${className}`}
      style={{ minHeight: tall ? "380px" : "280px" }}
    >
      {/* Mock browser dots */}
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[#2a2a2a]">
        <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
        <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
        <div className="w-2 h-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-[#666] text-xs font-medium">{title}</span>
      </div>

      {/* Mockup content */}
      <div className="p-4 space-y-3">
        {/* Header bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-[#EBDA26] rounded-sm" />
            <div className="h-2.5 w-16 bg-[#333] rounded" />
          </div>
          <div className="flex gap-2">
            <div className="h-2.5 w-10 bg-[#333] rounded" />
            <div className="h-2.5 w-10 bg-[#333] rounded" />
            <div className="h-2.5 w-10 bg-[#333] rounded" />
          </div>
        </div>

        {/* Hero area */}
        <div className="mt-4 space-y-2">
          <div className="h-3 w-3/4 bg-[#EBDA26]/20 rounded" />
          <div className="h-3 w-1/2 bg-[#EBDA26]/10 rounded" />
          <div className="h-2 w-2/3 bg-[#333] rounded mt-3" />
          <div className="h-2 w-1/2 bg-[#333] rounded" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-16 bg-[#222] rounded border border-[#2a2a2a]"
            />
          ))}
        </div>

        {/* More content lines */}
        <div className="space-y-2 mt-3">
          <div className="h-2 w-full bg-[#333] rounded" />
          <div className="h-2 w-5/6 bg-[#333] rounded" />
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-[#EBDA26]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="pt-28 lg:pt-36 pb-16 lg:pb-24 bg-[#F9FAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white rounded-full border border-[#E5E7EB] text-xs font-medium text-[#4A4A4A]">
            <span className="w-1.5 h-1.5 bg-[#EBDA26] rounded-full" />
            Straighter — Webflow Template
          </div>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-center text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6"
        >
          A sleek, top-tier template crafted for{" "}
          <span className="text-[#EBDA26] bg-[#1C1C1C] px-2 py-0.5 inline-block rounded-sm">
            Consulting Firms
          </span>{" "}
          and Business Strategists
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center text-base sm:text-lg text-[#4A4A4A] max-w-xl mx-auto mb-10"
        >
          A modern website for a smart, energetic and successful firm.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 lg:mb-24"
        >
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#EBDA26] text-[#1C1C1C] font-bold text-sm px-8 py-3.5 rounded-sm hover:bg-[#d4c622] transition-colors flex items-center gap-2"
          >
            Buy Template
            <ArrowRight size={16} />
          </motion.a>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#1C1C1C] text-white font-bold text-sm px-8 py-3.5 rounded-sm hover:bg-[#333] transition-colors flex items-center gap-2"
          >
            More Templates
            <ExternalLink size={16} />
          </motion.a>
        </motion.div>

        {/* Grid Layout - Template Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {/* Card 1 - Large */}
          <MockupCard title="Home Page" className="md:row-span-2" tall />

          {/* Card 2 - Two stacked */}
          <div className="flex flex-col gap-4 lg:gap-6">
            <MockupCard title="Services" />
            <MockupCard title="About" />
          </div>

          {/* Card 3 - Large dashboard */}
          <MockupCard title="Dashboard" className="md:row-span-2" tall />
        </div>
      </div>
    </section>
  );
}
