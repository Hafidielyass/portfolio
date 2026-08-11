"use client";

import { motion } from "framer-motion";
import {
  CodeXml,
  Server,
  Layers,
  Container,
  Cloud,
  Database,
  BrainCircuit,
  Brain,
  ShieldCheck,
  PenTool,
} from "lucide-react";

const stacks = [
  { title: "Frontend", icon: CodeXml },
  { title: "Backend", icon: Server },
  { title: "Full-Stack", icon: Layers },
  { title: "DevOps", icon: Container },
  { title: "Cloud", icon: Cloud },
  { title: "Databases", icon: Database },
  { title: "AI Engineering", icon: BrainCircuit },
  { title: "Machine Learning", icon: Brain },
  { title: "Cybersecurity", icon: ShieldCheck },
  { title: "UI/UX Design", icon: PenTool },
];

export default function Timeline() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: 1.2,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="relative w-full max-w-4xl mx-auto"
    >
      <div className="flex flex-wrap justify-center gap-3">
        {stacks.map((stack, i) => {
          const Icon = stack.icon;
          return (
            <motion.div
              key={stack.title}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.5,
                delay: 1.4 + i * 0.08,
                ease: [0.25, 0.1, 0.25, 1],
              }}
              whileHover={{ scale: 1.05, y: -3 }}
              className="group flex items-center gap-3 px-4 py-3 rounded-2xl glass cursor-default transition-all duration-300 hover:bg-[#18203A] hover:border-[rgba(140,170,255,0.25)] hover:shadow-[0_0_30px_rgba(120,160,255,0.08)]"
            >
              <span className="shrink-0 w-9 h-9 rounded-xl bg-[rgba(120,160,255,0.06)] border border-[rgba(140,170,255,0.1)] flex items-center justify-center text-[#B6CBFF] transition-all duration-300 group-hover:text-[#D8E7FF] group-hover:border-[rgba(140,170,255,0.25)] group-hover:scale-110">
                <Icon className="w-4 h-4" />
              </span>
              <span className="text-sm text-[#8FA4C8] transition-colors duration-300 group-hover:text-[#D8E7FF]">
                {stack.title}
              </span>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
