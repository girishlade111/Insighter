"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import BuiltToDeliver from "@/components/landing/BuiltToDeliver";
import PagesGrid from "@/components/landing/PagesGrid";
import Features from "@/components/landing/Features";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
    >
      <Navbar />
      <Hero />
      <BuiltToDeliver />
      <PagesGrid />
      <Features />
      <CTA />
      <div className="mt-auto">
        <Footer />
      </div>
    </motion.main>
  );
}
