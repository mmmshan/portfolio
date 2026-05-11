"use client"

import { motion } from "framer-motion"

const stats = [
  { value: "8+", label: "Years at The Washington Post" },
  { value: "Ph.D.", label: "Computer Science, U of Minnesota" },
  { value: "20%", label: "CLV lift via RL-powered paywall" },
  { value: "2", label: "Issued U.S. Patents in ML/AI" },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0A0F1E]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-[#3B82F6] text-sm font-semibold tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-12">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-5 text-gray-400 leading-relaxed"
          >
            <p>
              I&apos;m a machine learning practitioner and AI leader with a Ph.D. in Computer
              Science and nearly a decade of experience building AI systems that drive real
              business outcomes.
            </p>
            <p>
              As The Washington Post&apos;s first Chief AI Officer, I lead the organization&apos;s
              AI strategy — from reinforcement learning models that increased customer lifetime
              value by 20%, to governance frameworks that responsibly scale AI across the
              newsroom and beyond.
            </p>
            <p>
              I believe the best AI work sits at the intersection of deep technical rigor and
              clear product thinking. I&apos;ve spent my career building systems that don&apos;t just
              perform well in notebooks — they ship, scale, and matter.
            </p>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#111827] border border-white/5 rounded-xl p-6 hover:border-[#3B82F6]/30 transition-colors"
              >
                <p className="text-3xl font-extrabold text-[#60A5FA] mb-2">{stat.value}</p>
                <p className="text-sm text-gray-500 leading-snug">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
