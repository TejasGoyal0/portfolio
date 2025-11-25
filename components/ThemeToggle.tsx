'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="glass-strong rounded-full p-3 hover:scale-110 transition-all duration-300 shadow-soft"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon size={20} className="text-mono-700" />
      ) : (
        <Sun size={20} className="text-mono-200" />
      )}
    </button>
  )
}


