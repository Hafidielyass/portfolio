"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, MessageCircle, Dribbble } from "lucide-react";
import { SlSocialTwitter } from "react-icons/sl";
const socials = [
  { icon: Github, href: "https://github.com/Hafidielyass", label: "GitHub" },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/elyass-hafidi/",
    label: "LinkedIn",
  },
  { icon: SlSocialTwitter, href: "https://x.com/elyassha17", label: "Twitter" },
];

export default function SocialLinks() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex items-center gap-4"
    >
      {socials.map((social, i) => (
        <motion.a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 0.8 + i * 0.1,
            ease: [0.25, 0.1, 0.25, 1],
          }}
          whileHover={{ scale: 1.1, rotate: 4 }}
          whileTap={{ scale: 0.95 }}
          className="w-12 h-12 rounded-xl glass-light flex items-center justify-center text-[#B6CBFF] hover:text-[#D8E7FF] hover:bg-[#18203A] hover:border-[rgba(140,170,255,0.25)] transition-all duration-300"
        >
          <social.icon className="w-5 h-5" />
        </motion.a>
      ))}
    </motion.div>
  );
}
