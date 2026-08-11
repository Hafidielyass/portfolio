"use client";

import { motion } from "framer-motion";

interface TechIconProps {
  name: string;
  icon: React.ReactNode;
}

export default function TechIcon({ name, icon }: TechIconProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, y: -4 }}
      className="w-16 h-16 rounded-2xl glass flex items-center justify-center cursor-default group transition-all duration-300 hover:bg-[#18203A] hover:shadow-[0_0_40px_rgba(120,160,255,0.1)] hover:border-[rgba(140,170,255,0.25)]"
    >
      <div className="text-[#B6CBFF] group-hover:text-[#D8E7FF] transition-colors duration-300 text-xl">
        {icon}
      </div>
    </motion.div>
  );
}
