"use client"

import { motion } from "framer-motion"
import { experience } from "@/data/experience"

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-[#111827]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#3B82F6] text-sm font-semibold tracking-widest uppercase mb-3">
            Career
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-16">
            Work Experience
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#3B82F6]/50 via-[#3B82F6]/20 to-transparent" />

          <div className="space-y-10">
            {experience.map((item, i) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative pl-12 md:pl-16"
              >
                {/* Dot */}
                <div className="absolute left-2 md:left-4 top-1.5 w-4 h-4 rounded-full border-2 border-[#3B82F6] bg-[#111827]" />

                <div className="bg-[#0A0F1E] border border-white/5 rounded-xl p-6 hover:border-[#3B82F6]/20 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.role}</h3>
                      <p className="text-[#3B82F6] text-sm font-medium">{item.company}</p>
                    </div>
                    <span className="text-xs text-gray-500 font-mono shrink-0">{item.period}</span>
                  </div>
                  <ul className="space-y-2">
                    {item.bullets.map((b) => (
                      <li key={b} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
                        <span className="text-[#3B82F6] mt-1.5 shrink-0">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
