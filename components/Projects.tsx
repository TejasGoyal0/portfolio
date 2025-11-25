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
    name: 'Aluminds',
    description:
      'SIH\'24 Winning Project - MI based project for quality control in aluminium wire road production. Led the team of 6 to develop a ml-powered app that predicts and control parameters of aluminium wire rod using a regression-based supermodel. Reduced the internet bandwidth requirement to 20% by providing an option to run the model locally on the mobile device using flutter Tflite.',
    period: 'October 2024 - December 2024',
    technologies: ['ReactJS', 'Flutter', 'ExpressJS', 'Python', 'SQLite', 'FastAPI', 'Firebase', 'Docker'],
    source: 'https://github.com/TejasGoyal0/sih-2024',
  },
  {
    name: 'Wiranium',
    description:
      'A return and refund management solution driven by data analysis. Built an algorithm to track user activity on ecom apps and flag users that exploit returns and exchange policies. Used Render to host the algorithm script and allowed store admins to set decision parameters making it 3X more scalable.',
    period: 'December 2023 - January 2024',
    technologies: ['Python', 'Flask', 'Remix', 'GraphQL', 'Polaris UI', 'TypeScript'],
    source: 'https://github.com/TejasGoyal0/refuse',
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

