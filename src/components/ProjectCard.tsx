"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  index: number;
  onOpen: () => void;
}

export default function ProjectCard({
  project,
  index,
  onOpen,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onOpen();
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      whileHover={{ y: -10 }}
      onClick={onOpen}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View ${project.title} project details`}
      className="group rounded-2xl glass overflow-hidden transition-all duration-500 hover:bg-[#18203A] hover:shadow-[0_0_60px_rgba(120,160,255,0.1)] hover:border-[rgba(140,170,255,0.25)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(168,200,255,0.3)]"
    >
      <div className="relative overflow-hidden h-48">
        {project.device === "mobile" ? (
          <div className="absolute inset-0 bg-gradient-to-br from-[#131A2D] to-[#0B1020] flex items-center justify-center">
            <div className="relative w-[92px] h-[170px] rounded-[18px] border border-[rgba(140,170,255,0.2)] bg-[#0B1020] p-1 shadow-[0_0_30px_rgba(120,160,255,0.08)] group-hover:scale-105 transition-transform duration-500">
              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-full bg-[rgba(140,170,255,0.15)] z-10" />
              <div className="relative w-full h-full rounded-[13px] overflow-hidden">
                {!imgError ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="92px"
                    className="object-cover object-top"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#131A2D] flex items-center justify-center">
                    <svg
                      width="28"
                      height="28"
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
                )}
              </div>
            </div>
          </div>
        ) : (
          <>
            {!imgError ? (
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-br from-[#131A2D] to-[#0B1020] flex items-center justify-center">
                <div className="w-16 h-16 rounded-xl bg-[rgba(140,170,255,0.05)] border border-[rgba(140,170,255,0.1)] flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <svg
                    width="32"
                    height="32"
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
              </div>
            )}
          </>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#131A2D] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[rgba(19,26,45,0.8)] border border-[rgba(140,170,255,0.15)] backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          <ArrowUpRight className="w-4 h-4 text-[#B6CBFF]" />
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] uppercase tracking-[0.15em] text-[#64748B] px-2 py-1 rounded-full border border-[rgba(140,170,255,0.08)]"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-lg font-semibold text-[#D8E7FF] mb-2 group-hover:text-[#A8C8FF] transition-colors duration-300">
          {project.title}
        </h3>

        <p className="text-sm text-[#8FA4C8] leading-[180%] mb-4 line-clamp-2">
          {project.description}
        </p>

        <div className="flex items-center justify-end border-t border-[rgba(140,170,255,0.06)] pt-4">
          <span className="text-xs text-[#64748B] group-hover:text-[#B6CBFF] transition-colors duration-300 font-medium">
            Case Study
          </span>
        </div>
      </div>
    </motion.article>
  );
}
