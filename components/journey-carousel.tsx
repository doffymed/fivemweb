'use client'

import { useState } from 'react'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import Link from 'next/link'

export default function JourneyCarousel() {
  const [current, setCurrent] = useState(0)

  const slides = [
    {
      title: 'Welcome to Sirius RP',
      description: 'Start your adventure in the most immersive FiveM roleplay experience. Build your character, forge relationships, and create unforgettable stories in our thriving universe.',
      accent: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'Create Your Identity',
      description: 'Every character is unique. Define your background, personality, and role in our community. Will you be a law enforcer, a business owner, or something entirely different?',
      accent: 'from-blue-500 to-purple-600'
    },
    {
      title: 'Join the Community',
      description: 'Become part of a thriving roleplay community where cooperation, creativity, and storytelling come together. Make friends, earn respect, and build your legacy in Sirius RP.',
      accent: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Ready to Begin?',
      description: 'Fill out your application and join thousands of players already experiencing the ultimate roleplay adventure at Sirius RP. Complete the form and wait for approval from our admin team.',
      accent: 'from-cyan-500 to-blue-600',
      isLast: true
    }
  ]

  const next = () => {
    setCurrent((current + 1) % slides.length)
  }

  const prev = () => {
    setCurrent((current - 1 + slides.length) % slides.length)
  }

  const slide = slides[current]

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-6">
      <div className="w-full max-w-3xl">
        <div className={`bg-gradient-to-br ${slide.accent} rounded-lg p-0.5 mb-8`}>
          <div className="bg-black rounded-lg p-12 md:p-16">
            {/* Slide Content */}
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                {slide.title}
              </h2>
              <p className="text-neutral-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
                {slide.description}
              </p>
            </div>

            {/* Slide Indicator */}
            <div className="flex justify-center gap-2 mb-8">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={`h-2 rounded-full transition-all ${
                    index === current
                      ? `bg-gradient-to-r ${slide.accent} w-8`
                      : 'bg-neutral-700 w-2'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={prev}
                className="p-2 rounded-lg border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-600 transition"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <div className="text-center text-neutral-500 text-sm">
                {current + 1} / {slides.length}
              </div>

              {current === slides.length - 1 ? (
                <Link href="/application">
                  <button className="p-2 rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 transition font-semibold flex items-center gap-2">
                    Start Application
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </Link>
              ) : (
                <button
                  onClick={next}
                  className="p-2 rounded-lg border border-neutral-700 text-neutral-400 hover:text-white hover:border-neutral-600 transition"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Skip Link */}
        <div className="text-center">
          <Link href="/application">
            <button className="text-neutral-500 hover:text-white transition text-sm">
              Skip to Application →
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
