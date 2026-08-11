"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface AnimatedBorderProps {
  children: ReactNode;
  className?: string;
}

export default function AnimatedBorder({
  children,
  className = "",
}: AnimatedBorderProps) {
  return (
    <div className={`relative group ${className}`}>
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-b from-[rgba(140,170,255,0.1)] via-transparent to-[rgba(140,170,255,0.05)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm" />
      {children}
    </div>
  );
}
