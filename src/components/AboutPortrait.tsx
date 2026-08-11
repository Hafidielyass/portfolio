"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import BlueprintDecoration from "./BlueprintDecoration";

interface AboutPortraitProps {
  children?: React.ReactNode;
}

export default function AboutPortrait({ children }: AboutPortraitProps) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] lg:w-[400px] lg:h-[400px] mx-auto"
    >
      <div className="absolute inset-[-12%] rounded-full bg-[radial-gradient(circle,rgba(120,160,255,0.10),transparent_65%)] blur-md" />

      <div className="absolute inset-0 rounded-full border border-[rgba(140,170,255,0.08)]" />
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute inset-[4%] rounded-full border border-dashed border-[rgba(140,170,255,0.12)]"
      />
      <div className="absolute inset-[9%] rounded-full border border-[rgba(140,170,255,0.07)]" />
      <div className="absolute inset-[14%] rounded-full border border-[rgba(140,170,255,0.10)]" />

      <div className="absolute inset-[13%] rounded-full overflow-hidden border border-[rgba(140,170,255,0.15)] bg-[#0D1324] shadow-[0_0_60px_rgba(120,160,255,0.10)]">
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-[rgba(140,170,255,0.06)] to-transparent" />
        {failed ? (
          <div className="w-full h-full flex items-end justify-center">
            <svg
              viewBox="0 0 200 240"
              fill="none"
              className="w-[72%] h-[86%]"
              aria-hidden="true"
            >
              <circle
                cx="100"
                cy="85"
                r="45"
                fill="rgba(140,170,255,0.12)"
              />
              <path
                d="M30 240 C30 180 70 150 100 150 C130 150 170 180 170 240 Z"
                fill="rgba(140,170,255,0.08)"
              />
            </svg>
          </div>
        ) : (
          <Image
            src="/images/profile.png"
            alt="Developer portrait"
            fill
            sizes="(max-width: 640px) 280px, 400px"
            className="object-cover object-top"
            onError={() => setFailed(true)}
          />
        )}
      </div>

      <div className="absolute inset-[13%] rounded-full ring-1 ring-inset ring-[rgba(168,200,255,0.08)] pointer-events-none" />

      <BlueprintDecoration />

      {children}
    </motion.div>
  );
}
