import { motion } from "framer-motion";
import { ExternalLink, Github, Star } from "lucide-react";
import { projects } from "../data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="section-padding">
      <SectionHeading
        label="Projects"
        title="Featured Work"
        subtitle="End-to-end applications spanning ML pipelines and full-stack development."
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {projects.map((project, i) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`glass rounded-2xl p-8 flex flex-col hover:border-border-hover transition-all group ${
              project.featured && i === 0 ? "lg:col-span-2" : ""
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                {project.featured && (
                  <Star size={16} className="text-cyan fill-cyan" />
                )}
                <h3 className="font-display font-bold text-xl group-hover:text-accent-light transition-colors">
                  {project.title}
                </h3>
              </div>
              <div className="flex gap-2">
                {project.github && project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-bg-elevated transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                )}
                {project.live && project.live !== "#" && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg text-text-muted hover:text-text hover:bg-bg-elevated transition-colors"
                    aria-label="Live demo"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>

            <p className="text-text-muted mb-5 leading-relaxed">
              {project.description}
            </p>

            <ul className="space-y-2 mb-6 flex-1">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="text-sm text-text-muted flex items-start gap-2"
                >
                  <span className="text-accent mt-1.5 shrink-0">▸</span>
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-accent/10 text-accent-light"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
