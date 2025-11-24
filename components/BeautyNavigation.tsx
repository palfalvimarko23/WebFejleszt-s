'use client'

import { useState, useEffect } from 'react'

export default function BeautyNavigation() {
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
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="text-2xl font-bold text-gray-900">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-500">
              Szépségszalon
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
            >
              Kezdőlap
            </button>
            <button
              onClick={() => scrollToSection('szolgaltatasok')}
              className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
            >
              Szolgáltatások
            </button>
            <button
              onClick={() => scrollToSection('velemenyek')}
              className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
            >
              Vélemények
            </button>
            <button
              onClick={() => scrollToSection('kapcsolat')}
              className="text-gray-700 hover:text-pink-600 transition-colors font-medium"
            >
              Kapcsolat
            </button>
          </div>
          <a
            href="#kapcsolat"
            className="px-6 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Időpontfoglalás
          </a>
        </div>
      </div>
    </nav>
  )
}

