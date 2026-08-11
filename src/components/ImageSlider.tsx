"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ImageSliderProps {
  screenshots: string[];
  title: string;
  device?: "desktop" | "mobile";
  autoPlay?: boolean;
  interval?: number;
}

const variants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? 60 : -60,
    scale: 0.98,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction > 0 ? -60 : 60,
    scale: 0.98,
  }),
};

export default function ImageSlider({
  screenshots,
  title,
  device = "desktop",
  autoPlay = false,
  interval = 4000,
}: ImageSliderProps) {
  const [[index, direction], setIndex] = useState<[number, number]>([0, 0]);
  const [failed, setFailed] = useState<Set<number>>(new Set());
  const [hovering, setHovering] = useState(false);

  const count = screenshots.length;

  const paginate = useCallback(
    (dir: number) => {
      setIndex(([prev]) => [
        (prev + dir + count) % count,
        dir,
      ]);
    },
    [count]
  );

  useEffect(() => {
    if (!autoPlay || hovering) return;
    const id = setInterval(() => paginate(1), interval);
    return () => clearInterval(id);
  }, [autoPlay, hovering, interval, index, paginate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") paginate(-1);
      if (e.key === "ArrowRight") paginate(1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [paginate]);

  if (count === 0) return null;

  const current = screenshots[index];
  const isError = failed.has(index);

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="relative rounded-2xl overflow-hidden border border-[rgba(140,170,255,0.1)] bg-[#0B1020] shadow-[0_0_60px_rgba(120,160,255,0.05)]">
        <div className="relative h-[300px] sm:h-[380px] lg:h-[520px]">
          {device === "mobile" ? (
            <div className="absolute inset-0 bg-gradient-to-br from-[#131A2D] to-[#0B1020] flex items-center justify-center py-6">
              <div className="relative w-[150px] sm:w-[190px] h-[100%] max-h-[400px] aspect-[9/19] rounded-[28px] sm:rounded-[34px] border border-[rgba(140,170,255,0.25)] bg-[#0B1020] p-1.5 sm:p-2 shadow-[0_0_50px_rgba(120,160,255,0.12)]">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-[4px] rounded-full bg-[rgba(140,170,255,0.2)] z-10" />
                <div className="relative w-full h-full rounded-[20px] sm:rounded-[26px] overflow-hidden">
                  <AnimatePresence
                    initial={false}
                    custom={direction}
                    mode="popLayout"
                  >
                    <motion.div
                      key={index}
                      custom={direction}
                      variants={variants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                      className="absolute inset-0"
                    >
                      {isError ? (
                        <div className="w-full h-full bg-[#131A2D] flex items-center justify-center">
                          <svg
                            width="40"
                            height="40"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="rgba(182,203,255,0.3)"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <rect x="2" y="3" width="20" height="14" rx="2" />
                            <path d="M8 21h8" />
                            <path d="M12 17v4" />
                          </svg>
                        </div>
                      ) : (
                        <Image
                          src={current}
                          alt={`${title} screenshot ${index + 1}`}
                          fill
                          sizes="(max-width: 640px) 150px, 190px"
                          className="object-cover object-top"
                          onError={() =>
                            setFailed((prev) => new Set(prev).add(index))
                          }
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ) : (
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={index}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="absolute inset-0"
              >
                {isError ? (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#131A2D] to-[#0B1020] flex items-center justify-center">
                    <svg
                      width="56"
                      height="56"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="rgba(182,203,255,0.3)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <path d="M8 21h8" />
                      <path d="M12 17v4" />
                    </svg>
                  </div>
                ) : (
                  <Image
                    src={current}
                    alt={`${title} screenshot ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 1280px"
                    className="object-contain p-4"
                    onError={() =>
                      setFailed((prev) => new Set(prev).add(index))
                    }
                  />
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => paginate(-1)}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-light flex items-center justify-center text-[#B6CBFF] hover:text-[#D8E7FF] hover:bg-[#18203A] border-[rgba(140,170,255,0.15)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(168,200,255,0.3)]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => paginate(1)}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full glass-light flex items-center justify-center text-[#B6CBFF] hover:text-[#D8E7FF] hover:bg-[#18203A] border-[rgba(140,170,255,0.15)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(168,200,255,0.3)]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-5 flex items-center justify-center gap-3">
          {screenshots.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex([i, i > index ? 1 : -1])}
              aria-label={`Go to screenshot ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(168,200,255,0.3)] ${
                i === index
                  ? "w-8 bg-[#A8C8FF]"
                  : "w-1.5 bg-[rgba(140,170,255,0.2)] hover:bg-[rgba(140,170,255,0.35)]"
              }`}
            />
          ))}
        </div>
      )}

      <span className="absolute top-4 right-4 z-10 text-[11px] tracking-[0.2em] uppercase text-[#8FA4C8] px-3 py-1.5 rounded-full glass-light">
        {index + 1} / {count}
      </span>
    </div>
  );
}
