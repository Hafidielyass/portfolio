"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

type LenisLike = {
  scrollTo: (target: string, options?: { offset?: number }) => void;
};

function scrollToContact(e: React.MouseEvent<HTMLAnchorElement>) {
  e.preventDefault();
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    lenis.scrollTo("#contact", { offset: -80 });
  } else {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 px-6 transition-all duration-500 ${
        scrolled
          ? "py-3 bg-[rgba(6,8,20,0.55)] backdrop-blur-xl border-b border-[rgba(140,170,255,0.08)] shadow-[0_10px_40px_rgba(6,8,20,0.4)]"
          : "py-5 bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group" aria-label="Home">
          <Image
            src="/logo.svg"
            alt="dev.portfolio logo"
            width={28}
            height={23}
            priority
            className="h-6 w-auto drop-shadow-[0_0_12px_rgba(120,160,255,0.2)]"
          />
          <span className="text-sm text-[#8FA4C8] font-medium hidden sm:block">
            Elyass Hafidi
          </span>
        </Link>

        <Link
          href="#contact"
          onClick={scrollToContact}
          className="group flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#273659] hover:bg-[#3A5284] border border-[rgba(140,170,255,0.12)] text-[#B6CBFF] text-sm font-medium transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(120,160,255,0.15)]"
          aria-label="Contact me"
        >
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#A8C8FF] opacity-60 animate-ping" />
            <span className="relative inline-flex w-2 h-2 rounded-full bg-[#A8C8FF] shadow-[0_0_10px_rgba(168,200,255,0.8)]" />
          </span>
          <span className="hidden sm:inline">Contact Me</span>
        </Link>
      </div>
    </motion.nav>
  );
}
