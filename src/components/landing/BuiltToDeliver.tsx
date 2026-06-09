"use client";

import { motion } from "framer-motion";
import { ArrowRight, Layers, LayoutGrid, FileImage, BarChart3 } from "lucide-react";

const features = [
  {
    icon: LayoutGrid,
    title: "Flexible Layouts",
    description:
      "Choose from multiple layout options and create a unique look for your consulting firm in minutes.",
  },
  {
    icon: Layers,
    title: "All Templates",
    description:
      "You can select from +40 flexible Webflow Templates. Create a unique look in minutes.",
  },
  {
    icon: FileImage,
    title: "Unlimited Portfolios",
    description:
      "Showcase your work with unlimited portfolio layouts and customizable gallery options.",
  },
  {
    icon: BarChart3,
    title: "Progress Bars",
    description:
      "Display your skills and achievements with animated progress bars and statistics.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-lg p-6 border border-[#E5E7EB] hover:border-[#EBDA26] transition-colors duration-300 group"
    >
      <div className="w-10 h-10 bg-[#EBDA26]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#EBDA26]/20 transition-colors">
        <Icon size={20} className="text-[#EBDA26]" />
      </div>
      <h3 className="font-bold text-base text-[#1C1C1C] mb-2">{title}</h3>
      <p className="text-sm text-[#4A4A4A] leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function BuiltToDeliver() {
  return (
    <section className="py-20 lg:py-32 bg-[#F9FAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left - Headline */}
          <div className="lg:col-span-5">
            <motion.div
              whileInView={{ opacity: 1, x: 0 }}
              initial={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#EBDA26] bg-[#1C1C1C] px-3 py-1 rounded-sm mb-6">
                Why Straighter
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-[1.15] text-[#1C1C1C]">
                Built to deliver everything a fast-growing consulting firm, tech
                startup, and strategy-led businesses need in a premium Webflow
                template
              </h2>
              <motion.a
                href="#"
                whileHover={{ x: 5 }}
                className="inline-flex items-center gap-2 text-[#1C1C1C] font-semibold text-sm mt-8 hover:text-[#EBDA26] transition-colors"
              >
                Explore all features
                <ArrowRight size={16} />
              </motion.a>
            </motion.div>
          </div>

          {/* Right - Feature Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
              {features.map((feature, i) => (
                <FeatureCard key={feature.title} {...feature} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
