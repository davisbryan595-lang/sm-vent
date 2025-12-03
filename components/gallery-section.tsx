"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"

const galleryImages = [
  { id: 1, title: "Air Duct Cleaning", image: "/images/air-duct-cleaning-service.jpg", category: "before" },
  { id: 2, title: "Clean Air Duct Result", image: "/images/clean-air-duct.jpg", category: "after" },
  { id: 3, title: "Professional Equipment", image: "/images/professional-team.jpg", category: "equipment" },
  { id: 4, title: "Commercial System Cleaning", image: "/images/commercial-vent-cleaning.jpg", category: "before" },
  { id: 5, title: "Air Quality Improvement", image: "/images/air-quality-improvement.jpg", category: "after" },
  { id: 6, title: "Dryer Vent Service", image: "/images/dryer-vent-cleaning.jpg", category: "equipment" },
]

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  return (
    <section id="gallery" className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">Before & After Gallery</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See the transformation our professional cleaning services deliver
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.id}
              className="relative h-64 rounded-xl overflow-hidden cursor-pointer group bg-gray-200"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(image.id)}
            >
              {/* Real HD image */}
              <Image
                src={image.image || "/placeholder.svg"}
                alt={image.title}
                fill
                quality={100}
                className="object-cover group-hover:scale-110 transition-transform duration-300"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="bg-accent text-white p-3 rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </motion.div>
              </div>

              {/* Green border on hover */}
              <div className="absolute inset-0 border-2 border-accent opacity-0 group-hover:opacity-100 transition-all duration-300 rounded-xl" />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-white font-semibold">{image.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                className="relative max-w-4xl w-full"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-gray-800 rounded-xl overflow-hidden border-2 border-accent">
                  <div className="relative aspect-video bg-gray-900">
                    <Image
                      src={galleryImages[selectedImage - 1]?.image || "/images/hero-background.jpg"}
                      alt="Gallery image"
                      fill
                      quality={100}
                      className="object-cover"
                    />
                  </div>
                </div>
                <button
                  className="absolute -top-12 right-0 text-white hover:text-accent transition-colors"
                  onClick={() => setSelectedImage(null)}
                >
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
