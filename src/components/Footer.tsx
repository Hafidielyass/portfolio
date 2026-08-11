"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
      className="relative py-20 px-6"
    >
      <div className="max-w-7xl mx-auto text-center">
        <div className="mb-6">
          <Image
            src="/logo.svg"
            alt="dev.portfolio logo"
            width={36}
            height={29}
            className="h-8 w-auto mx-auto opacity-90"
          />
        </div>

        <p className="text-lg text-[#D8E7FF] font-medium mb-2">Bye</p>
        <p className="text-sm text-[#64748B]">Do Visit Again</p>

        <div className="mt-12 pt-8 border-t border-[rgba(140,170,255,0.06)]">
          <p className="text-xs text-[#64748B]">
            &copy; {new Date().getFullYear()} Elyass Hafidi. Built with
            All love
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
