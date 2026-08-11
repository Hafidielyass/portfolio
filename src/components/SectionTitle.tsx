"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="text-center mb-16"
    >
      <span className="text-xs uppercase tracking-[0.3em] text-[#64748B] font-medium">
        {title}
      </span>
      {subtitle && (
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#D8E7FF]">
          {subtitle}
        </h2>
      )}
    </motion.div>
  );
}
