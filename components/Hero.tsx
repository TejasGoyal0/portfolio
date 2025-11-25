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
            Hello , I'm <br />

            <span className="relative inline-block">
              Tejas Goyal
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
            a software engineer that specializes in building robust backend systems,dev tools, and high-performance web applications.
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
            <a href="https://github.com/TejasGoyal0" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Github size={24} /></a>
            <a href="https://www.linkedin.com/in/tejas-goyal-862017246/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors"><Linkedin size={24} /></a>
            <a href="mailto:tejasgoya72@gmail.com" className="hover:text-accent transition-colors"><Mail size={24} /></a>
          </div>
        </motion.div>

        {/* Visual Content */}
        <div className="relative hidden lg:block h-[600px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-[400px] h-[500px] rounded-2xl overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <img
              src="/hero-image.jpg"
              alt="Tejas Goyal"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            initial={{ opacity: 0, rotate: 10 }}
            animate={{ opacity: 1, rotate: -6 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[520px] border-2 border-accent/30 rounded-2xl -z-10"
          />
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl -z-20" />
        </div>
      </div>
    </section>
  )
}

