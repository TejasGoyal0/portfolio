'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              About <span className="text-slate-400 dark:text-slate-600">Me</span>
            </h2>
            <div className="w-24 h-1 bg-accent rounded-full mx-auto"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-500" />

            <div className="relative z-10 space-y-6 text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
              <p>
                I am <span className="font-semibold text-slate-900 dark:text-white">Your Name</span>, a{' '}
                <span className="font-semibold text-accent">Platform Engineer</span> with a strong foundation in building scalable, distributed systems. My expertise lies in designing robust backend architectures and optimizing cloud infrastructure for performance and reliability.
              </p>
              <p>
                Beyond code, I am deeply interested in <span className="font-semibold text-slate-900 dark:text-white">System Design</span> and <span className="font-semibold text-slate-900 dark:text-white">Artificial Intelligence</span>. I actively contribute to open-source projects and enjoy solving complex engineering challenges that require a deep understanding of computer science fundamentals.
              </p>
              <p>
                I thrive in collaborative environments where I can drive technical decisions, mentor peers, and deliver high-impact solutions that align with business goals.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

