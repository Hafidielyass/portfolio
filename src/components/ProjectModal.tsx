"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Calendar,
  User,
  Zap,
  Cpu,
  Shield,
  Bot,
  Layers,
  Activity,
  LayoutGrid,
} from "lucide-react";
import ImageSlider from "@/components/ImageSlider";
import type { Project } from "@/types";

const featureIcons = [Zap, Cpu, Shield, Bot, Layers, Activity, LayoutGrid];

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({
  project,
  onClose,
}: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#060814]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="relative w-full sm:max-w-5xl max-h-[94vh] rounded-t-3xl sm:rounded-3xl border border-[rgba(140,170,255,0.12)] bg-[#0B1020] shadow-[0_0_80px_rgba(120,160,255,0.12)] overflow-hidden"
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 flex w-10 h-10 items-center justify-center rounded-full glass-light text-[#B6CBFF] hover:text-[#D8E7FF] hover:bg-[#18203A] border-[rgba(140,170,255,0.15)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(168,200,255,0.3)]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 h-auto lg:h-[88vh] max-h-[94vh]">
              {/* Gallery */}
              <div className="relative flex items-center justify-center p-6 sm:p-8 lg:border-r border-[rgba(140,170,255,0.08)]">
                <div className="w-full">
                  <ImageSlider
                    screenshots={project.screenshots}
                    title={project.title}
                    device={project.device}
                    autoPlay
                    interval={4500}
                  />
                </div>
              </div>

              {/* Information */}
              <div className="relative lg:max-h-[88vh] lg:overflow-y-auto">
                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap gap-2 mb-5 pr-12">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] uppercase tracking-[0.2em] text-[#8FA4C8] px-3 py-1.5 rounded-full border border-[rgba(140,170,255,0.12)] bg-[rgba(19,26,45,0.5)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2
                    className="font-extrabold leading-[95%] text-[#D8E7FF] mb-5 pr-12"
                    style={{ fontSize: "clamp(30px, 4vw, 44px)" }}
                  >
                    {project.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-5 text-sm text-[#8FA4C8] mb-8">
                    <span className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#64748B]" />
                      {project.role}
                    </span>
                    <span className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-[#64748B]" />
                      {project.year}
                    </span>
                    <span className="flex items-center gap-2">
                      <LayoutGrid className="w-4 h-4 text-[#64748B]" />
                      {project.device === "mobile" ? "Mobile App" : "Web Platform"}
                    </span>
                  </div>

                  <h3 className="text-xs uppercase tracking-[0.3em] text-[#64748B] font-medium mb-4">
                    Overview
                  </h3>
                  <p className="text-sm sm:text-base text-[#8FA4C8] leading-[180%] mb-8">
                    {project.longDescription}
                  </p>

                  <h3 className="text-xs uppercase tracking-[0.3em] text-[#64748B] font-medium mb-4">
                    Key Functionalities
                  </h3>
                  <div className="flex flex-col gap-3 mb-8">
                    {project.functionalities.map((feature, i) => {
                      const Icon = featureIcons[i % featureIcons.length];
                      return (
                        <div
                          key={feature}
                          className="group flex items-start gap-3.5 p-3.5 rounded-2xl glass transition-all duration-300 hover:bg-[#18203A] hover:border-[rgba(140,170,255,0.25)]"
                        >
                          <div className="shrink-0 w-9 h-9 rounded-xl bg-[rgba(120,160,255,0.06)] border border-[rgba(140,170,255,0.1)] flex items-center justify-center text-[#B6CBFF] group-hover:scale-110 transition-transform duration-300">
                            <Icon className="w-4 h-4" />
                          </div>
                          <p className="text-sm text-[#8FA4C8] leading-[170%] pt-1">
                            {feature}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <h3 className="text-xs uppercase tracking-[0.3em] text-[#64748B] font-medium mb-4">
                    Tech Stack
                  </h3>
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs text-[#8FA4C8] px-4 py-2 rounded-full border border-[rgba(140,170,255,0.1)] bg-[rgba(19,26,45,0.5)] transition-colors duration-300 hover:border-[rgba(140,170,255,0.25)] hover:text-[#D8E7FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
