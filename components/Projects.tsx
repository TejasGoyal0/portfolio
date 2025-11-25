'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'

interface Project {
  name: string
  description: string
  period: string
  technologies: string[]
  website?: string
  source?: string
}

const projects: Project[] = [
  {
    name: 'Prabhawatt',
    description:
      'Architected a Time of Use (TOU) energy management platform integrating Solar and Grid data. Implemented a Web3-based marketplace for decentralized excess energy trading using smart contracts.',
    period: 'Nov 2024 - Present',
    technologies: ['Next.js', 'TypeScript', 'LLaMa 3.2', 'Web3.js', 'System Design'],
    website: 'https://prabhawatt.com',
    source: 'https://github.com/username/prabhawatt',
  },
  {
    name: 'Cal Buddy',
    description:
      'Developed an AI-powered calendar assistant capable of natural language scheduling and context-aware task management. Optimized LLM context window usage for efficient long-term memory.',
    period: 'September 2024 - October 2024',
    technologies: ['Next.js', 'TypeScript', 'CopilotKit', 'Appwrite', 'Vector DB'],
    website: 'https://calbuddy.com',
    source: 'https://github.com/username/calbuddy',
  },
  {
    name: 'BU News',
    description:
      'Engineered a verified news distribution platform for university campuses to combat misinformation. Implemented role-based access control and real-time content moderation.',
    period: 'April 2023 - March 2023',
    technologies: ['Java', 'Android SDK', 'Firebase', 'NoSQL'],
    website: 'https://play.google.com/store/apps/details?id=com.bunews',
    source: 'https://github.com/username/bunews',
  },
  {
    name: 'Asclepius',
    description:
      'Built a desktop-based inventory management system for healthcare centers. Designed a normalized SQLite database schema to handle thousands of medicine records efficiently.',
    period: 'Dec 2022 - Jan 2023',
    technologies: ['Python', 'Tkinter', 'SQLite', 'MVC Architecture'],
    source: 'https://github.com/username/asclepius',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
              Technical <span className="text-slate-400 dark:text-slate-600">Projects</span>
            </h2>
            <div className="w-24 h-1 bg-accent rounded-full mx-auto"></div>
            <p className="mt-6 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A selection of complex engineering challenges I've solved, ranging from distributed systems to AI-powered applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="text-accent" size={24} />
                </div>

                <div className="flex flex-col h-full">
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">
                        {project.name}
                      </h3>
                    </div>
                    <p className="text-sm font-medium text-accent mb-4">{project.period}</p>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      {project.website && (
                        <a
                          href={project.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-accent transition-colors"
                        >
                          <ExternalLink size={16} />
                          Live Demo
                        </a>
                      )}
                      {project.source && (
                        <a
                          href={project.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:text-accent transition-colors"
                        >
                          <Github size={16} />
                          Source Code
                        </a>
                      )}
                    </div>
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

