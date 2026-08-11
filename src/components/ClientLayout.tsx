"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import BlueprintBackground from "./BlueprintBackground";
import FloatingParticles from "./FloatingParticles";
import MouseGlow from "./MouseGlow";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <BlueprintBackground />
      <FloatingParticles />
      <MouseGlow />
      <main className="relative z-10">{children}</main>
    </>
  );
}
