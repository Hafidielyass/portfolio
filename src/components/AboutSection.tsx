"use client";

import { SiDocker, SiKubernetes } from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { FaReact } from "react-icons/fa6";
import AboutContent from "./AboutContent";
import AboutPortrait from "./AboutPortrait";
import TechBadge from "./TechBadge";

export default function AboutSection() {
  return (
    <section className="relative py-32 px-6">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(120,160,255,0.05),transparent_70%)] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        <div className="relative">
          <AboutPortrait>
            <TechBadge
              name="Docker"
              icon={<SiDocker />}
              color="#B6CBFF"
              className="top-[0%] right-[-2%] sm:top-[3%] sm:right-[-6%] lg:right-[-8%]"
              floatDuration={5.5}
              delay={0.55}
            />
            <TechBadge
              name="React"
              icon={<FaReact />}
              color="#A8C8FF"
              className="top-[40%] left-[-3%] sm:left-[-7%] lg:left-[-9%]"
              floatDuration={6.5}
              delay={0.7}
            />
            <TechBadge
              name="AWS"
              icon={<FaAws />}
              color="#8FA4C8"
              className="bottom-[2%] right-[-2%] sm:bottom-[4%] sm:right-[-5%] lg:right-[-7%]"
              floatDuration={5.5}
              delay={0.85}
            />
          </AboutPortrait>
        </div>

        <AboutContent />
      </div>
    </section>
  );
}
