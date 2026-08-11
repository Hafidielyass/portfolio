"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  delay: number;
}

export default function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = Array.from({ length: 30 }, () => ({
      x: Math.random() * (canvas?.width || window.innerWidth),
      y: Math.random() * (canvas?.height || window.innerHeight),
      size: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 0.3 + 0.1,
      opacity: Math.random() * 0.3 + 0.1,
      delay: Math.random() * 1000,
    }));

    let frame = 0;
    const animate = () => {
      if (!ctx || !canvas) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frame++;

      particles.forEach((p) => {
        const yOffset = Math.sin((frame + p.delay) * 0.01) * 10;
        const xOffset = Math.cos((frame + p.delay) * 0.008) * 5;

        ctx.beginPath();
        ctx.arc(p.x + xOffset, p.y + yOffset, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(140, 170, 255, ${p.opacity})`;
        ctx.fill();

        if (p.y > (canvas?.height || window.innerHeight) + 10) {
          p.y = -10;
          p.x = Math.random() * (canvas?.width || window.innerWidth);
        }
        p.y -= p.speed;
      });

      requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1]"
    />
  );
}
