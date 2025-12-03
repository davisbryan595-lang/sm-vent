"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const services = [
  {
    id: 1,
    title: "Air Duct Cleaning",
    description: "Professional cleaning for homes and commercial buildings. Remove dust, allergens, and contaminants.",
    image: "/images/air-duct-cleaning-service.jpg",
  },
  {
    id: 2,
    title: "Dryer Vent Cleaning",
    description: "Prevent fires and improve efficiency. Our thorough cleaning eliminates lint buildup safely.",
    image: "/images/dryer-vent-cleaning.jpg",
  },
  {
    id: 3,
    title: "System Inspection & Sanitizing",
    description: "Complete system evaluation and eco-friendly sanitization for optimal air quality.",
    image: "/images/system-inspection.jpg",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive vent cleaning solutions tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group relative bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-accent transition-all duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -12, boxShadow: "0 20px 40px rgba(16, 185, 129, 0.15)" }}
            >
              <div className="relative h-48 overflow-hidden bg-gray-300">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  fill
                  quality={100}
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-all duration-300" />
              </div>

              {/* Green accent bar */}
              <div className="absolute top-0 left-0 w-1 h-full bg-accent transform -translate-x-1 group-hover:translate-x-0 transition-transform duration-300 z-10" />

              <div className="p-8">
                <h3 className="text-2xl font-bold text-primary mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
