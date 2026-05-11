"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0A0F1E]"
    >
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(59,130,246,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full py-24">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Text */}
          <div className="flex-1 text-center md:text-left">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[#3B82F6] text-sm font-semibold tracking-widest uppercase mb-4"
            >
              Tech with Sam
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6"
            >
              Sam Han
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed"
            >
              Building AI systems that move the needle — from newsroom algorithms to
              enterprise-scale ML.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-4 justify-center md:justify-start"
            >
              <a
                href="#projects"
                className="px-8 py-3 bg-[#3B82F6] hover:bg-[#60A5FA] text-white font-semibold rounded-lg transition-colors text-sm"
              >
                View My Work
              </a>
              <a
                href="https://www.linkedin.com/in/eui-hong-sam-han-ab43753"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-white/20 hover:border-[#3B82F6] text-white font-semibold rounded-lg transition-colors text-sm"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/mmmshan"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 border border-white/20 hover:border-[#3B82F6] text-white font-semibold rounded-lg transition-colors text-sm"
              >
                GitHub
              </a>
            </motion.div>
          </div>

          {/* Headshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div className="relative w-52 h-52 md:w-72 md:h-72">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3B82F6]/40 to-transparent blur-xl" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/10 bg-[#111827]">
                <Image
                  src="/headshot.jpg"
                  alt="Sam Han"
                  fill
                  className="object-cover"
                  priority
                  onError={() => {}}
                />
                {/* Fallback initials if no photo */}
                <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-[#3B82F6]/60">
                  SH
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-gray-600 to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  )
}
