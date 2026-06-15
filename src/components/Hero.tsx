import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "../data/portfolio";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center section-padding pt-32 pb-16 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex lg:hidden justify-center order-first"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-linear-to-br from-accent to-cyan opacity-40 blur-md" />
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="relative w-40 h-40 rounded-full object-cover border-2 border-border shadow-xl"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="font-mono text-sm text-cyan mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan glow-dot animate-pulse" />
            {personalInfo.availability}
          </p>

          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
            Hi, I&apos;m{" "}
            <span className="text-gradient">{personalInfo.firstName}</span>
          </h1>

          <p className="text-xl md:text-2xl text-text-muted max-w-2xl mb-4 font-light">
            {personalInfo.title}
          </p>

          <p className="text-text-muted max-w-xl mb-10 leading-relaxed">
            {personalInfo.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-12">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all hover:shadow-lg hover:shadow-accent/25"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl glass hover:border-border-hover text-text font-medium transition-all"
            >
              Contact Me
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 hover:text-cyan transition-colors"
            >
              <Mail size={16} />
              {personalInfo.email}
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-cyan transition-colors"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-cyan transition-colors"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="hidden lg:flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-linear-to-br from-accent to-cyan opacity-40 blur-md" />
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="relative w-72 h-72 rounded-full object-cover border-2 border-border shadow-2xl shadow-accent/20"
            />
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-text-muted hover:text-text transition-colors"
        aria-label="Scroll to about"
      >
        <ArrowDown size={24} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
