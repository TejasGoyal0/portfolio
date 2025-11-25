'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const skills = [
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'Postgres',
  'Docker',
  'Kubernetes',
  'Appwrite',
  'React',
  'Tailwind CSS',
  'MongoDB',
  'Redis',
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="text-5xl md:text-7xl font-extrabold mb-4">
              <span className="text-gradient">Skills</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-mono-400 dark:via-mono-600 to-transparent mx-auto"></div>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0, rotate: -180 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  type: 'spring',
                  stiffness: 200,
                }}
                className="glass rounded-full px-8 py-4 hover:glass-strong transition-all duration-500 hover:scale-110 hover:-translate-y-1 cursor-default shadow-medium group"
              >
                <span className="text-mono-900 dark:text-mono-50 font-bold text-lg group-hover:text-gradient transition-all">
                  {skill}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

