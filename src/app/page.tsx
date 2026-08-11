"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import BlueprintBackground from "@/components/BlueprintBackground";
import FloatingParticles from "@/components/FloatingParticles";
import GridOverlay from "@/components/GridOverlay";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      smoothWheel: true,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      (window as unknown as { __lenis?: Lenis }).__lenis = undefined;
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-[#060814] overflow-hidden">
      <BlueprintBackground />
      <GridOverlay />
      <FloatingParticles />

      <div className="relative z-10">
        <Hero />
        <AboutSection />
        <TechStack />
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(120,160,255,0.02)] to-transparent pointer-events-none" />
          <Projects />
        </div>
        <Contact />
        <div className="relative">
          <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[rgba(140,170,255,0.06)] to-transparent" />
          <Footer />
        </div>
      </div>
    </main>
  );
}
