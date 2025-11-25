'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Calendar } from 'lucide-react'

interface Position {
  title: string
  organization: string
  period: string
  description: string
  link?: string
  linkText?: string
}

const positions: Position[] = [
  {
    title: 'Content Writer',
    organization: 'GeeksForGeeks',
    period: 'July 2024 - Present',
    description:
      "I like to write technical articles for GeeksForGeeks in my past time. Let's me be updated with various kinds of technologies.",
    link: 'https://auth.geeksforgeeks.org/user/username/articles',
    linkText: 'Contributions',
  },
  {
    title: 'Summer Immersion Participant',
    organization: 'FPT University, Da Nang, Vietnam',
    period: 'July 2024',
    description:
      'Participated in a 10-day fully funded Summer Immersion Programme in Vietnam hosted by FPT University, providing rich insights into Vietnamese culture from a entrepreneurship and technological point of view.',
    link: 'https://fpt.edu.vn',
    linkText: 'Website',
  },
  {
    title: 'Technical Co-Head',
    organization: 'Computer Society of India, Bennett University',
    period: 'August 2023 - May 2024',
    description:
      'As the technical co-head of the CSI chapter of my university, I was responsible for organizing various events, workshops, and hackathons. I also mentored and guided students in their technical journey.',
    link: 'https://csi.bennett.edu.in',
    linkText: 'Website',
  },
  {
    title: 'Research Content Management',
    organization: 'Bennett Undergraduate Research Society (BURS)',
    period: 'September 2022 - May 2023',
    description:
      'The research society peaked my interest in the field of research, allowing me to be guided by seniors to work on various research related projects as well as organizing events like Rescon.',
    link: 'https://burs.bennett.edu.in',
    linkText: 'Website',
  },
]

export default function Positions() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="positions" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="text-gradient">Positions of Responsibility</span>
          </h2>
          <p className="text-center text-mono-600 dark:text-mono-400 mb-12">
            I believe in the power of collaboration and teamwork. So I like to keep myself busy
            while working in different communities and projects.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {positions.map((position, index) => (
              <motion.div
                key={position.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass rounded-2xl p-6 md:p-8 hover:glass-strong transition-all duration-300 light-source shadow-medium"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-mono-900 dark:text-mono-50 mb-1">
                      {position.title}
                    </h3>
                    <p className="text-mono-700 dark:text-mono-200 mb-2">{position.organization}</p>
                    <div className="flex items-center gap-2 text-mono-500 dark:text-mono-400 text-sm">
                      <Calendar size={14} />
                      <span>{position.period}</span>
                    </div>
                  </div>
                </div>
                <p className="text-mono-700 dark:text-mono-200 leading-relaxed mb-4">{position.description}</p>
                {position.link && (
                  <a
                    href={position.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-mono-900 dark:text-mono-50 hover:opacity-80 transition-opacity font-medium"
                  >
                    <span>{position.linkText}</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

