"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import TechIcon from "./TechIcon";
import {
  SiDocker,
  SiKubernetes,
  SiLinux,
  SiNodedotjs,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiPython,
  SiGo,
  SiRust,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiFirebase,
  SiFigma,
  SiBlender,
  SiGithub,
  SiGit,
  SiGraphql,
  SiTensorflow,
  SiDjango,
  SiFlask,
  SiExpress,
  SiCplusplus,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiSelenium,
  SiNginx,
  SiApachekafka,
  SiPrisma,
  SiVercel,
  SiCloudflare,
  SiWebpack,
  SiJest,
  SiCypress,
  SiThreedotjs,
} from "react-icons/si";

const techs = [
  { name: "AWS", icon: <SiCloudflare /> },
  { name: "Docker", icon: <SiDocker /> },
  { name: "Kubernetes", icon: <SiKubernetes /> },
  { name: "Linux", icon: <SiLinux /> },
  { name: "Node.js", icon: <SiNodedotjs /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "React", icon: <SiReact /> },
  { name: "Tailwind", icon: <SiTailwindcss /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Go", icon: <SiGo /> },
  { name: "Rust", icon: <SiRust /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Redis", icon: <SiRedis /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Figma", icon: <SiFigma /> },
  { name: "Blender", icon: <SiBlender /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GraphQL", icon: <SiGraphql /> },
  { name: "TensorFlow", icon: <SiTensorflow /> },
  { name: "Django", icon: <SiDjango /> },
  { name: "Flask", icon: <SiFlask /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "C++", icon: <SiCplusplus /> },
  { name: "CSS", icon: <SiCss /> },
  { name: "HTML", icon: <SiHtml5 /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Selenium", icon: <SiSelenium /> },
  { name: "Nginx", icon: <SiNginx /> },
  { name: "Kafka", icon: <SiApachekafka /> },
  { name: "Prisma", icon: <SiPrisma /> },
  { name: "Vercel", icon: <SiVercel /> },
  { name: "Webpack", icon: <SiWebpack /> },
  { name: "Jest", icon: <SiJest /> },
  { name: "Cypress", icon: <SiCypress /> },
  { name: "Three.js", icon: <SiThreedotjs /> },
];

export default function TechStack() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="Tech Stack" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{
            duration: 0.7,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          className="flex flex-wrap justify-center gap-3"
        >
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.03,
                ease: [0.25, 0.1, 0.25, 1],
              }}
            >
              <TechIcon name={tech.name} icon={tech.icon} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
