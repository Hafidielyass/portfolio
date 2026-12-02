"use client";

import { motion } from "framer-motion";
import SectionTitle from "./SectionTitle";
import TechIcon from "./TechIcon";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiKubernetes,
  SiHelm,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiGithubactions,
  SiGitlab,
  SiArgo,
  SiPrometheus,
  SiGrafana,
  SiElasticsearch,
  SiVault,
  SiGooglecloud,
  SiLinux,
  SiUbuntu,
  SiRedhat,
  SiGnubash,
  SiPython,
  SiNginx,
  SiTraefikproxy,
  SiGit,
  SiGithub,
  SiPostgresql,
  SiRedis,
  SiApachekafka,
} from "react-icons/si";

const techs = [
  { name: "Docker", icon: <SiDocker /> },
  { name: "Kubernetes", icon: <SiKubernetes /> },
  { name: "Helm", icon: <SiHelm /> },
  { name: "Terraform", icon: <SiTerraform /> },
  { name: "Ansible", icon: <SiAnsible /> },
  { name: "AWS", icon: <FaAws /> },
  { name: "Google Cloud", icon: <SiGooglecloud /> },
  { name: "Jenkins", icon: <SiJenkins /> },
  { name: "GitHub Actions", icon: <SiGithubactions /> },
  { name: "GitLab CI", icon: <SiGitlab /> },
  { name: "Argo CD", icon: <SiArgo /> },
  { name: "Prometheus", icon: <SiPrometheus /> },
  { name: "Grafana", icon: <SiGrafana /> },
  { name: "Elasticsearch", icon: <SiElasticsearch /> },
  { name: "Vault", icon: <SiVault /> },
  { name: "Linux", icon: <SiLinux /> },
  { name: "Ubuntu", icon: <SiUbuntu /> },
  { name: "Red Hat", icon: <SiRedhat /> },
  { name: "Bash", icon: <SiGnubash /> },
  { name: "Python", icon: <SiPython /> },
  { name: "Nginx", icon: <SiNginx /> },
  { name: "Traefik", icon: <SiTraefikproxy /> },
  { name: "Git", icon: <SiGit /> },
  { name: "GitHub", icon: <SiGithub /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Redis", icon: <SiRedis /> },
  { name: "Kafka", icon: <SiApachekafka /> },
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
