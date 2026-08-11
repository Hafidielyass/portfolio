"use client";

import { useEffect, useRef, useCallback } from "react";

export default function MouseGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!glowRef.current) return;
    const x = e.clientX;
    const y = e.clientY;
    glowRef.current.style.transform = `translate(${x - 200}px, ${y - 200}px)`;
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 w-[400px] h-[400px] pointer-events-none z-[2] transition-transform duration-300 ease-out"
      style={{
        background:
          "radial-gradient(circle, rgba(120, 160, 255, 0.06) 0%, transparent 70%)",
        willChange: "transform",
      }}
    />
  );
}
