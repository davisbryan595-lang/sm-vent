"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import Image from "next/image"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    service: "",
    bestTime: "",
  })

  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: any) => {
    e.preventDefault()
    const message = `New inspection request from ${formData.name} at ${formData.phone}`
    window.location.href = `tel:619-558-6293`
  }

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      <Image
        src="/images/contact-background.jpg"
        alt="Contact background"
        fill
        quality={100}
        className="absolute inset-0 object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6 text-balance">Book Your Free Inspection</h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Fill out the form below and we'll contact you within 24 hours to confirm your appointment
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-white/10 backdrop-blur rounded-xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold text-white mb-6">Get In Touch</h3>

              <div className="space-y-6">
                <div>
                  <p className="text-white/70 text-sm font-semibold mb-2">Phone</p>
                  <motion.a
                    href="tel:619-558-6293"
                    className="text-accent text-2xl font-bold hover:text-white transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    619-558-6293
                  </motion.a>
                </div>

                <div>
                  <p className="text-white/70 text-sm font-semibold mb-2">Email</p>
                  <motion.a
                    href="mailto:smventservices@gmail.com"
                    className="text-accent hover:text-white transition-colors"
                    whileHover={{ scale: 1.05 }}
                  >
                    smventservices@gmail.com
                  </motion.a>
                </div>

                <div>
                  <p className="text-white/70 text-sm font-semibold mb-2">Service Hours</p>
                  <p className="text-white text-lg">
                    7 Days a Week
                    <br />
                    8:00 AM – 8:00 PM
                  </p>
                </div>

                <div>
                  <p className="text-white/70 text-sm font-semibold mb-2">Service Area</p>
                  <p className="text-white">Chula Vista & Greater San Diego County</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div>
              <label className="block text-white font-semibold mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-accent transition-colors"
                placeholder="Your name"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-accent transition-colors"
                  placeholder="(619) 555-1234"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-accent transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-semibold mb-2">Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-accent transition-colors"
                placeholder="Street address"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-semibold mb-2">Service Type *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white focus:outline-none focus:border-accent transition-colors"
                >
                  <option value="">Select service</option>
                  <option value="air-duct">Air Duct Cleaning</option>
                  <option value="dryer-vent">Dryer Vent Cleaning</option>
                  <option value="full-system">Full System Service</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Best Time *</label>
                <select
                  name="bestTime"
                  value={formData.bestTime}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white focus:outline-none focus:border-accent transition-colors"
                >
                  <option value="">Select time</option>
                  <option value="morning">Morning (8AM-12PM)</option>
                  <option value="afternoon">Afternoon (12PM-5PM)</option>
                  <option value="evening">Evening (5PM-8PM)</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>
            </div>

            <motion.button
              type="submit"
              className="w-full px-8 py-4 bg-accent text-primary font-bold text-lg rounded-lg hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(16, 185, 129, 0.4)" }}
              whileTap={{ scale: 0.98 }}
            >
              Book Free Inspection
            </motion.button>

            <p className="text-white/60 text-sm text-center">
              We'll respond to your request within 24 hours during business hours.
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
