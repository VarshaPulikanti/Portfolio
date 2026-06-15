import { motion } from "framer-motion";
import { skillCategories } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <SectionHeading
        label="Skills"
        title="Tech Stack"
        subtitle="Tools and technologies I use to build intelligent applications."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="glass rounded-2xl p-6 hover:border-border-hover transition-colors group"
          >
            <h3 className="font-display font-semibold text-lg mb-4 group-hover:text-accent-light transition-colors">
              {cat.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-lg bg-bg-elevated border border-border text-text-muted hover:text-text hover:border-accent/40 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
