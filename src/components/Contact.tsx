"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import GlowButton from "./GlowButton";

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const [name, setName] = useState("");
  const [mail, setMail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !mail.trim() || !message.trim()) return;
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mail: mail.trim(),
          message: message.trim(),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setName("");
      setMail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-[#64748B] font-medium">
              Contact
            </span>
            <h2 className="mt-8 text-4xl md:text-5xl lg:text-6xl font-bold text-[#D8E7FF] leading-[110%]">
              Let&apos;s work together and create something amazing!
              <br />
              <span className="text-[#8FA4C8]">Hire Me</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
            >
              <div className="relative">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Name"
                  aria-label="Your name"
                  required
                  maxLength={120}
                  className="w-full px-6 py-4 rounded-2xl input-glass text-[#D8E7FF] text-sm placeholder:text-[#64748B] transition-all duration-300 focus:outline-none focus:border-[rgba(168,200,255,0.3)]"
                />
              </div>

              <div className="relative">
                <input
                  type="email"
                  value={mail}
                  onChange={(e) => setMail(e.target.value)}
                  placeholder="Mail"
                  aria-label="Your email"
                  required
                  maxLength={254}
                  className="w-full px-6 py-4 rounded-2xl input-glass text-[#D8E7FF] text-sm placeholder:text-[#64748B] transition-all duration-300 focus:outline-none focus:border-[rgba(168,200,255,0.3)]"
                />
              </div>

              <div className="relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Message"
                  aria-label="Your message"
                  required
                  maxLength={4000}
                  rows={6}
                  className="w-full px-6 py-4 rounded-2xl input-glass text-[#D8E7FF] text-sm placeholder:text-[#64748B] resize-none transition-all duration-300 focus:outline-none focus:border-[rgba(168,200,255,0.3)]"
                />
              </div>

              <GlowButton
                type="submit"
                disabled={status === "sending"}
                className="mt-2 self-start"
              >
                {status === "sending" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </span>
                ) : (
                  "Send message"
                )}
              </GlowButton>

              <AnimatePresence>
                {status === "success" && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-[#A8C8FF]"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Message sent — I&apos;ll get back to you soon.
                  </motion.p>
                )}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-[#FF9DA0]"
                  >
                    <AlertCircle className="w-4 h-4" />
                    Something went wrong. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
