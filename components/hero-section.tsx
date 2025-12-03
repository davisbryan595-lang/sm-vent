"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function HeroSection() {
  const [particles, setParticles] = useState<any[]>([])

  useEffect(() => {
    // Generate floating leaf particles
    const newParticles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 6 + Math.random() * 4,
    }))
    setParticles(newParticles)
  }, [])

  return (
    <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <Image
        src="/images/hero-background.jpg"
        alt="Professional HVAC vent cleaning service"
        fill
        priority
        quality={100}
        className="absolute inset-0 object-cover"
      />

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <motion.div
          className="absolute top-20 right-20 w-72 h-72 bg-accent rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
        />
      </div>

      {/* Floating leaf particles */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute text-accent text-2xl pointer-events-none"
          style={{ left: `${particle.left}%`, bottom: "-20px" }}
          animate={{ y: [-20, -window.innerHeight - 100], rotate: 360 }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          🍃
        </motion.div>
      ))}

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 py-20">
        {/* Main heading */}
        <motion.h1
          className="text-6xl md:text-7xl font-bold text-white mb-6 text-balance"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Breathe Easy
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-2xl md:text-3xl text-accent mb-4 font-semibold"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Professional Air Duct & Dryer Vent Cleaning
        </motion.p>

        {/* Service info banner */}
        <motion.div
          className="bg-white/10 backdrop-blur border border-white/20 rounded-full px-8 py-4 mx-auto w-fit mb-12 inline-block"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <p className="text-white font-semibold text-lg">Serving Chula Vista & All San Diego County • 7 Days a Week</p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          <motion.button
            className="px-10 py-4 bg-accent text-primary font-bold text-lg rounded-full hover:shadow-2xl transition-all"
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Free Inspection
          </motion.button>

          <motion.a
            href="tel:619-558-6293"
            className="px-10 py-4 border-2 border-white text-white font-bold text-lg rounded-full hover:bg-white/10 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Call 619-558-6293
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
      >
        <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}
