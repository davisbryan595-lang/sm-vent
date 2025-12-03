import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SM Vent Services | Air Duct & Dryer Vent Cleaning Chula Vista CA",
  description:
    "Professional air duct and dryer vent cleaning services in Chula Vista, San Diego. Licensed, insured, 7 days a week service.",
  generator: "v0.app",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "SM Vent Services | Professional Air Duct Cleaning",
    description: "Professional air duct and dryer vent cleaning in Chula Vista, CA",
    type: "website",
  },
  // <CHANGE> Added JSON-LD LocalBusiness schema
  other: {
    "json-ld": JSON.stringify({
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      name: "SM Vent Services",
      image: "/images/smvent.jpg",
      description: "Professional air duct and dryer vent cleaning services",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Chula Vista",
        addressLocality: "Chula Vista",
        addressRegion: "CA",
        postalCode: "91910",
        addressCountry: "US",
      },
      telephone: "619-558-6293",
      email: "smventservices@gmail.com",
      areaServed: "San Diego County",
      openingHours: "Mo-Su 08:00-20:00",
    }),
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HomeAndConstructionBusiness",
              name: "SM Vent Services",
              image: "/images/smvent.jpg",
              description: "Professional air duct and dryer vent cleaning services in Chula Vista, CA",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Chula Vista",
                addressRegion: "CA",
                addressCountry: "US",
              },
              telephone: "619-558-6293",
              areaServed: "San Diego County",
              openingHours: "Mo-Su 08:00-20:00",
            }),
          }}
        />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
