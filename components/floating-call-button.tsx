"use client"

import { motion } from "framer-motion"

export default function FloatingCallButton() {
  return (
    <motion.a
      href="tel:619-558-6293"
      className="fixed bottom-8 right-8 z-40 flex items-center gap-2 bg-accent text-primary px-6 py-4 rounded-full font-bold shadow-2xl hover:shadow-3xl"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      whileHover={{ scale: 1.1, boxShadow: "0 0 40px rgba(16, 185, 129, 0.5)" }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
      >
        📞
      </motion.div>
      <span className="hidden sm:inline">Call Now</span>
    </motion.a>
  )
}
