'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Trophy } from 'lucide-react'

const achievements = [
  'Winner of Smart India Hackathon 2024',
  'Qualified Goldman Sachs Aptitude Test',
  'Grabbed Top 10 Position in IIT Delhi\'s National Hackathon',
  'Shortlisted for Grand Finale in MuHackX 2.0 among 1200 participants',
]

export default function Achievements() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="achievements" className="section-padding relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            <span className="text-gradient">Achievements</span>
          </h2>
          <p className="text-center text-mono-600 dark:text-mono-400 mb-12">
            From going to Vietnam to participating in Hackathons, I like to keep exploring and
            learning new things.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement}
                initial={{ opacity: 0, rotateY: -90 }}
                animate={isInView ? { opacity: 1, rotateY: 0 } : { opacity: 0, rotateY: -90 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: 'spring',
                  stiffness: 100,
                }}
                className="glass rounded-xl p-6 hover:glass-strong transition-all duration-300 hover:scale-105 text-center group light-source shadow-soft"
              >
                <Trophy
                  size={32}
                  className="mx-auto mb-3 text-mono-700 dark:text-mono-200 group-hover:scale-110 transition-all"
                />
                <p className="text-mono-900 dark:text-mono-50 font-semibold text-sm">{achievement}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

