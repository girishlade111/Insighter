"use client";

import { motion } from "framer-motion";
import {
  LayoutGrid,
  PenTool,
  Code,
  Gauge,
  Smartphone,
  Zap,
  Palette,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Smartphone,
    title: "Fully Responsive",
    description:
      "Looks perfect on all devices — from mobile phones to ultrawide monitors, every element adapts seamlessly.",
  },
  {
    icon: PenTool,
    title: "100% Customizable",
    description:
      "Every component, color, and layout can be modified to match your brand identity without writing code.",
  },
  {
    icon: Code,
    title: "Clean Code",
    description:
      "Built with Webflow best practices, semantic structure, and organized class naming for easy maintenance.",
  },
  {
    icon: Gauge,
    title: "Performance First",
    description:
      "Optimized for speed with lazy loading, compressed assets, and efficient interactions for the best UX.",
  },
  {
    icon: LayoutGrid,
    title: "Flexible Layouts",
    description:
      "Multiple layout variations for every section let you create a truly unique website with minimal effort.",
  },
  {
    icon: Zap,
    title: "Interactions & Animations",
    description:
      "Smooth, purposeful animations that enhance the user experience without impacting performance.",
  },
  {
    icon: Palette,
    title: "Design System",
    description:
      "A comprehensive design system with global swatches, typography styles, and reusable components.",
  },
  {
    icon: ShieldCheck,
    title: "SEO Optimized",
    description:
      "Built with search engine optimization in mind — meta tags, structured data, and semantic markup included.",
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
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-[#F3F4F6] rounded-lg p-6 lg:p-8 hover:bg-[#EBDA26]/10 transition-colors duration-300 group cursor-default"
    >
      <div className="w-10 h-10 bg-[#EBDA26] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200">
        <Icon size={20} className="text-[#1C1C1C]" />
      </div>
      <h3 className="font-bold text-base text-[#1C1C1C] mb-2">{title}</h3>
      <p className="text-sm text-[#4A4A4A] leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section
      id="services"
      className="py-20 lg:py-32 bg-white border-t border-[#E5E7EB]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#EBDA26] bg-[#1C1C1C] px-3 py-1 rounded-sm mb-4">
            Features
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1C1C1C] max-w-2xl mx-auto">
            Everything you need to build a standout consulting site
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
