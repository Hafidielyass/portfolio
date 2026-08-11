"use client";

import { motion, type Variants } from "framer-motion";
import Navbar from "./Navbar";
import SocialLinks from "./SocialLinks";
import Timeline from "./Timeline";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.25,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 50, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const word: Variants = {
  hidden: { y: "110%" },
  show: {
    y: "0%",
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col">
      <Navbar />

      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-24 pb-16">
        <div className="max-w-7xl mx-auto w-full flex flex-col items-center gap-12">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center"
          >
            <motion.p
              variants={item}
              className="flex items-center justify-center gap-4 text-sm text-[#64748B] tracking-[0.3em] uppercase mb-8"
            >
              <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[rgba(140,170,255,0.4)]" />
              Hello, I&apos;m
              <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[rgba(140,170,255,0.4)]" />
            </motion.p>

            <h1
              className="font-extrabold leading-[95%] text-[#D8E7FF]"
              style={{
                fontSize: "clamp(52px, 8.5vw, 100px)",
                letterSpacing: "-0.03em",
              }}
            >
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={word} className="block will-change-transform">
                  Hafidi
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span variants={word} className="block will-change-transform">
                  Elyass
                </motion.span>
              </span>
            </h1>

            <motion.p
              variants={item}
              className="mt-8 flex items-center justify-center gap-3 text-lg sm:text-xl text-[#A8C8FF] font-medium tracking-[0.08em]"
            >
              <span className="w-8 h-[1px] bg-[rgba(140,170,255,0.3)]" />
              Software engineer
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
                className="inline-block w-[2px] h-[1.1em] bg-[#A8C8FF]"
              />
            </motion.p>
          </motion.div>

          <SocialLinks />
          <Timeline />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[rgba(140,170,255,0.15)] to-transparent"
        />
      </motion.div>
    </section>
  );
}
