'use client'

import { useState, useEffect } from 'react'

export default function SimRacingNavigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/95 backdrop-blur-md shadow-lg border-b border-cyan-500/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="text-2xl font-bold text-white">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-red-500">
              SimRacing
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Kezdőlap
            </button>
            <button
              onClick={() => scrollToSection('termekek')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Termékek
            </button>
            <button
              onClick={() => scrollToSection('markak')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Márkák
            </button>
            <button
              onClick={() => scrollToSection('kapcsolat')}
              className="text-gray-300 hover:text-cyan-400 transition-colors font-medium"
            >
              Kapcsolat
            </button>
          </div>
          <a
            href="#termekek"
            className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 transition-all duration-200"
          >
            Vásárlás
          </a>
        </div>
      </div>
    </nav>
  )
}

