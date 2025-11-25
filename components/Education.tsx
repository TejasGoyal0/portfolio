'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap } from 'lucide-react'

interface EducationItem {
  institution: string
  degree: string
  period: string
  details?: string
}

const education: EducationItem[] = [
  {
    institution: 'Bennett University',
    degree: "Bachelor's of Technology in Computer Science Engineering",
    period: '2022 - 2026',
    details: '9.71 CGPA',
  },
  {
    institution: 'Bharti Public School',
    degree: 'Senior Secondary (CBSE)',
    period: '2010 - 2022',
    details: 'X - 91.2% | XII - 89.5%',
  },
]

export default function Education() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="education" className="section-padding relative">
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
              <span className="text-gradient">Education</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-mono-400 dark:via-mono-600 to-transparent mx-auto"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {education.map((edu, index) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 30 }}
                transition={{ duration: 0.7, delay: index * 0.15, type: "spring" }}
                className="glass rounded-3xl p-8 md:p-10 hover:glass-strong transition-all duration-500 light-source shadow-strong card-hover"
              >
                <div className="flex items-start gap-6">
                  <div className="glass-strong rounded-2xl p-4 shadow-medium">
                    <GraduationCap size={32} className="text-mono-700 dark:text-mono-200" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl md:text-3xl font-extrabold text-mono-900 dark:text-mono-50 mb-3">
                      {edu.institution}
                    </h3>
                    <p className="text-lg text-mono-700 dark:text-mono-200 mb-3 font-light">{edu.degree}</p>
                    <p className="text-mono-500 dark:text-mono-400 mb-3">{edu.period}</p>
                    {edu.details && (
                      <p className="text-xl text-mono-900 dark:text-mono-50 font-bold">{edu.details}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

