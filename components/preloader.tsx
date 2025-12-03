"use client"

import { motion } from "framer-motion"

export default function Preloader() {
  return (
    <div className="fixed inset-0 bg-primary flex items-center justify-center z-50">
      <div className="text-center">
        {/* Spinning vent fan */}
        <motion.div
          className="mb-8 flex justify-center"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        >
          <img src="/images/smvent.jpg" alt="Loading" className="w-24 h-24 drop-shadow-lg" />
        </motion.div>

        {/* Loading text with animation */}
        <motion.h2
          className="text-3xl font-bold text-white mb-4"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
        >
          Breathe Easy
        </motion.h2>

        {/* Animated leaf */}
        <motion.div
          className="text-4xl"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
        >
          🍃
        </motion.div>
      </div>
    </div>
  )
}
