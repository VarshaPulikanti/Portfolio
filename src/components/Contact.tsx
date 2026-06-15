import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { personalInfo } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  return (
    <section id="contact" className="section-padding">
      <SectionHeading
        label="Contact"
        title="Let's Connect"
        subtitle="Open to internships, collaborations, and entry-level opportunities."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass rounded-2xl p-8 md:p-12 max-w-3xl mx-auto text-center"
      >
        <p className="text-text-muted text-lg mb-8 leading-relaxed">
          Whether you have a project in mind, a role to discuss, or just want to
          say hello — I&apos;d love to hear from you.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <a
            href={`mailto:${personalInfo.email}`}
            className="flex items-center gap-3 px-6 py-3 rounded-xl bg-accent hover:bg-accent-light text-white font-medium transition-all hover:shadow-lg hover:shadow-accent/25 w-full sm:w-auto justify-center"
          >
            <Mail size={18} />
            {personalInfo.email}
          </a>
          <a
            href={`tel:${personalInfo.phone.replace(/\s/g, "")}`}
            className="flex items-center gap-3 px-6 py-3 rounded-xl glass hover:border-border-hover font-medium transition-all w-full sm:w-auto justify-center"
          >
            <Phone size={18} />
            {personalInfo.phone}
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass hover:border-border-hover text-text-muted hover:text-text transition-all"
            aria-label="GitHub"
          >
            <Github size={22} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl glass hover:border-border-hover text-text-muted hover:text-text transition-all"
            aria-label="LinkedIn"
          >
            <Linkedin size={22} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-3 rounded-xl glass hover:border-border-hover text-text-muted hover:text-text transition-all"
            aria-label="Email"
          >
            <Send size={22} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
