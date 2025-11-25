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
                I am <span className="font-semibold text-slate-900 dark:text-white">Tejas Goyal</span>, a{' '}
                <span className="font-semibold text-accent">Software Engineer</span> currently pursuing my B.E. in Computer Science and Engineering at Chandigarh University. I specialize in building robust backend systems, developer tools, and high-performance web applications.
              </p>
              <p>
                My expertise spans across <span className="font-semibold text-slate-900 dark:text-white">full-stack development</span> with technologies like TypeScript, JavaScript, React.js, Next.js, and Node.js. I'm passionate about creating scalable solutions and have hands-on experience with modern tools like MongoDB, MySQL, Firebase, and Docker.
              </p>
              <p>
                I thrive in collaborative environments where I can leverage my design and frontend development skills to deliver high-impact solutions. I'm always eager to learn new technologies and solve complex engineering challenges that push the boundaries of what's possible.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

