'use client'

import { useEffect, useState } from 'react'
import { Download, ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const { scrollY } = useScroll()
  const y1 = useTransform(scrollY, [0, 500], [0, 200])
  const y2 = useTransform(scrollY, [0, 500], [0, -150])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden section-padding pt-32">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] animate-pulse-slow" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300">Open to Opportunities</span>
          </motion.div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6 leading-[1.1]">
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-slate-200 dark:to-slate-400">
              Scalable
            </span> <br />
            <span className="relative inline-block">
              Solutions
              <motion.svg
                className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-60"
                viewBox="0 0 100 10"
                preserveAspectRatio="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </motion.svg>
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-lg leading-relaxed">
            I'm <span className="font-semibold text-slate-900 dark:text-white">Your Name</span>, a software engineer specialized in building robust backend systems, cloud infrastructure, and high-performance web applications.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="px-8 py-4 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold hover:scale-105 transition-transform duration-300 flex items-center gap-2 shadow-lg shadow-slate-900/20 dark:shadow-white/20"
            >
              View Projects
              <ArrowRight size={20} />
            </a>
            <a
              href="/resume.pdf"
              className="px-8 py-4 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors duration-300 flex items-center gap-2"
            >
              <Download size={20} />
              Resume
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 text-slate-500 dark:text-slate-400">
            <a href="#" className="hover:text-accent transition-colors"><Github size={24} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Linkedin size={24} /></a>
            <a href="#" className="hover:text-accent transition-colors"><Mail size={24} /></a>
          </div>
        </motion.div>

        {/* Visual Content */}
        <div className="relative hidden lg:block h-[600px]">
          <motion.div
            style={{ y: y1, x: mousePosition.x * 20, rotate: mousePosition.x * 5 }}
            className="absolute top-10 right-10 w-72 h-96 bg-slate-200 dark:bg-slate-800 rounded-2xl rotate-6 border border-slate-300 dark:border-slate-700 shadow-2xl z-10 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-300 dark:from-slate-800 dark:to-slate-900 opacity-50" />
            <div className="p-6 font-mono text-xs text-slate-600 dark:text-slate-400">
              <div className="mb-2 text-blue-500">// System Architecture</div>
              <div className="space-y-1">
                <div>interface SystemConfig {'{'}</div>
                <div className="pl-4">scale: <span className="text-purple-500">'auto'</span>;</div>
                <div className="pl-4">region: <span className="text-green-500">'us-east-1'</span>;</div>
                <div className="pl-4">uptime: <span className="text-orange-500">99.99</span>;</div>
                <div>{'}'}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            style={{ y: y2, x: mousePosition.x * -20, rotate: mousePosition.x * -5 }}
            className="absolute top-32 right-48 w-80 h-80 bg-white dark:bg-[#0A0A0A] rounded-2xl -rotate-12 border border-slate-200 dark:border-slate-800 shadow-xl z-20 p-6 glass-card"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="text-xs font-mono text-slate-400">api.ts</div>
            </div>
            <div className="space-y-3 font-mono text-sm">
              <div className="text-purple-500">class <span className="text-yellow-500">Engineer</span> <span className="text-slate-600 dark:text-slate-400">implements</span> <span className="text-yellow-500">ProblemSolver</span> {'{'}</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">
                <span className="text-blue-500">public</span> stack = [
              </div>
              <div className="pl-8 text-green-500">'TypeScript', 'Go', 'AWS'</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">];</div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">
                <span className="text-blue-500">build</span>() {'{'}
              </div>
              <div className="pl-8 text-slate-600 dark:text-slate-400">
                return <span className="text-orange-500">new</span> <span className="text-yellow-500">Solution</span>();
              </div>
              <div className="pl-4 text-slate-600 dark:text-slate-400">{'}'}</div>
              <div className="text-slate-600 dark:text-slate-400">{'}'}</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

