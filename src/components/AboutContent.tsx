"use client";

import { motion, type Variants } from "framer-motion";
import { Code2, TrendingUp } from "lucide-react";

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.15,
    },
  },
};

const item: Variants = {
  hidden: { opacity: 0, x: 25 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

function Subsection({
  icon,
  heading,
  text,
}: {
  icon: React.ReactNode;
  heading: string;
  text: string;
}) {
  return (
    <motion.div variants={item}>
      <h3 className="flex items-center gap-3 text-base font-semibold text-[#A8C8FF]">
        <span className="shrink-0 w-8 h-8 rounded-lg bg-[rgba(120,160,255,0.06)] border border-[rgba(140,170,255,0.1)] flex items-center justify-center text-[#B6CBFF]">
          {icon}
        </span>
        {heading}
      </h3>
      <p className="mt-3 text-sm sm:text-[15px] text-[#8FA4C8] leading-[180%]">
        {text}
      </p>
    </motion.div>
  );
}

export default function AboutContent() {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-100px" }}
    >
      <motion.div variants={item}>
        <span className="text-xs uppercase tracking-[0.3em] text-[#64748B] font-medium">
          About Me
        </span>
      </motion.div>

      <motion.h2
        variants={item}
        className="mt-4 font-bold text-[#D8E7FF] leading-[105%]"
        style={{
          fontSize: "clamp(36px, 4vw, 52px)",
          letterSpacing: "-0.02em",
        }}
      >
        Who Am I
      </motion.h2>

      <motion.p
        variants={item}
        className="mt-6 text-sm sm:text-[15px] text-[#8FA4C8] leading-[180%]"
      >
        I&apos;m a DevOps Engineer at CAP Holding, focused on building and
        running reliable infrastructure: CI/CD pipelines, containerized
        deployments, cloud environments, and the automation that keeps them
        scalable and secure.
      </motion.p>

      <div className="mt-10 space-y-8">
        <Subsection
          icon={<Code2 className="w-4 h-4" />}
          heading="From Code to Production"
          text="With a full‑stack background in Node.js, React, and PostgreSQL/MongoDB, I understand the applications I deploy. Day to day I work with Docker, Kubernetes, AWS, CI/CD pipelines, and automation tools like n8n to ship and operate services reliably."
        />

        <Subsection
          icon={<TrendingUp className="w-4 h-4" />}
          heading="I Explore Different Domains"
          text="I’ve worked on projects from business dashboards and internal tools to energy and IoT monitoring systems with MQTT and sensor data, and I’m interested in AI/ML, cloud technologies, and security best practices, always experimenting with new stacks and workflows."
        />
      </div>
    </motion.div>
  );
}
