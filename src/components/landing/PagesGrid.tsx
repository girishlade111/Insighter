"use client";

import { motion } from "framer-motion";

interface PageCardProps {
  title: string;
  subtitle: string;
  index: number;
}

function PageCard({ title, subtitle, index }: PageCardProps) {
  return (
    <motion.div
      whileInView={{ opacity: 1, y: 0 }}
      initial={{ opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group cursor-pointer"
    >
      <div className="bg-[#1C1C1C] rounded-lg overflow-hidden border border-[#2a2a2a] hover:border-[#EBDA26]/40 transition-all duration-300">
        {/* Browser mockup */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-[#2a2a2a]">
          <div className="w-2 h-2 rounded-full bg-[#ff5f57]" />
          <div className="w-2 h-2 rounded-full bg-[#febc2e]" />
          <div className="w-2 h-2 rounded-full bg-[#28c840]" />
          <span className="ml-2 text-[#555] text-[10px] font-mono">
            straighter.webflow.io/{title.toLowerCase().replace(/ /g, "-")}
          </span>
        </div>

        {/* Mockup content */}
        <div className="p-5 space-y-3" style={{ minHeight: "220px" }}>
          {/* Nav */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-[#EBDA26] rounded-sm" />
              <div className="h-2 w-12 bg-[#333] rounded" />
            </div>
            <div className="flex gap-1.5">
              <div className="h-2 w-8 bg-[#333] rounded" />
              <div className="h-2 w-8 bg-[#333] rounded" />
              <div className="h-2 w-8 bg-[#333] rounded" />
            </div>
          </div>

          {/* Hero section mockup */}
          <div className="mt-4 space-y-2">
            <div className="h-2.5 w-3/4 bg-[#EBDA26]/20 rounded" />
            <div className="h-2.5 w-1/2 bg-[#EBDA26]/10 rounded" />
          </div>

          {/* Content blocks */}
          <div className="space-y-1.5 mt-3">
            <div className="h-1.5 w-full bg-[#2a2a2a] rounded" />
            <div className="h-1.5 w-5/6 bg-[#2a2a2a] rounded" />
            <div className="h-1.5 w-4/6 bg-[#2a2a2a] rounded" />
          </div>

          {/* Cards grid */}
          <div className="grid grid-cols-2 gap-2 mt-3">
            <div className="h-12 bg-[#222] rounded border border-[#2a2a2a]" />
            <div className="h-12 bg-[#222] rounded border border-[#2a2a2a]" />
          </div>

          {/* CTA area */}
          <div className="flex items-center gap-2 mt-3">
            <div className="h-4 w-16 bg-[#EBDA26] rounded-sm" />
            <div className="h-4 w-16 bg-[#333] rounded-sm" />
          </div>
        </div>
      </div>

      {/* Subtitle bar */}
      <div className="mt-2 px-1">
        <h3 className="font-semibold text-sm text-[#1C1C1C] group-hover:text-[#EBDA26] transition-colors">
          {subtitle}
        </h3>
      </div>
    </motion.div>
  );
}

interface PageSectionProps {
  title: string;
  cards: { title: string; subtitle: string }[];
  dark?: boolean;
}

function PageSection({ title, cards, dark = false }: PageSectionProps) {
  return (
    <div className="py-12 lg:py-16">
      <motion.h3
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.4 }}
        viewport={{ once: true }}
        className="text-xl sm:text-2xl font-bold tracking-tight mb-8"
      >
        {title}
      </motion.h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {cards.map((card, i) => (
          <PageCard
            key={card.subtitle}
            title={card.title}
            subtitle={card.subtitle}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}

export default function PagesGrid() {
  const homePages = [
    { title: "Home", subtitle: "Home V1" },
    { title: "Home", subtitle: "Home V2" },
    { title: "Home", subtitle: "Home V3" },
  ];

  const servicePages = [
    { title: "Services", subtitle: "Services V1" },
    { title: "Services", subtitle: "Services V2" },
    { title: "Services", subtitle: "Services V3" },
  ];

  const contactPages = [
    { title: "Contact", subtitle: "Contact V1" },
    { title: "Contact", subtitle: "Contact V2" },
    { title: "Contact", subtitle: "Contact V3" },
  ];

  const companyRow1 = [
    { title: "Case Studies", subtitle: "Case Studies V1" },
    { title: "Case Studies", subtitle: "Case Studies V2" },
    { title: "Team", subtitle: "Meet the Team" },
  ];

  const companyRow2 = [
    { title: "Pricing", subtitle: "Pricing V1" },
    { title: "Pricing", subtitle: "Pricing V2" },
    { title: "Process", subtitle: "How We Work" },
  ];

  const companyRow3 = [
    { title: "Routine", subtitle: "Routine" },
    { title: "Careers", subtitle: "Careers" },
    { title: "Blog", subtitle: "Blog" },
  ];

  const utilityPages = [
    { title: "Legal", subtitle: "Terms & Conditions" },
    { title: "404", subtitle: "404" },
    { title: "Password", subtitle: "Password Protected" },
  ];

  return (
    <section id="pages" className="py-20 lg:py-28 bg-[#F9FAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#EBDA26] bg-[#1C1C1C] px-3 py-1 rounded-sm mb-4">
            All Pages
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#1C1C1C]">
            Explore every page included
          </h2>
        </motion.div>

        <PageSection title="Home" cards={homePages} />
        <div className="border-t border-[#E5E7EB]" />
        <PageSection title="Services" cards={servicePages} />
        <div className="border-t border-[#E5E7EB]" />
        <PageSection title="Contact" cards={contactPages} />
        <div className="border-t border-[#E5E7EB]" />
        <PageSection title="Company" cards={companyRow1} />
        <PageSection title="" cards={companyRow2} />
        <PageSection title="" cards={companyRow3} />
        <div className="border-t border-[#E5E7EB]" />
        <PageSection title="Utility" cards={utilityPages} />
      </div>
    </section>
  );
}
