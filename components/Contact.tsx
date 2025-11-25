'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Mail, Linkedin } from 'lucide-react'

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Let's <span className="text-slate-400 dark:text-slate-600">Connect</span>
            </h2>
            <div className="w-24 h-1 bg-accent rounded-full mx-auto"></div>
            <p className="mt-6 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              I am currently actively looking for full-time engineering roles. If you think I'd be a good fit for your team, I'd love to chat.
            </p>
          </div>

          <div className="max-w-2xl mx-auto">
            {/* Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card rounded-3xl p-8 md:p-12"
            >
              <p className="text-slate-600 dark:text-slate-300 text-center text-lg leading-relaxed mb-8">
                Feel free to reach out to me via email or connect with me on LinkedIn. I'm always open to discussing new opportunities and collaborations!
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:tejasgoya72@gmail.com"
                  className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 hover:border-accent/50 hover:shadow-lg transition-all duration-300 flex items-center gap-4"
                >
                  <div className="p-3 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Mail size={24} />
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-200 group-hover:text-accent transition-colors">tejasgoya72@gmail.com</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/tejas-goyal-862017246/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 hover:border-accent/50 hover:shadow-lg transition-all duration-300 flex items-center gap-4"
                >
                  <div className="p-3 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-colors">
                    <Linkedin size={24} />
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-200 group-hover:text-accent transition-colors">LinkedIn</span>
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

