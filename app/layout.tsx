import type React from "react"
import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Vendoza | Innovation Across Industries",
  description:
    "Vendoza is a forward-thinking organization driving innovation in travel and agriculture through our subsidiaries Vendoza Travels and Vendoza Farms.",
  keywords: [
    "Vendoza",
    "Vendoza Travels",
    "Vendoza Farms",
    "travel agency",
    "study abroad",
    "agriculture",
    "sustainable farming",
  ],
  generator: "Next.js",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "Vendoza | Innovation Across Industries",
    description: "Driving innovation in travel and agriculture through Vendoza Travels and Vendoza Farms.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#2d5a47",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
