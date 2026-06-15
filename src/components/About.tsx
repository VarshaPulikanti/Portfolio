import { motion } from "framer-motion";
import { GraduationCap, Sparkles } from "lucide-react";
import { personalInfo, education } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="section-padding">
      <SectionHeading
        label="About"
        title="Who I Am"
        subtitle="Passionate about turning data and code into real-world impact."
      />

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8"
        >
          <p className="text-text-muted leading-relaxed text-lg mb-6">
            {personalInfo.about}
          </p>
          <div className="flex items-center gap-3 text-sm text-cyan">
            <Sparkles size={18} />
            <span>{personalInfo.availability}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-2xl p-8"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="p-3 rounded-xl bg-accent/10 text-accent">
              <GraduationCap size={24} />
            </div>
            <div>
              <h3 className="font-display font-semibold text-lg mb-1">
                {education.degree}
              </h3>
              <p className="text-text-muted mb-2">{education.institution}</p>
              <p className="text-sm text-cyan font-mono">
                Expected {education.expected}
              </p>
              <p className="text-sm text-text-muted mt-3">{education.focus}</p>
            </div>
          </div>

          {education.coursework && (
            <div>
              <p className="text-sm font-medium text-text mb-3">
                Relevant Coursework
              </p>
              <div className="flex flex-wrap gap-2">
                {education.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1 text-xs rounded-lg bg-bg-elevated border border-border text-text-muted"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
