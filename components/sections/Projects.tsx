"use client"

import { motion } from "framer-motion"
import { projects } from "@/data/projects"

const typeBadge: Record<string, string> = {
  industry: "Industry",
  research: "Research",
  patent: "Patent",
}

const typeBadgeColor: Record<string, string> = {
  industry: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  research: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  patent: "bg-amber-500/10 text-amber-400 border-amber-500/20",
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#3B82F6] text-sm font-semibold tracking-widest uppercase mb-3">
            Work
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16">
            Projects & Research
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-[#0A0F1E] border border-white/5 rounded-xl p-6 flex flex-col gap-4 hover:border-[#3B82F6]/30 transition-colors group"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-white group-hover:text-[#60A5FA] transition-colors leading-snug">
                  {project.title}
                </h3>
                <span
                  className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded border ${typeBadgeColor[project.type]}`}
                >
                  {typeBadge[project.type]}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-400 leading-relaxed flex-1">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#3B82F6] hover:text-[#60A5FA] font-medium transition-colors self-end"
                >
                  GitHub →
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
