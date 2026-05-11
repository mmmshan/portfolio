"use client"

import { motion } from "framer-motion"

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-[#0A0F1E]">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[#3B82F6] text-sm font-semibold tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-gray-400 mb-12 leading-relaxed">
            Whether you&apos;re looking to bring an AI initiative to life or just want to talk through
            a hard problem — I&apos;m always up for a good conversation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.linkedin.com/in/eui-hong-sam-han-ab43753"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-[#3B82F6] hover:bg-[#60A5FA] text-white font-semibold rounded-lg transition-colors text-sm"
            >
              Connect on LinkedIn
            </a>
            <a
              href="mailto:mmmshan@gmail.com"
              className="px-8 py-3 border border-white/20 hover:border-[#3B82F6] text-white font-semibold rounded-lg transition-colors text-sm"
            >
              Send an Email
            </a>
            <a
              href="https://github.com/mmmshan"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border border-white/20 hover:border-[#3B82F6] text-white font-semibold rounded-lg transition-colors text-sm"
            >
              GitHub
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-24 border-t border-white/5 pt-8">
        <p className="text-center text-xs text-gray-600">
          © {new Date().getFullYear()} Sam Han · Built with Next.js & Tailwind CSS
        </p>
      </div>
    </section>
  )
}
