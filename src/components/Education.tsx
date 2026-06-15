import { motion } from "framer-motion";
import { Award } from "lucide-react";
import { certifications, education } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="section-padding">
      <SectionHeading
        label="Education & Certs"
        title="Credentials"
        subtitle="Academic background and industry-recognized certifications."
      />

      <div className="grid md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8"
        >
          <h3 className="font-display font-semibold text-lg mb-6 text-accent-light">
            Education
          </h3>
          <div className="border-l-2 border-accent/30 pl-6">
            <p className="font-display font-semibold text-lg">
              {education.degree}
            </p>
            <p className="text-text-muted mt-1">{education.institution}</p>
            <p className="font-mono text-sm text-cyan mt-2">
              Expected {education.expected}
            </p>
            <p className="text-sm text-text-muted mt-3">{education.focus}</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8"
        >
          <h3 className="font-display font-semibold text-lg mb-6 text-accent-light">
            Certifications
          </h3>
          <ul className="space-y-5">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan/10 text-cyan shrink-0 mt-0.5">
                  <Award size={16} />
                </div>
                <div>
                  <p className="font-medium">{cert.name}</p>
                  <p className="text-sm text-text-muted">{cert.issuer}</p>
                  <p className="text-xs font-mono text-cyan mt-0.5">
                    {cert.year}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
