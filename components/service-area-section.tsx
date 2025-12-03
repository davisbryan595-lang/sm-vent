"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function ServiceAreaSection() {
  return (
    <section className="relative py-24 px-6 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Service Area</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Proudly serving Chula Vista and Greater San Diego County
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Map */}
          <motion.div
            className="relative h-80 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-lg"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Image
              src="/images/san-diego-map.jpg"
              alt="San Diego service area map"
              fill
              quality={100}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 flex items-center justify-center h-full">
              <div className="text-center">
                <div className="text-6xl mb-2">📍</div>
                <p className="text-white font-bold text-xl">Chula Vista</p>
                <p className="text-white/80 text-sm">San Diego County</p>
              </div>
            </div>
          </motion.div>

          {/* Service areas list */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="space-y-4">
              {[
                "Chula Vista",
                "National City",
                "San Diego",
                "Carlsbad",
                "Oceanside",
                "Encinitas",
                "Poway",
                "La Mesa",
                "El Cajon",
              ].map((area, index) => (
                <motion.div
                  key={area}
                  className="flex items-center gap-4 group"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.08 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 8 }}
                >
                  <motion.div className="w-3 h-3 rounded-full bg-accent" whileHover={{ scale: 1.5 }} />
                  <span className="text-lg text-primary font-semibold group-hover:text-accent transition-colors">
                    {area}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="mt-8 px-8 py-3 bg-accent text-white font-bold rounded-full hover:shadow-lg transition-all"
              whileHover={{ scale: 1.05 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Schedule Service Today
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
