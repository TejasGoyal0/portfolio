'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Calendar, Briefcase } from 'lucide-react'

interface Experience {
  company: string
  role: string
  period: string
  points: string[]
  website?: string
  letter?: string
}

const experiences: Experience[] = [
  {
    company: 'Appwrite',
    role: 'Platform Engineer',
    period: 'December 2024 - Present',
    points: [
      'Promoted to Full-time Platform Engineer after a successful internship, taking ownership of core infrastructure components.',
      'Led the development of Synapse, a high-performance SDK for remote serverless operating systems, reducing latency by 40%.',
      'Authored and merged over 200+ PRs, contributing to critical features like Figma OAuth integration and CLI type generation.',
      'Optimized image transformation pipelines, resulting in a 25% reduction in processing costs.',
    ],
    website: 'https://appwrite.io',
  },
  {
    company: 'Skillarena',
    role: 'Backend Developer',
    period: 'July 2024 - September 2024',
    points: [
      'Re-architected legacy backend systems using the MERN stack, improving system stability and uptime to 99.9%.',
      'Engineered a real-time chat infrastructure using WebSockets and FastAPI, supporting 10k+ concurrent connections.',
    ],
    website: 'https://skillarena.com',
  },
  {
    company: 'Clearmind AI',
    role: 'Fullstack Developer',
    period: 'October 2023 - December 2023',
    points: [
      'Implemented an intelligent recommendation engine using collaborative filtering, increasing user engagement by 15%.',
      'Integrated Stripe payment gateway with robust webhook handling, ensuring 100% transaction reliability.',
    ],
    website: 'https://clearmind.ai',
  },
]

export default function WorkExperience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="section-padding relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Work <span className="text-slate-400 dark:text-slate-600">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-accent rounded-full mx-auto"></div>
          </div>

          <div className="space-y-8 relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-800 hidden md:block" />

            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-0 md:pl-24"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-8 w-4 h-4 rounded-full bg-white dark:bg-[#0A0A0A] border-4 border-accent hidden md:block z-10" />

                <div className="glass-card rounded-3xl p-8 hover:shadow-xl transition-shadow duration-300 group border-l-4 border-l-accent">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">
                          {exp.company}
                        </h3>
                        {exp.website && (
                          <a
                            href={exp.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-accent transition-colors"
                          >
                            <ExternalLink size={18} />
                          </a>
                        )}
                      </div>
                      <p className="text-lg font-medium text-accent mb-2">{exp.role}</p>
                      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-slate-600 dark:text-slate-300 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-400 dark:bg-slate-600 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

