"use client"

import { motion } from "framer-motion"
import { skillGroups } from "@/data/skills"

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0A0F1E]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#3B82F6] text-sm font-semibold tracking-widest uppercase mb-3">
            Expertise
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16">
            Skills
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#111827] border border-white/5 rounded-xl p-6 hover:border-[#3B82F6]/20 transition-colors"
            >
              <h3 className="text-sm font-semibold text-[#60A5FA] tracking-widest uppercase mb-5">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium text-gray-300 bg-white/5 border border-white/5 rounded-full hover:border-[#3B82F6]/40 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
