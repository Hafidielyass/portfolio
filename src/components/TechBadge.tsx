"use client";

import { motion } from "framer-motion";

interface TechBadgeProps {
  name: string;
  icon: React.ReactNode;
  color: string;
  className?: string;
  floatDuration?: number;
  delay?: number;
}

export default function TechBadge({
  name,
  icon,
  color,
  className = "",
  floatDuration = 5.5,
  delay = 0.5,
}: TechBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={`absolute z-20 ${className}`}
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{
          duration: floatDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="will-change-transform"
      >
        <motion.div
          whileHover={{ scale: 1.07 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group flex w-[64px] h-[64px] sm:w-[80px] sm:h-[80px] flex-col items-center justify-center gap-1 rounded-full border border-[rgba(160,190,255,0.18)] bg-[rgba(20,30,55,0.85)] backdrop-blur-[10px] shadow-[0_0_30px_rgba(120,160,255,0.10)] cursor-default transition-all duration-300 hover:border-[rgba(168,200,255,0.4)] hover:bg-[rgba(24,32,58,0.9)] hover:shadow-[0_0_45px_rgba(120,160,255,0.25)]"
        >
          <span
            style={{ color }}
            className="text-xl sm:text-2xl transition-colors duration-300 group-hover:text-[#D8E7FF]"
          >
            {icon}
          </span>
          <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.15em] text-[#8FA4C8] transition-colors duration-300 group-hover:text-[#B6CBFF]">
            {name}
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
