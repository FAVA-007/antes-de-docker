import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TutorConnect - Find Your Perfect Tutor",
  description: "Connect with experienced tutors for personalized learning sessions",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/tutorc-icon.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/tutorc-icon.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/tutorc-icon.png",
        
      },
    ],
    apple: "/tutorc-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans antialiased bg-black text-white`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
