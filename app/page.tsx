"use client"

import { useState, useEffect } from "react"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import ServicesSection from "@/components/services-section"
import GallerySection from "@/components/gallery-section"
import WhyChooseSection from "@/components/why-choose-section"
import ServiceAreaSection from "@/components/service-area-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import FloatingCallButton from "@/components/floating-call-button"
import Preloader from "@/components/preloader"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading and then show content
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return <Preloader />
  }

  return (
    <main className="w-full bg-white overflow-hidden">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <GallerySection />
      <WhyChooseSection />
      <ServiceAreaSection />
      <ContactSection />
      <Footer />
      <FloatingCallButton />
    </main>
  )
}
