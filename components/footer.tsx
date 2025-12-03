"use client"

import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid md:grid-cols-3 gap-12 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Company info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/images/smvent.jpg" alt="SM Vent Services Logo" className="w-10 h-10" />
              <h3 className="text-2xl font-bold">SM Vent Services</h3>
            </div>
            <p className="text-white/70 leading-relaxed mb-4">
              Professional air duct and dryer vent cleaning serving Chula Vista and San Diego County.
            </p>
            <p className="text-accent font-semibold">Licensed • Insured • Certified</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Services", id: "services" },
                { label: "Gallery", id: "gallery" },
                { label: "Why Choose Us", id: "why-choose" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" })}
                    className="text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <motion.a
                href="tel:619-558-6293"
                className="block text-white/70 hover:text-accent transition-colors"
                whileHover={{ x: 4 }}
              >
                <span className="block text-sm font-semibold text-white/50 mb-1">Phone</span>
                619-558-6293
              </motion.a>
              <motion.a
                href="mailto:smventservices@gmail.com"
                className="block text-white/70 hover:text-accent transition-colors"
                whileHover={{ x: 4 }}
              >
                <span className="block text-sm font-semibold text-white/50 mb-1">Email</span>
                smventservices@gmail.com
              </motion.a>
              <div className="text-white/70">
                <span className="block text-sm font-semibold text-white/50 mb-1">Hours</span>7 Days • 8AM – 8PM
              </div>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/60 text-sm">© {currentYear} SM Vent Services. All rights reserved.</p>
            <div className="flex gap-6">
              <motion.a
                href="tel:619-558-6293"
                className="text-white/60 hover:text-accent transition-colors"
                whileHover={{ scale: 1.1 }}
              >
                <span className="sr-only">Call us</span>📞
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
