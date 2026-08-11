"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface GlowButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  disabled?: boolean;
}

export default function GlowButton({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}: GlowButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      disabled={disabled}
      className={`relative px-8 py-4 rounded-full bg-[#273659] hover:bg-[#3A5284] border border-[rgba(140,170,255,0.12)] text-[#B6CBFF] text-sm font-medium transition-all duration-300 overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-[#273659] ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[rgba(140,170,255,0.05)] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
    </motion.button>
  );
}
