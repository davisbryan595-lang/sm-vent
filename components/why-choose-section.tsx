"use client"

import { motion } from "framer-motion"

const reasons = [
  {
    id: 1,
    title: "Licensed & Insured",
    description: "Full coverage and professional credentials for your peace of mind",
    icon: "✓",
  },
  {
    id: 2,
    title: "7 Days a Week Service",
    description: "Available whenever you need us, including weekends and holidays",
    icon: "📅",
  },
  {
    id: 3,
    title: "Same-Day Appointments",
    description: "Flexible scheduling to accommodate your busy lifestyle",
    icon: "⚡",
  },
  {
    id: 4,
    title: "Eco-Friendly Methods",
    description: "Safe, environmentally conscious cleaning solutions for your family",
    icon: "🌱",
  },
]

export default function WhyChooseSection() {
  return (
    <section id="why-choose" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Why Choose SM Vent</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We set the standard for professional vent cleaning in San Diego
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.id}
              className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white border border-primary/50 relative overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -8 }}
            >
              {/* Green accent elements */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/10 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-300" />

              <motion.div className="text-5xl mb-6 relative z-10" whileHover={{ scale: 1.3, rotate: 10 }}>
                {reason.icon === "✓" && <div className="text-accent">✓</div>}
                {reason.icon === "📅" && "📅"}
                {reason.icon === "⚡" && "⚡"}
                {reason.icon === "🌱" && "🌱"}
              </motion.div>

              <h3 className="text-2xl font-bold mb-3 relative z-10">{reason.title}</h3>
              <p className="text-white/90 relative z-10 leading-relaxed">{reason.description}</p>

              {/* Green checkmark accent */}
              {reason.icon === "✓" && (
                <div className="absolute bottom-0 right-0 w-full h-1 bg-accent transform translate-x-0 group-hover:-translate-x-0 transition-transform" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
